export const INK = "#32332e";
export const PAGE = { w: 320, h: 280 };

// A fill may follow a previously drawn edge. Only the new line belongs to
// the pencil gesture, so that children never have to retrace that edge.
export function paint([d, fill, stroke, strokeWidth, paintD = d]) {
  return { d, paintD, fill: fill || "none", stroke: stroke || INK, strokeWidth: strokeWidth ?? 4.8 };
}

// Extend the colour slightly across shared edges to prevent white hairlines.
// Close only the paint layer. The pencil follows the original open curve.
export function solidFill(d, fill) {
  return { d: /z\s*$/i.test(d) ? d : d + "Z", fill, stroke: fill, strokeWidth: 0.75 };
}

export const clamp = (p) => Math.max(0, Math.min(1, p));

function segmentProgress(progress, total, start, weight) {
  // Snap the last frame to a closed contour despite fractional lengths.
  return progress === 1 ? 1 : clamp((progress * total - start) / weight);
}

// Negative steps show the finished subject for observation. Drawing steps
// trace one gesture at a time. Colouring and exploration follow the outline.
export function frameForMark(mark, { steps, colourWeight }, step, progress, revealMs = 0) {
  const preview = step < 0 || step > steps;
  // Reserve a short pencil lift between gestures, never after the last one.
  // Share the remaining demonstration time in proportion to stroke length.
  const gaps = (mark.count ?? 1) - 1;
  const gap = gaps && revealMs > 0 ? Math.min(350 / revealMs, 0.3 / gaps) : 0;
  const drawingTime = 1 - gaps * gap;
  const offset = (mark.order ?? 0) * gap;
  const start = offset + drawingTime * mark.start / mark.total;
  const end = offset + drawingTime * (mark.start + mark.weight) / mark.total;
  const outline = step === mark.index
    ? segmentProgress(progress, 1, start, end - start)
    : Number(preview || step > mark.index);
  const active = step === mark.index && progress >= start && outline < 1;
  const lift = step === mark.index && mark.order < gaps && progress >= end && progress < end + gap
    ? (progress - end) / gap : null;
  const colour = mark.coloured && step === steps
    ? segmentProgress(progress, colourWeight, mark.colourStart, mark.weight)
    : Number(mark.coloured && preview);
  return { outline, colour, active, lift };
}
