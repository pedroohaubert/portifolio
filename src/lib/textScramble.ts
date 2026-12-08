const NARROW_RE = /[iltfjr1I]/;
const WIDE_RE = /[mwMW]/;
const NARROW_GLYPHS = "!:;|/\\1ilrt";
const MEDIUM_GLYPHS = "#$*+=-~?<>023456789abcdefghknopqsuvxyz";
const WIDE_GLYPHS = "#%&+=mwkx";
const KEEP_RE = /[\s.,;:!?()[\]{}"'—–\-↓↗←©/\\]/;

function pickGlyph(ch: string): string {
  const pool = NARROW_RE.test(ch) ? NARROW_GLYPHS : WIDE_RE.test(ch) ? WIDE_GLYPHS : MEDIUM_GLYPHS;
  return pool[Math.floor(Math.random() * pool.length)] ?? ch;
}

interface ScrambleTarget {
  node: Text;
  target: string;
  chars: string[];
  delay: number;
  offsets: number[];
}

function isHiddenOrSkipped(el: Element | null): boolean {
  let cur: Element | null = el;
  while (cur) {
    if (
      cur.classList.contains("visually-hidden") ||
      cur.getAttribute("aria-hidden") === "true" ||
      cur.tagName === "SCRIPT" ||
      cur.tagName === "STYLE" ||
      cur.tagName === "SVG"
    ) {
      return true;
    }
    if (
      cur.parentElement?.tagName === "DETAILS" &&
      !cur.parentElement.hasAttribute("open") &&
      cur.tagName !== "SUMMARY"
    ) {
      return true;
    }
    cur = cur.parentElement;
  }
  return false;
}

let activeCancel: (() => void) | null = null;

/** Restores any in-flight scramble immediately before a state transition commits. */
export function flushActiveScramble(): void {
  if (activeCancel) {
    const fn = activeCancel;
    activeCancel = null;
    fn();
  }
}

/**
 * Runs a brief, reduced-motion-safe ASCII scramble sweep across all visible
 * text nodes inside `root`, resolving left-to-right into their committed text.
 */
export function scrambleContainerText(root: HTMLElement): () => void {
  if (
    typeof window === "undefined" ||
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  ) {
    return () => {};
  }

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const targets: ScrambleTarget[] = [];
  let node = walker.nextNode();

  while (node) {
    const textNode = node as Text;
    const text = textNode.nodeValue ?? "";
    if (text.trim().length > 0 && !isHiddenOrSkipped(textNode.parentElement)) {
      const chars = Array.from(text);
      const offsets = chars.map((_, idx) => {
        const ratio = chars.length > 1 ? idx / (chars.length - 1) : 0;
        return ratio * 0.68 + Math.random() * 0.24;
      });
      targets.push({
        node: textNode,
        target: text,
        chars,
        delay: Math.min(90, targets.length * 4),
        offsets,
      });
    }
    node = walker.nextNode();
  }

  if (targets.length === 0) return () => {};

  const durationMs = 340;
  const glyphStepMs = 28;
  const startTime = performance.now();
  let lastGlyphUpdate = -glyphStepMs;
  let raf = 0;
  let cancelled = false;

  const restoreAll = () => {
    for (const item of targets) {
      if (item.node.isConnected && item.node.nodeValue !== item.target) {
        item.node.nodeValue = item.target;
      }
    }
  };

  const stopAndRestore = () => {
    cancelled = true;
    cancelAnimationFrame(raf);
    raf = 0;
    restoreAll();
  };

  const renderStep = (now: number) => {
    if (cancelled) return;
    const elapsed = now - startTime;
    const shouldChurn = now - lastGlyphUpdate >= glyphStepMs;
    if (shouldChurn) lastGlyphUpdate = now;

    let allDone = true;

    for (const item of targets) {
      if (!item.node.isConnected) continue;
      const localElapsed = elapsed - item.delay;
      if (localElapsed >= durationMs) {
        if (item.node.nodeValue !== item.target) {
          item.node.nodeValue = item.target;
        }
        continue;
      }

      allDone = false;
      if (!shouldChurn) continue;

      const progress = Math.max(0, localElapsed / durationMs);
      let out = "";
      for (let i = 0; i < item.chars.length; i++) {
        const ch = item.chars[i] ?? "";
        if (KEEP_RE.test(ch) || progress >= (item.offsets[i] ?? 0) + 0.08) {
          out += ch;
        } else {
          out += pickGlyph(ch);
        }
      }
      item.node.nodeValue = out;
    }

    if (allDone) {
      restoreAll();
      raf = 0;
      if (activeCancel === stopAndRestore) activeCancel = null;
      return;
    }

    raf = requestAnimationFrame(renderStep);
  };

  activeCancel = stopAndRestore;
  renderStep(startTime);

  // Effect cleanup only cancels the rAF loop; never overwrites freshly committed React text!
  return () => {
    cancelled = true;
    cancelAnimationFrame(raf);
    if (activeCancel === stopAndRestore) activeCancel = null;
  };
}
