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
export function frameForMark(mark, { steps, colourWeight }, step, progress) {
  const preview = step < 0 || step > steps;
  const outline = step === mark.index
    ? segmentProgress(progress, mark.total, mark.start, mark.weight)
    : Number(preview || step > mark.index);
  const active = step === mark.index && progress * mark.total >= mark.start && outline < 1;
  const colour = mark.coloured && step === steps
    ? segmentProgress(progress, colourWeight, mark.colourStart, mark.weight)
    : Number(mark.coloured && preview);
  return { outline, colour, active };
}
