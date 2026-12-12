// Catalogue pictures share the board's final paint and exact path order. Keep
// this module independent of the editor so browsing never loads the canvas.
import { Crayon } from "./Crayon.jsx";
import { PAGE, paint } from "./geometry.js";

export function Artwork({ lesson, className }) {
  const marks = lesson.steps.flatMap(({ marks }) => marks.map(paint));
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox={`0 0 ${PAGE.w} ${PAGE.h}`}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {marks.map(({ paintD, fill }, i) => fill !== "none" && (
        <Crayon key={i} paintD={paintD} fill={fill} />
      ))}
      {marks.map(({ d, stroke, strokeWidth }, i) => (
        <path key={i} d={d} fill="none" stroke={stroke} strokeWidth={strokeWidth} />
      ))}
    </svg>
  );
}
