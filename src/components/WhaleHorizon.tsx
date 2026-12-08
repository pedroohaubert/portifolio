import { useEffect, useRef } from "react";
import { WHALE_FPS } from "../data/whaleFrame0";
import { decodeFrame0, fetchWhaleStream, type WhaleStream } from "../lib/whaleDecoder";
import { usePreferences } from "../state/preferences";

const RAMP = " .,:;-~+*x%SX8#@";

// 4x4 ordered Bayer matrix (centered in [-0.47, +0.47]) for banding-free ASCII gradients
const BAYER4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(
  (v) => (v / 15 - 0.5) * 0.94,
);

const HALF_PI = Math.PI * 0.5;
const FEATHER_LEFT = 16;
const FEATHER_RIGHT = 28;
const RIPPLE_DURATION_MS = 1650;

// Dark theme: matte charcoal ground (#171717) -> deep slate-marine ocean anchored to
// the portfolio's cerulean accent (#4c9be8), with crisp obsidian whale silhouette & seafoam.
const DARK_PAL = [
  "#0a0f14", // 0: whale deep obsidian back
  "#111b26", // 1: whale dark slate interior
  "#3a7bb8", // 2: whale dorsal rim contour
  "#162230", // 3: deep abyssal slate-blue (melts into #171717)
  "#192c42", // 4: deep twilight ocean
  "#1c3856", // 5: midnight pelagic blue
  "#214870", // 6: pelagic ocean blue
  "#295d8f", // 7: mid-lit pelagic blue
  "#3473ad", // 8: bridging marine cerulean
  "#3f85c4", // 9: sunlit cerulean water
  "#55a0dc", // 10: bright sunlit surface
  "#7ec4f0", // 11: lit throat pleats & sheen
  "#a8daf7", // 12: aqua spray
  "#cdebfa", // 13: foam mist
  "#e6f6fd", // 14: bright bubble foam
  "#f8fcff", // 15: pure surface glint
] as const;

// Light theme: archival paper ground (#fafafa) + whisper-soft azure horizon mist ->
// airy cyanotype cerulean water, velvety marine-ink whale silhouette & bright white seafoam.
const LIGHT_PAL = [
  "#122033", // 0: whale deep marine-ink silhouette
  "#1e334d", // 1: whale mid slate-indigo interior
  "#2a5c8f", // 2: whale dorsal contour rim
  "#cfe1f2", // 3: whisper-pale outer water (melts into #fafafa)
  "#bed6ec", // 4: pale pelagic water
  "#a9c8e6", // 5: soft ocean blue
  "#90b8df", // 6: cool coastal water
  "#74a6d7", // 7: airy cerulean water
  "#5a93cc", // 8: bridging sunlit water
  "#4481c2", // 9: serene sunlit cerulean
  "#3271b5", // 10: rich sunlit surface water
  "#6ea5db", // 11: sunlit pale-aqua throat pleats
  "#9ec7eb", // 12: bright aqua spray
  "#d5e8f8", // 13: soft seafoam mist
  "#eef6fd", // 14: bright white bubble foam
  "#ffffff", // 15: pure sunlit glint
] as const;

interface Ripple {
  x: number;
  y: number;
  t: number;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function smoothProfile(arr: Float32Array, tmp: Float32Array) {
  const n = arr.length;
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < n; i++) {
      const prev = arr[i > 0 ? i - 1 : 0] ?? 0;
      const cur = arr[i] ?? 0;
      const next = arr[i < n - 1 ? i + 1 : n - 1] ?? 0;
      tmp[i] = prev * 0.25 + cur * 0.5 + next * 0.25;
    }
    arr.set(tmp);
  }
}

