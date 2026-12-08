import { useEffect, useRef } from "react";
import { WHALE_FPS } from "../data/whaleFrame0";
import { decodeFrame0, fetchWhaleStream, type WhaleStream } from "../lib/whaleDecoder";
import { usePreferences } from "../state/preferences";

const RAMP = " .,:;-~+*x%SX8#@";

// Dark theme: matte charcoal ground (#171717) -> luminous midnight cobalt ocean,
// crisp obsidian whale silhouette with rim glow, cyan throat pleats & foaming white bubbles.
const DARK_PAL = [
  "#070c14", // 0: whale deep back
  "#0d192c", // 1: whale slate interior
  "#387cd1", // 2: whale dorsal rim contour
  "#09234f", // 3: deep abyssal ocean
  "#0c316d", // 4: royal navy ocean
  "#11428f", // 5: cobalt ocean
  "#1655b3", // 6: rich pelagic blue
  "#1e6ad1", // 7: lit pelagic blue
  "#2880e6", // 8: upper surface cobalt
  "#309ee8", // 9: cerulean belly glow
  "#4ac3f5", // 10: bright turquoise reflection
  "#78ddff", // 11: electric cyan pleats
  "#adebff", // 12: pale aqua spray
  "#d1f4ff", // 13: foam mist
  "#ebfbff", // 14: bright bubble foam
  "#ffffff", // 15: pure glint
] as const;

// Light theme: paper ground (#fafafa) -> cyanotype blueprint ocean + dense graphite whale
const LIGHT_PAL = [
  "#17263b", // 0: whale deep graphite
  "#243954", // 1: whale mid graphite
  "#1d4e89", // 2: whale cobalt rim
  "#dce8f5", // 3: faint blueprint water
  "#cbdcf0", // 4: pale water
  "#b5cee8", // 5: soft sky water
  "#9abce0", // 6: mid cyanotype water
  "#7ba6d4", // 7: rich water
  "#5a8ec4", // 8: upper surface blue
  "#2d72b8", // 9: cerulean reflection
  "#1d5da3", // 10: deep cyan highlight
  "#144882", // 11: vivid turquoise ink
  "#0f3866", // 12: crisp highlight
  "#5591cc", // 13: soft foam outline
  "#7bb0e0", // 14: light spray
  "#a8ceee", // 15: bright glint
] as const;

interface Ripple {
  x: number;
  y: number;
  t: number;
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

    const drawFrame = (now: number) => {
      const stream = streamRef.current;
      if (!stream || width < 1 || height < 1) return;

      const isLight = themeRef.current === "light";
      const bg = isLight ? "#fafafa" : "#171717";
      const pal = isLight ? LIGHT_PAL : DARK_PAL;

      ctx.globalAlpha = 1;
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      const { cols, rows, frames } = stream;
      const frameOff = (frameIndex % stream.frameCount) * cols * rows;

      // Render the crisp 196x66 upside-down whale in the upper 74% of the extended
      // horizon canvas, then extend soft mirrored ocean shimmer downward behind the
      // avatar & name header so the header floats in the tail end of the fade.
      const mainHeight = height * 0.74;
      const cellH = mainHeight / rows;
      const cellW = Math.max(4.4, cellH * 0.8);
      const totalCols = Math.ceil(width / cellW);
      const totalRows = Math.ceil(height / cellH);
      const xStart = Math.floor((totalCols - cols) / 2);

      const fontSize = Math.max(5.5, Math.min(8.2, cellH * 1.12));
      ctx.font = `600 ${fontSize.toFixed(1)}px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`;
      ctx.textBaseline = "top";

      const timeSec = now * 0.001;

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rip = ripples[i];
        if (!rip || now - rip.t > 1400) {
          ripples.splice(i, 1);
        }
      }

