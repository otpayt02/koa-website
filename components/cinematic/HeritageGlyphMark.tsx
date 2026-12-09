"use client";

import { useEffect, useRef } from "react";

// The supplied seal is the only O. These private masks place individual Karen
// glyphs in complete K/A silhouettes; no outline, arrival path, or scatter is rendered.
type Point = { x: number; y: number };
type Letter = "K" | "A";
type Mark = { letter: Letter; point: Point; char: string; tone: "paper" | "gold" | "red"; size: number; phase: number; layer: 0 | 1 | 2 };
const KAREN_GLYPHS = ["က", "ခ", "ဂ", "ဃ", "င", "စ", "ဆ", "ဇ", "ည", "တ", "ထ", "ဒ", "န", "ပ", "ဖ", "ဘ", "မ", "ယ", "ရ", "လ", "ဝ", "သ", "ဟ", "အ", "ၡ", "အၢ", "အၣ", "အၤ"];

/** Sample the same editorial serif family as the long-form English title.
 * Geometry is cached at resize; only the Karen ink breathes, never a solid letter. */
function buildMarks(width: number): Mark[] {
  const rows = width < 720 ? 15 : 23;
  const marks: Mark[] = [];
  const mask = document.createElement("canvas");
  mask.width = 360; mask.height = 440;
  const ink = mask.getContext("2d", { willReadFrequently: true });
  if (!ink) return marks;
  ink.font = '600 360px "Libre Caslon Display", Georgia, serif';
  ink.fillStyle = "#fff";
  for (const letter of ["K", "A"] as const) {
    ink.clearRect(0, 0, mask.width, mask.height);
    const metrics = ink.measureText(letter);
    const left = metrics.actualBoundingBoxLeft, right = metrics.actualBoundingBoxRight;
    const ascent = metrics.actualBoundingBoxAscent, descent = metrics.actualBoundingBoxDescent;
    ink.save();
    ink.translate(16, 18);
    ink.scale((mask.width - 32) / (left + right), (mask.height - 36) / (ascent + descent));
    ink.fillText(letter, left, ascent);
    ink.restore();
    const pixels = ink.getImageData(0, 0, mask.width, mask.height).data;
    const contains = (x: number, y: number) => {
      const px = Math.max(0, Math.min(mask.width - 1, Math.round(x * mask.width)));
      const py = Math.max(0, Math.min(mask.height - 1, Math.round(y * mask.height)));
      return pixels[(py * mask.width + px) * 4 + 3] > 128;
    };
    for (let row = 0; row < rows; row++) for (let column = 0; column < rows; column++) {
      const point = { x: (column + .5) / rows, y: (row + .5) / rows };
      // Cover fine serif strokes without gaps between the sampled glyph centers.
      if (![[0, 0], [.22 / rows, 0], [-.22 / rows, 0], [0, .22 / rows], [0, -.22 / rows]]
        .some(([dx, dy]) => contains(point.x + dx, point.y + dy))) continue;
      const index = marks.length;
      const layer = ((index * 7 + row * 3 + column) % 9 < 2 ? 2 : (index + row) % 4 === 0 ? 0 : 1) as 0 | 1 | 2;
      const edge = [[.6 / rows, 0], [-.6 / rows, 0], [0, .6 / rows], [0, -.6 / rows]]
        .some(([dx, dy]) => !contains(point.x + dx, point.y + dy));
      marks.push({
        letter, point,
        char: KAREN_GLYPHS[(index * 13 + row * 7) % KAREN_GLYPHS.length],
        tone: index % 61 === 0 ? "red" : index % 11 === 0 ? "gold" : "paper",
        size: ([.94, 1.08, 1.24][layer] - (edge ? .06 : 0)) / rows,
        phase: (index * .61803398875 % 1) * Math.PI * 2, layer,
      });
    }
  }
  return marks;
}

function composition(width: number, height: number) {
  // Keep a measurable gap between both letters and the supplied seal.
  const sealSize = Math.min(Math.min(width, height) * 0.94, 590, width * 0.38);
  const mobile = width < 720;
  const gap = Math.max(19, Math.min(width * 0.045, 28));
  const letterWidth = Math.min(
    mobile ? Math.min(sealSize * 0.86, width * 0.3) : sealSize * 0.82,
    (width - sealSize - gap * 2) / 2,
  );
  return {
    centerX: width / 2,
    centerY: height * 0.54,
    sealSize,
    letterWidth,
    letterHeight: sealSize * (mobile ? 1.02 : .96),
    letterOffset: sealSize * 0.5 + gap + letterWidth * 0.5,
  };
}

