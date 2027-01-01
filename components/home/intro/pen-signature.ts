/**
 * Draws the signature on a canvas like a pen would: uneven width, a slight
 * wobble and stray grain. Each frame only paints the new bit of line, which
 * keeps it smooth (an SVG filter re-rasterizes the whole screen every frame).
 */

const STEP = 3; // viewBox units between samples
const WIDTH = 9;
const MAX_FRAME = 1 / 30; // A busy main thread slows the pen, never jumps it.

type Sample = { x: number; y: number; width: number; join: boolean };

/** Deterministic, so the signature looks the same on every load. */
function random(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

function samplePaths(paths: SVGPathElement[]) {
  const samples: Sample[] = [];
  paths.forEach((path) => {
    const length = path.getTotalLength();
    const count = Math.ceil(length / STEP);
    for (let i = 0; i <= count; i++) {
      const at = (i / count) * length;
      const point = path.getPointAtLength(at);
      const n = samples.length;
      samples.push({
        x: point.x + Math.sin(n * 0.55) * 0.7 + Math.sin(n * 1.7 + 2) * 0.6,
        y: point.y + Math.cos(n * 0.47) * 0.7 + Math.sin(n * 1.3) * 0.6,
        width: WIDTH * (1 + Math.sin(n * 0.09) * 0.14 + Math.sin(n * 0.8) * 0.07),
        join: i > 0,
      });
    }
  });
  return samples;
}

export function createPen(
  canvas: HTMLCanvasElement,
  paths: SVGPathElement[],
  viewBox: number[],
) {
  const [x, y, width, height] = viewBox;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const box = canvas.getBoundingClientRect();
  canvas.width = Math.round(box.width * ratio);
  canvas.height = Math.round(box.height * ratio);

  const context = canvas.getContext("2d");
  const scale = Math.min(canvas.width / width, canvas.height / height);
  context?.setTransform(
    scale,
    0,
    0,
    scale,
    (canvas.width - width * scale) / 2 - x * scale,
    (canvas.height - height * scale) / 2 - y * scale,
  );

  const samples = samplePaths(paths);
  const grain = random(7);
  // Thicker on small screens, where the signature is drawn smaller.
  const weight = box.width < 500 ? 1.3 : 1;
  let drawn = 0;
  let frame = 0;

  const paint = (to: number) => {
    if (!context) return;
    context.strokeStyle = context.fillStyle = "#f4efe7";
    context.lineCap = "round";
    for (; drawn < to; drawn++) {
      const sample = samples[drawn];
      const from = sample.join ? samples[drawn - 1] : sample;
      const size = sample.width * weight;
      context.globalAlpha = 1;
      context.lineWidth = size * 0.82;
      context.beginPath();
      context.moveTo(from.x, from.y);
      context.lineTo(sample.x, sample.y);
      context.stroke();
      // Ink catching on the paper either side of the line.
      for (let i = 0; i < 4; i++) {
        context.globalAlpha = 0.35 + grain() * 0.65;
        context.beginPath();
        context.arc(
          sample.x + (grain() - 0.5) * size * 1.35,
          sample.y + (grain() - 0.5) * size * 1.35,
          0.6 + grain() * 1.3,
          0,
          Math.PI * 2,
        );
        context.fill();
      }
    }
  };

  return {
    draw(seconds: number) {
      let progress = 0;
      let previous: number | undefined;
      const tick = (now: number) => {
        const delta = previous === undefined ? 0 : (now - previous) / 1000;
        previous = now;
        progress = Math.min(1, progress + Math.min(delta, MAX_FRAME) / seconds);
        // Ease in and out over the whole signature.
        const eased = 0.5 - Math.cos(Math.PI * progress) / 2;
        const mix = progress * 0.45 + eased * 0.55;
        paint(Math.round(mix * samples.length));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    },
    stop() {
      cancelAnimationFrame(frame);
    },
  };
}
