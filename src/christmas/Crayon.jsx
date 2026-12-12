import { useId } from "react";
import { crayonGrainHoles, CRAYON_GRAIN_SIZE } from "../crayon-grain.ts";
import { solidFill } from "./geometry.js";

// A small repeatable paper grain inside each patch, shared by previews and
// the teaching board. Keep the pencil outline above the crayon layers.
const flecks = crayonGrainHoles(1).map(({ x, y, rx, ry, angle }, index) => (
  <ellipse key={index} cx={x} cy={y} rx={rx} ry={ry}
    transform={`rotate(${angle * 180 / Math.PI} ${x} ${y})`} />
));

export function Crayon({ paintD, fill, shading, colour = 1 }) {
  const grain = useId();
  const clip = grain + "-clip";
  const tile = CRAYON_GRAIN_SIZE;
  const brush = "url(#" + grain + ")";
  return <>
    <defs>
      <pattern id={grain} width={tile} height={tile} patternUnits="userSpaceOnUse">
        <rect width={tile} height={tile} fill={fill} />
        <g fill="white" opacity={fill === "#32332e" || fill === "#25282a" ? 0 : 0.16}>{flecks}</g>
      </pattern>
      {colour < 1 && <clipPath id={clip}><path d={paintD} /></clipPath>}
    </defs>
    {colour === 1
      ? <path {...solidFill(paintD, brush)} />
      : <path clipPath={`url(#${clip})`} d={shading} fill="none" stroke={brush} strokeWidth="15"
          pathLength="1" strokeDasharray={`${colour} 1`} />}
  </>;
}