export function WhaleHorizon() {
  const { resolvedTheme } = usePreferences();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<WhaleStream | null>(null);
  const syncRef = useRef<(() => void) | null>(null);
  const themeRef = useRef(resolvedTheme);

  themeRef.current = resolvedTheme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    if (!streamRef.current) {
      streamRef.current = decodeFrame0();
    }

    const reducedMotionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = reducedMotionQuery?.matches ?? false;

    let disposed = false;
    let visible = true;
    let raf = 0;
    let width = 0;
    let height = 0;
    let frameIndex = 0;
    let lastFrameTime = performance.now();
    let pointerX = -999;
    let pointerY = -999;
    let pointerActive = false;
    const ripples: Ripple[] = [];

    // Reusable per-row water edge buffers (zero GC churn per frame)
    let profileRows = 0;
    let leftEdgeCi = new Float32Array(0);
    let leftEdgeGi = new Float32Array(0);
    let rightEdgeCi = new Float32Array(0);
    let rightEdgeGi = new Float32Array(0);
    let smoothTmp = new Float32Array(0);

    const drawFrame = (now: number) => {
      const stream = streamRef.current;
      if (!stream || width < 1 || height < 1) return;

      const isLight = themeRef.current === "light";
      const bg = isLight ? "#fafafa" : "#171717";
      const pal = isLight ? LIGHT_PAL : DARK_PAL;

      ctx.globalAlpha = 1;
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      if (isLight) {
        // Subtle aquatic daylight wash behind the whale horizon so white foam & sunlit pleats
        // glow naturally against soft sky-water, dissolving invisibly into #fafafa at all edges.
        const wash = ctx.createRadialGradient(
          width * 0.5,
          height * 0.34,
          Math.min(width, height) * 0.08,
          width * 0.5,
          height * 0.36,
          Math.max(width * 0.52, height * 0.72),
        );
        wash.addColorStop(0, "rgba(182, 214, 242, 0.34)");
        wash.addColorStop(0.55, "rgba(202, 226, 247, 0.16)");
        wash.addColorStop(1, "rgba(250, 250, 250, 0)");
        ctx.fillStyle = wash;
        ctx.fillRect(0, 0, width, height);
      }

      const { cols, rows, frames } = stream;
      const frameOff = (frameIndex % stream.frameCount) * cols * rows;

      if (profileRows !== rows) {
        profileRows = rows;
        leftEdgeCi = new Float32Array(rows);
        leftEdgeGi = new Float32Array(rows);
        rightEdgeCi = new Float32Array(rows);
        rightEdgeGi = new Float32Array(rows);
        smoothTmp = new Float32Array(rows);
      }

      // Measure smooth water profiles along the left & right borders of the current frame
      // so the procedural ocean continuation starts at the exact same luminance & density.
      const sampleSpan = Math.min(8, cols);
      for (let r = 0; r < rows; r++) {
        const rb = frameOff + r * cols;
        let lCi = 0;
        let lGi = 0;
        let rCi = 0;
        let rGi = 0;
        for (let i = 0; i < sampleSpan; i++) {
          const vl = frames[rb + i] ?? 0;
          lCi += clamp(vl & 15, 3, 10);
          lGi += clamp(vl >> 4, 2, 10);

          const vr = frames[rb + cols - 1 - i] ?? 0;
          rCi += clamp(vr & 15, 3, 10);
          rGi += clamp(vr >> 4, 2, 10);
        }
        leftEdgeCi[r] = lCi / sampleSpan;
        leftEdgeGi[r] = lGi / sampleSpan;
        rightEdgeCi[r] = rCi / sampleSpan;
        rightEdgeGi[r] = rGi / sampleSpan;
      }
      smoothProfile(leftEdgeCi, smoothTmp);
      smoothProfile(leftEdgeGi, smoothTmp);
      smoothProfile(rightEdgeCi, smoothTmp);
      smoothProfile(rightEdgeGi, smoothTmp);

      const mainHeight = height * 0.74;
      const cellH = mainHeight / rows;
      const cellW = Math.max(4.4, cellH * 0.8);
      const totalCols = Math.ceil(width / cellW);
      const totalRows = Math.ceil(height / cellH);
      const xStart = Math.floor((totalCols - cols) / 2);
      const wingSpan = Math.max(48, Math.abs(xStart) + 36);

      const fontSize = Math.max(5.5, Math.min(8.2, cellH * 1.12));
      ctx.font = `600 ${fontSize.toFixed(1)}px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`;
      ctx.textBaseline = "top";

      const timeSec = prefersReducedMotion ? 0 : now * 0.001;

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rip = ripples[i];
        if (!rip || now - rip.t > RIPPLE_DURATION_MS) {
          ripples.splice(i, 1);
        }
      }

      const hasRipples = ripples.length > 0;
      const halfCols = cols * 0.5;

      for (let tr = 0; tr < totalRows; tr++) {
        const py = tr * cellH;
        const nyTotal = py / height;
        const vertFade = 1 - smoothstep(0.5, 0.96, nyTotal);
        if (vertFade < 0.02) continue;

        const tailT = smoothstep(rows - 10, rows + 14, tr);
        const tailDrift = tr >= rows ? Math.round(Math.sin(tr * 0.42 + timeSec * 0.85) * 1.4) : 0;

        for (let tc = 0; tc < totalCols; tc++) {
          const px = tc * cellW;
          const nx = (px / width) * 2 - 1;
          const horizFade = 1 - 0.56 * smoothstep(0.4, 1.0, Math.abs(nx));
          const alpha = vertFade * horizFade;
          if (alpha < 0.02) continue;

          let dispC = 0;
          let dispR = 0;
          let rippleEnergy = 0;

          if (hasRipples) {
            for (const rip of ripples) {
              const age = (now - rip.t) / RIPPLE_DURATION_MS;
              const radius = 10 + (1 - (1 - age) ** 1.45) * 250;
              const dx = px - rip.x;
              const dy = py - rip.y;
              const maxReach = radius + 48;
              if (dx > maxReach || dx < -maxReach || dy > maxReach || dy < -maxReach) {
                continue;
              }
              const dist = Math.hypot(dx, dy);
              const dr = dist - radius;
              const decay = (1 - age) ** 1.3;

              let c1 = 0;
              if (dr > -22 && dr < 22) {
                const c = Math.cos((dr / 22) * HALF_PI);
                c1 = c * c;
              }

              let c2 = 0;
              const dr2 = dr + 26;
              if (radius > 22 && dr2 > -15 && dr2 < 15) {
                const c = Math.cos((dr2 / 15) * HALF_PI);
                c2 = 0.52 * c * c;
              }

              let trough = 0;
              const drT = dr + 13;
              if (radius > 14 && drT > -11 && drT < 11) {
                const c = Math.cos((drT / 11) * HALF_PI);
                trough = 0.32 * c * c;
              }

              const localEnergy = (c1 + c2 - trough) * decay;
              rippleEnergy += localEnergy;

              if (dist > 1 && (c1 > 0 || c2 > 0)) {
                const push =
                  (c1 * Math.sin((dr / 22) * Math.PI) + c2 * 0.6 * Math.sin((dr2 / 15) * Math.PI)) *
                  decay *
                  1.45;
                dispC += (dx / dist) * push;
                dispR += (dy / dist) * push;
              }
            }
          }

          const sampleTr = tr + Math.round(dispR);
          const isMirroredTail = sampleTr >= rows;
          const sr =
            sampleTr < 0
              ? 0
              : sampleTr < rows
                ? sampleTr
                : Math.max(0, rows - 1 - Math.min(rows - 1, sampleTr - rows));

          const sc = tc - xStart + Math.round(dispC) + (isMirroredTail ? tailDrift : 0);

          // Continuous procedural ocean field matched exactly to the row's left/right border
          const useLeft = sc < halfCols;
          const edgeCi = (useLeft ? leftEdgeCi[sr] : rightEdgeCi[sr]) ?? 5;
          const edgeGi = (useLeft ? leftEdgeGi[sr] : rightEdgeGi[sr]) ?? 4;
          const distOut = sc < 0 ? -sc : sc >= cols ? sc - cols + 1 : 0;
          const wingT = smoothstep(0, wingSpan, distOut);

          const swell =
            0.32 * Math.sin(tc * 0.11 + tr * 0.21 + timeSec * 0.65) +
            0.18 * Math.sin(tc * 0.05 - tr * 0.34 - timeSec * 0.42);

          const targetOuterCi = 3.0 + (edgeCi - 3.0) * 0.35;
          const targetOuterGi = 1.8 + (edgeGi - 1.8) * 0.42;
          const procCi = edgeCi + (targetOuterCi - edgeCi) * wingT + swell * (0.65 + wingT * 0.45);
          const procGi = edgeGi + (targetOuterGi - edgeGi) * wingT + swell * (0.9 + wingT * 0.7);

          let fCi: number;
          let fGi: number;
          let isWhaleCore = false;

          if (sc >= 0 && sc < cols) {
            const v = frames[frameOff + sr * cols + sc] ?? 0;
            const rawGi = v >> 4;
            const rawCi = v & 15;

            if (isMirroredTail && rawCi <= 2) {
              // Avoid mirroring a dark whale silhouette into the lower reflection behind the header
              fCi = Math.min(6.4, procCi);
              fGi = Math.min(5.5, procGi);
            } else {
              const distLeft = sc;
              const distRight = cols - 1 - sc;
              if (rawCi > 2 && (distLeft < FEATHER_LEFT || distRight < FEATHER_RIGHT)) {
                const wL = distLeft < FEATHER_LEFT ? smoothstep(0, FEATHER_LEFT, distLeft) : 1;
                const wR = distRight < FEATHER_RIGHT ? smoothstep(0, FEATHER_RIGHT, distRight) : 1;
                const w = Math.min(wL, wR);
                fCi = procCi + (rawCi - procCi) * w;
                fGi = procGi + (rawGi - procGi) * w;
              } else {
                fCi = rawCi;
                fGi = rawGi;
                isWhaleCore = rawCi <= 1;
              }
            }
          } else {
            fCi = procCi;
            fGi = procGi;
          }

          if (tailT > 0 && !isWhaleCore) {
            const softenedCi = Math.min(fCi, 6.4);
            fCi += (softenedCi - fCi) * (tailT * 0.82);
            fGi *= 1 - tailT * 0.48;
          }

          if (pointerActive && !isWhaleCore) {
            const dx = px - pointerX;
            const dy = py - pointerY;
            const d2 = dx * dx + dy * dy;
            if (d2 < 4096) {
              const c = Math.cos((Math.sqrt(d2) / 64) * HALF_PI);
              const boost = c * c;
              if (isLight) {
                if (fCi >= 2.5 && fCi <= 11.5) {
                  fCi = clamp(fCi + boost * 2.2, 3, 10.2);
                  fGi += boost * 2.4;
                }
              } else if (fCi >= 2.5 && fCi <= 12.5) {
                fCi += boost * 2.4;
                fGi += boost * 1.8;
              }
            }
          }

          if (rippleEnergy !== 0) {
            if (isWhaleCore) {
              // Translucent water-surface glint gliding over the submerged whale silhouette
              if (rippleEnergy > 0.1) {
                const crest = Math.min(1, rippleEnergy);
                fCi = isLight ? 7 + crest * 4.5 : 2 + crest * 5.5;
                fGi += crest * 2.4;
                isWhaleCore = false;
              }
            } else if (isLight) {
              // On light paper, wave crests deepen into crisp marine ink and troughs lift airy
              if (rippleEnergy > 0) {
                const crest = Math.min(1.2, rippleEnergy);
                fCi = fCi < 10 ? Math.min(10, fCi + crest * 3.8) : Math.max(2, fCi - crest * 3.2);
                fGi += crest * 4.2;
              } else {
                fCi = Math.min(14, fCi - rippleEnergy * 3.5);
                fGi = Math.max(1, fGi + rippleEnergy * 2.4);
              }
            } else {
              fCi += rippleEnergy * 4.4;
              fGi += rippleEnergy * 3.4;
            }
          }

          const dither = isWhaleCore ? 0 : (BAYER4[((tr & 3) << 2) | (tc & 3)] ?? 0);
          const ci = clamp(Math.floor(fCi + 0.5 + dither), 0, 15);
          let gi: number;

          if (isLight) {
            if (ci === 0) {
              // Velvety deep marine-ink whale silhouette on light paper
              gi = clamp(Math.round(14.2 - fGi * 0.65), 11, 14);
            } else if (ci === 1) {
              gi = clamp(Math.round(13 - fGi * 0.6), 9, 13);
            } else if (ci === 2) {
              // Crisp whale dorsal contour
              gi = clamp(Math.floor(fGi * 0.85 + 0.5 + dither), 6, 11);
            } else if (ci >= 13) {
              // Bright sparkling white foam bubbles gleaming against the azure mist
              gi = clamp(Math.floor(4 + fGi * 0.55 + dither), 6, 13);
            } else if (ci >= 11) {
              // Sunlit pale-aqua throat pleats & light spray
              gi = clamp(Math.floor(2.6 + fGi * 0.48 + dither), 3, 9);
            } else {
              // Serene, smooth cyanotype water halftone (balanced stipple without heavy clutter)
              gi = clamp(Math.floor(1.8 + fGi * 0.64 + dither), 1, 10);
            }
          } else {
            gi = clamp(Math.floor(fGi + 0.5 + dither), 0, 15);
          }

          if (gi === 0) continue;

          ctx.globalAlpha = alpha;
          ctx.fillStyle = pal[ci] ?? pal[4];
          ctx.fillText(RAMP[gi] ?? ".", px, py);
        }
      }

      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame(performance.now());
    };

    const frameInterval = 1000 / WHALE_FPS;

    const tick = (now: number) => {
      if (disposed || !visible || document.hidden) {
        raf = 0;
        return;
      }
      const stream = streamRef.current;
      if (
        !prefersReducedMotion &&
        stream &&
        stream.frameCount > 1 &&
        now - lastFrameTime >= frameInterval
      ) {
        const steps = Math.min(4, Math.floor((now - lastFrameTime) / frameInterval));
        frameIndex = (frameIndex + steps) % stream.frameCount;
        lastFrameTime = now - ((now - lastFrameTime) % frameInterval);
        drawFrame(now);
      } else if (pointerActive || ripples.length > 0) {
        drawFrame(now);
      } else if (prefersReducedMotion) {
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      if (disposed || !visible || document.hidden) {
        drawFrame(performance.now());
        return;
      }
      if (prefersReducedMotion && !pointerActive && ripples.length === 0) {
        drawFrame(performance.now());
        return;
      }
      lastFrameTime = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      schedule();
    });
    io.observe(canvas);

    const onVisibility = () => schedule();
    const onReducedMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      schedule();
    };
    syncRef.current = () => {
      drawFrame(performance.now());
      schedule();
    };
    document.addEventListener("visibilitychange", onVisibility);
    reducedMotionQuery?.addEventListener?.("change", onReducedMotionChange);

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
      const wasActive = pointerActive;
      pointerActive =
        pointerX >= 0 && pointerY >= 0 && pointerX <= rect.width && pointerY <= rect.height;
      if (pointerActive && !wasActive && raf === 0) {
        schedule();
      }
    };
    const onPointerLeave = () => {
      pointerActive = false;
    };
    const onPointerDown = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      ripples.push({ x: e.clientX - rect.left, y: e.clientY - rect.top, t: performance.now() });
      if (ripples.length > 5) ripples.shift();
      drawFrame(performance.now());
      if (raf === 0) {
        schedule();
      }
    };

    canvas.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("pointerdown", onPointerDown, { passive: true });

    resize();
    document.fonts?.load('600 8px "JetBrains Mono"').then(() => {
      if (!disposed) drawFrame(performance.now());
    });

    fetchWhaleStream("/whale-frames.bin")
      .then((fullStream) => {
        if (disposed) return;
        streamRef.current = fullStream;
        drawFrame(performance.now());
        schedule();
      })
      .catch(() => {
        // Keep Frame 0 visible if asset is unavailable
      });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      syncRef.current = null;
      document.removeEventListener("visibilitychange", onVisibility);
      reducedMotionQuery?.removeEventListener?.("change", onReducedMotionChange);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  useEffect(() => {
    themeRef.current = resolvedTheme;
    syncRef.current?.();
  }, [resolvedTheme]);

  return (
    <div className="no-print pointer-events-auto absolute inset-x-0 top-0 h-[var(--hero-canvas-height)] overflow-hidden bg-ground [contain:layout_style_paint]">
      <canvas
        ref={canvasRef}
        className="block h-full w-full cursor-default"
        role="img"
        aria-label="Animated ASCII art of an upside-down humpback whale gliding beneath a shimmering blue ocean surface"
      />
      <div className="whale-dissolve pointer-events-none absolute inset-0" aria-hidden="true" />
    </div>
  );
}