      for (let tr = 0; tr < totalRows; tr++) {
        const py = tr * cellH;
        const nyTotal = py / height;
        // Full detail through 0..64%, then a long silky dissolve through 64%..100%
        // right behind the avatar and header row.
        const fade = nyTotal > 0.64 ? Math.max(0, 1 - ((nyTotal - 0.64) / 0.36) ** 1.35) : 1;
        if (fade < 0.025) continue;

        // Rows past the whale frame softly mirror the shimmering bottom water surface
        const sr = tr < rows ? tr : Math.max(0, rows - 1 - ((tr - rows) % Math.min(18, rows)));
        const rowBase = frameOff + sr * cols;
        const isExtendedTail = tr >= rows;

        for (let tc = 0; tc < totalCols; tc++) {
          const px = tc * cellW;
          const sc = tc - xStart;

          let gi: number;
          let ci: number;
          let wingFade = 1;

          if (sc >= 0 && sc < cols) {
            const v = frames[rowBase + sc] ?? 0;
            gi = v >> 4;
            ci = v & 15;
            if (isExtendedTail) {
              // Soften the extended tail reflection behind the avatar/name so text stays legible
              ci = Math.min(9, Math.max(3, ci));
              gi = Math.min(6, Math.max(1, Math.floor(gi * 0.55)));
            }
          } else {
            const dist = sc < 0 ? -sc : sc - cols + 1;
            wingFade = Math.max(0.28, 1 - dist / 68);
            const edgeSample = frames[rowBase + (sc < 0 ? 0 : cols - 1)] ?? 0;
            const baseWaterCi = Math.min(7, Math.max(3, edgeSample & 15));
            const bayer = (((tc & 3) * 3 + (tr & 3) * 5) & 7) / 8;
            const swell = 0.5 + 0.5 * Math.sin(tc * 0.11 + tr * 0.22 + timeSec * 0.55);
            ci = Math.min(
              7,
              Math.max(3, Math.round(baseWaterCi * 0.75 + (3 + swell * 2.5) * 0.25)),
            );
            gi = 2 + Math.min(5, Math.floor((swell * 0.55 + bayer * 0.45) * 5));
          }

          if (pointerActive && !isExtendedTail) {
            const dx = px - pointerX;
            const dy = py - pointerY;
            const d2 = dx * dx + dy * dy;
            if (d2 < 3200) {
              const boost = 1 - Math.sqrt(d2) / 56;
              if (ci >= 3 && ci <= 12) {
                ci = Math.min(13, ci + Math.round(boost * 3));
                gi = Math.min(14, gi + Math.round(boost * 2));
              }
            }
          }

          if (ripples.length > 0 && !isExtendedTail) {
            for (const rip of ripples) {
              const age = (now - rip.t) / 1400;
              const radius = age * 210;
              const dist = Math.hypot(px - rip.x, py - rip.y);
              const band = Math.abs(dist - radius);
              if (band < 16 && ci >= 2) {
                const k = (1 - band / 16) * (1 - age);
                ci = Math.min(15, ci + Math.round(k * 4));
                gi = Math.min(15, gi + Math.round(k * 3));
              }
            }
          }

          if (gi === 0) continue;

          if (isLight && (ci === 0 || ci === 1)) {
            gi = Math.min(13, Math.max(7, 13 - gi));
          }

          const alpha = fade * wingFade;
          if (alpha < 0.025) continue;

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
      if (stream && stream.frameCount > 1 && now - lastFrameTime >= frameInterval) {
        const steps = Math.min(4, Math.floor((now - lastFrameTime) / frameInterval));
        frameIndex = (frameIndex + steps) % stream.frameCount;
        lastFrameTime = now - ((now - lastFrameTime) % frameInterval);
        drawFrame(now);
      } else if (pointerActive || ripples.length > 0) {
        drawFrame(now);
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
    syncRef.current = schedule;
    document.addEventListener("visibilitychange", onVisibility);

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
      pointerActive =
        pointerX >= 0 && pointerY >= 0 && pointerX <= rect.width && pointerY <= rect.height;
    };
    const onPointerLeave = () => {
      pointerActive = false;
    };
    const onPointerDown = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      ripples.push({ x: e.clientX - rect.left, y: e.clientY - rect.top, t: performance.now() });
      if (ripples.length > 4) ripples.shift();
      drawFrame(performance.now());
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