export function HeritageGlyphMark() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const motionOff = new URLSearchParams(window.location.search).get("motion") === "off";
    const staticMotion = () => motionPreference.matches || motionOff;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    let width = 1;
    let height = 1;
    let frame = 0;
    let visible = true;
    let mounted = true;
    let marks: Mark[] = [];
    let pointerX = 0;
    let pointerY = 0;
    let pointerTargetX = 0;
    let pointerTargetY = 0;
    let pointerTime = performance.now();
    const sprites = new Map<string, HTMLCanvasElement>();

    const draw = (now: number) => {
      frame = 0;

      // Clear physical pixels after a viewport/DPR change so old letter paint cannot survive.
      context.save();
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.restore();
      const layout = composition(width, height);
      const pointerDt = Math.min(.05, Math.max(0, (now - pointerTime) / 1000));
      pointerTime = now;
      // Closed-form exponential response stays equally responsive at every frame rate.
      const pointerEase = 1 - Math.exp(-16 * pointerDt);
      pointerX += (pointerTargetX - pointerX) * pointerEase;
      pointerY += (pointerTargetY - pointerY) * pointerEase;
      const still = staticMotion();
      for (const mark of marks) {
        const key = mark.char + ":" + mark.tone;
        let sprite = sprites.get(key);
        if (!sprite) {
          sprite = document.createElement("canvas");
          sprite.width = 80;
          sprite.height = 80;
          const ink = sprite.getContext("2d");
          if (ink) {
            ink.textAlign = "center";
            ink.textBaseline = "middle";
            ink.font = '400 64px "Noto Sans Myanmar", sans-serif';
            ink.fillStyle = mark.tone === "red" ? "#dc4b4f" : mark.tone === "gold" ? "#f0b84f" : "#f5efe4";
            ink.fillText(mark.char, 40, 40, 64);
          }
          sprites.set(key, sprite);
        }
        // Different small two-axis oscillations keep the complete K/A silhouettes alive without scattering.
        const layerScale = [1, 1, 1][mark.layer];
        const breathDepth = [0.018, 0.025, 0.035][mark.layer];
        const breath = still ? 1 : 1 - breathDepth / 2 + breathDepth * Math.sin(now * (.00034 + mark.layer * .00007) + mark.phase);
        const size = mark.size * layout.letterHeight * breath * layerScale;
        const cell = size * 1.25;
        const speed = mark.phase / (Math.PI * 2);
        const swayX = still ? 0 : Math.sin(now * (.00053 + speed * .00023) + mark.phase) * Math.min(.55, layout.letterHeight * .004);
        const swayY = still ? 0 : Math.cos(now * (.00047 + speed * .00019) + mark.phase * 1.7) * Math.min(.4, layout.letterHeight * .003);
        // Strict size/depth ordering: small distant ink moves least, large foreground ink most.
        const parallax = still ? 0 : [.45, .9, 1.8][mark.layer] * Math.min(1, width / 700);
        const x = layout.centerX + (mark.letter === "K" ? -layout.letterOffset : layout.letterOffset)
          + (mark.point.x - 0.5) * layout.letterWidth + swayX + pointerX * parallax;
        const y = layout.centerY + (mark.point.y - 0.5) * layout.letterHeight + swayY + pointerY * parallax;
        const layerAlpha = [.72, .9, 1][mark.layer];
        context.globalAlpha = (mark.tone === "paper" ? 0.98 : 0.9) * breath * layerAlpha;
        context.drawImage(sprite, x - cell / 2, y - cell / 2, cell, cell);
      }
      context.globalAlpha = 1;
      if (!still && visible && !document.hidden) frame = requestAnimationFrame(draw);
    };

    const wake = () => {
      if (visible && !document.hidden && !frame) frame = requestAnimationFrame(draw);
    };
    const followPointer = (event: PointerEvent) => {
      if (staticMotion() || event.pointerType === "touch") return;
      const bounds = canvas.getBoundingClientRect();
      // The seal faces the cursor from its own center, rather than the window center.
      pointerTargetX = Math.tanh((event.clientX - bounds.left - bounds.width / 2) / Math.max(120, bounds.width / 2));
      pointerTargetY = Math.tanh((event.clientY - bounds.top - bounds.height * .54) / Math.max(100, bounds.height / 2));
      wake();
    };
    motionPreference.addEventListener("change", wake);
    const settlePointer = () => { pointerTargetX = 0; pointerTargetY = 0; wake(); };
    const resize = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      const bounds = canvas.getBoundingClientRect();
      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      marks = buildMarks(width).sort((a, b) => a.layer - b.layer);
      canvas.parentElement?.style.setProperty("--koa-seal-size", `${composition(width, height).sealSize}px`);
      draw(performance.now());
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) wake(); }, { threshold: 0.01 });
    const sizeObserver = new ResizeObserver(resize);
    resize();
    void document.fonts.ready.then(() => { if (mounted) { sprites.clear(); resize(); } });
    observer.observe(canvas);
    sizeObserver.observe(canvas);
    document.addEventListener("visibilitychange", wake);
    window.addEventListener("pointermove", followPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", settlePointer);
    return () => {
      mounted = false;
      observer.disconnect();
      sizeObserver.disconnect();
      document.removeEventListener("visibilitychange", wake);
      motionPreference.removeEventListener("change", wake);
      window.removeEventListener("pointermove", followPointer);
      document.documentElement.removeEventListener("pointerleave", settlePointer);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={canvasRef} className="koa-ka-glyph-field" aria-hidden="true" />;
}

export default HeritageGlyphMark;
