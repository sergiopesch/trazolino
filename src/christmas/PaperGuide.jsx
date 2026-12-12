import { memo } from "react";
import { Artwork } from "./Artwork.jsx";
import { PAGE, paint } from "./geometry.js";

// Static step cards use only the authored paper directions. They do not load
// or imitate the editor. Earlier lines remain in view, and the new marks have
// a contrasting outline and a ring at each starting point.
export const PaperGuide = memo(function PaperGuide({ lesson, stepIndex }) {
  if (stepIndex < 0 || stepIndex >= lesson.steps.length) {
    return <Artwork lesson={lesson} className="paper-guide" />;
  }
  const steps = lesson.steps.slice(0, stepIndex + 1);
  const active = steps.at(-1).marks.map(paint);
  return (
    <svg className="paper-guide" aria-hidden="true" viewBox={`0 0 ${PAGE.w} ${PAGE.h}`}
      strokeLinecap="round" strokeLinejoin="round" fill="none">
      {steps.flatMap(({ marks }, i) => marks.map((tuple, j) => {
        const { d, strokeWidth } = paint(tuple);
        return <path key={i + "-" + j} d={d} stroke={i === stepIndex ? "#b51938" : "#384758"}
          strokeWidth={i === stepIndex ? strokeWidth + 0.8 : strokeWidth} />;
      }))}
      {active.map(({ d, strokeWidth }, i) => {
        const [x, y] = d.match(/-?(?:\d*\.)?\d+/g);
        return <circle key={i} cx={x} cy={y} r={Math.min(4, strokeWidth * 0.8)}
          stroke="#9c1230" fill="#fff0ab" strokeWidth="1.5" />;
      })}
    </svg>
  );
});

export const LessonReference = memo(function LessonReference({ lesson }) {
  return <Artwork lesson={lesson} className="lesson-reference" />;
});
