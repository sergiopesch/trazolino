import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { BaseBoxShapeUtil, createShapeId, SVGContainer, T, Tldraw, useTldrawCurrentUser } from "tldraw";
import { getAssetUrls } from "@tldraw/assets/selfHosted";
import { NoHatchArrowShapeUtil, NoHatchDrawShapeUtil, NoHatchGeoShapeUtil } from "../NoHatchShapeUtils.ts";
import { INK, PAGE, paint, clamp, frameForMark } from "./geometry.js";
import { Crayon } from "./Crayon.jsx";
import "tldraw/tldraw.css";
import "./board.css";

export { Artwork } from "./Artwork.jsx";

const ASSETS = getAssetUrls({ baseUrl: "/tldraw" });
const CAMERA = { isLocked: true, wheelBehavior: "none", zoomSteps: [0.1, 4] };
const COMPONENTS = { ContextMenu: null };
const OVERRIDES = { actions: () => ({}), tools: () => ({}) };
const OPTIONS = { onClipboardPasteRaw: () => false };
const NO_MEDIA = [];
const USER = {
  userPreferences: { id: "local-demonstration", colorScheme: "light", areKeyboardShortcutsEnabled: false },
  setUserPreferences: () => {},
};

function Pencil({ x, y }) {
  // Pivot at the graphite tip. Near the top of the sheet, tilt the pencil
  // towards the margin so the eraser stays in view.
  const tilt = 32 + Math.max(0, 46 - y) * 1.3;
  const angle = tilt * (1 - 2 * clamp((x - 208) / 64));
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}
      stroke={INK} strokeWidth="1.55">
      <path d="M-5 -12V-41Q-5 -45 0 -45T5 -41V-12L0 0Z" fill="#ffdba8" />
      <path d="M-5 -12V-34H5V-12L2 -14L0 -12L-2 -14Z" fill="#ffbe2d" />
      <path d="M-2 -31V-17" stroke="#fff1a3" strokeWidth="2.5" />
      <path d="M-5 -38V-41Q-5 -45 0 -45T5 -41V-38Z" fill="#ef5d61" />
      <rect x="-5.6" y="-38.5" width="11.2" height="5.4" rx="1" fill="#bde8d8" />
      <path d="M0 0L-2 -5H2Z" fill={INK} />
    </g>
  );
}

function PaintLayer({ paintD, fill, colour, shading }) {
  if (!colour || fill === "none") return null;
  return <SVGContainer>
    <Crayon paintD={paintD} fill={fill} colour={colour} shading={shading} />
  </SVGContainer>;
}

function Mark({ d, stroke, strokeWidth, outline, colour, drawing, tipX, tipY }) {
  if (!outline && !drawing) return null;
  return (
    <SVGContainer>
      {outline > 0 && (
        <path d={d} stroke={colour > 0 ? stroke : INK} strokeWidth={strokeWidth} fill="none"
          pathLength="1" strokeDasharray={drawing ? `${outline} 1` : undefined} />
      )}
      {drawing && <Pencil x={tipX} y={tipY} />}
    </SVGContainer>
  );
}

// Each authored gesture is a separate, locked tldraw shape. The paths share
// page coordinates, preserving exact endpoints where two open curves meet.
class LessonMark extends BaseBoxShapeUtil {
  static type = "lesson-mark";
  static props = {
    w: T.number, h: T.number, d: T.string, stroke: T.string, strokeWidth: T.number,
    fill: T.string, paintD: T.string, shading: T.string, outline: T.number, colour: T.number,
    drawing: T.boolean, tipX: T.number, tipY: T.number,
  };

  getDefaultProps() {
    return {
      ...PAGE, ...paint([""]), shading: "", outline: 0, colour: 0,
      drawing: false, tipX: 0, tipY: 0,
    };
  }

  component(shape) { return <Mark {...shape.props} />; }
  backgroundComponent(shape) { return <PaintLayer {...shape.props} />; }
  getIndicatorPath(shape) { return new Path2D(shape.props.d); }
}

const SHAPES = [LessonMark, NoHatchDrawShapeUtil, NoHatchGeoShapeUtil, NoHatchArrowShapeUtil];

// A detached SVG path measures the curve in the same units as the canvas.
function makePath(d) {
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", d);
  return path;
}

// Shade across just the local region, tracing overlapping crayon passes.
function crayonPath(path) {
  const length = path.getTotalLength();
  const points = Array.from({ length: 25 }, (_, i) => path.getPointAtLength(length * i / 24));
  const xs = points.map(({ x }) => x);
  const ys = points.map(({ y }) => y);
  const left = Math.min(...xs) - 5, right = Math.max(...xs) + 5;
  const bottom = Math.max(...ys) + 8;
  let line = "";
  for (let y = Math.min(...ys) - 4; y <= bottom; y += 10) {
    line += `${line ? "L" : "M"}${left} ${y + 5} L${right} ${y - 2}`;
  }
  return line;
}

function prepareDrawing(lesson) {
  const marks = [];
  let colourWeight = 0;
  lesson.steps.forEach((step, index) => {
    let total = 0;
    const group = step.marks.map((tuple, i) => {
      const props = paint(tuple);
      const path = makePath(props.d);
      const paintPath = props.paintD === props.d ? path : makePath(props.paintD);
      const length = path.getTotalLength();
      // Keep even the smallest dots and dashes visible long enough to copy.
      const weight = Math.max(25, length);
      const coloured = props.fill !== "none" || props.stroke !== INK;
      const mark = {
        id: createShapeId(`lesson-${index}-${i}`), index, path, length, weight,
        props: { ...props, shading: props.fill !== "none" ? crayonPath(paintPath) : "" },
        start: total, colourStart: colourWeight, coloured,
      };
      total += weight;
      if (coloured) colourWeight += weight;
      return mark;
    });
    for (const mark of group) marks.push({ ...mark, total });
  });
  return { marks, colourWeight, steps: lesson.steps.length };
}

function renderFrame(editor, drawing, step, progress) {
  const changes = [];
  for (const mark of drawing.marks) {
    const shape = editor.getShape(mark.id);
    const { outline, colour, active } = frameForMark(mark, drawing, step, progress);
    if (shape.props.outline === outline && shape.props.colour === colour && shape.props.drawing === active) continue;
    const tip = active && mark.path.getPointAtLength(outline * mark.length);
    changes.push({
      ...shape,
      props: {
        ...shape.props, outline, colour, drawing: active,
        tipX: tip ? tip.x : 0, tipY: tip ? tip.y : 0,
      },
    });
  }
  // Keep the editor read-only even while the lesson advances its own records.
  if (changes.length) editor.run(() => editor.store.put(changes), { history: "ignore" });
}

function stopInput(event) {
  event.preventDefault();
  event.stopPropagation();
}

function blockDrawing(event) {
  // The SDK's own watermark controls must remain interactive.
  if (!event.target.closest("button, a, [role='button']")) stopInput(event);
}

// Frame ticks only update the current tldraw records. Keep editor setup and
// asset registration out of the animation loop.
const TeachingSurface = memo(function TeachingSurface({ onMount }) {
  const user = useTldrawCurrentUser(USER);
  return (
    <Tldraw
      hideUi
      autoFocus={false}
      licenseKey={import.meta.env.VITE_TLDRAW_LICENSE_KEY}
      assetUrls={ASSETS}
      user={user}
      cameraOptions={CAMERA}
      components={COMPONENTS}
      overrides={OVERRIDES}
      options={OPTIONS}
      shapeUtils={SHAPES}
      acceptedImageMimeTypes={NO_MEDIA}
      acceptedVideoMimeTypes={NO_MEDIA}
      onMount={onMount}
    />
  );
});

function LessonBoard({ lesson, stepIndex = -1, progress = 1, onReady, label }) {
  const host = useRef(null);
  const ready = useRef(onReady);
  ready.current = onReady;
  const drawing = useMemo(() => prepareDrawing(lesson), [lesson]);
  const [editor, setEditor] = useState(null);
  const [reduced, setReduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  const mount = useCallback((instance) => {
    for (const type of ["text", "files", "file-replace", "url", "svg-text", "embed", "tldraw", "excalidraw"]) {
      instance.registerExternalContentHandler(type, null);
    }
    instance.registerExternalAssetHandler("file", null);
    instance.registerExternalAssetHandler("url", null);
    instance.createShapes(drawing.marks.map(({ id, props }) => ({
      id, type: LessonMark.type, props, isLocked: true, x: 0, y: 0,
    })));
    instance.updateInstanceState({ isReadonly: true, isGridMode: false });
    instance.clearHistory();
    setEditor(instance);
  }, [drawing]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useLayoutEffect(() => {
    if (!editor || editor.isDisposed) return;
    const fit = () => {
      const { width, height } = host.current.getBoundingClientRect();
      if (!width || !height || editor.isDisposed) return;
      const z = Math.max(0.1, Math.min(4, width / PAGE.w, height / PAGE.h));
      editor.setCamera({ x: (width / z - PAGE.w) / 2, y: (height / z - PAGE.h) / 2, z }, { force: true });
    };
    const observer = new ResizeObserver(fit);
    observer.observe(host.current);
    fit();
    return () => observer.disconnect();
  }, [editor]);

  useLayoutEffect(() => {
    if (editor && !editor.isDisposed) renderFrame(editor, drawing, stepIndex, reduced ? 1 : clamp(progress));
  }, [editor, drawing, stepIndex, progress, reduced]);

  useEffect(() => {
    if (editor && !editor.isDisposed) ready.current?.();
  }, [editor]);

  return (
    <div ref={host} className="christmas-board" role="region" aria-label={label}
      onPointerDownCapture={blockDrawing} onPointerUpCapture={blockDrawing}
      onPasteCapture={stopInput} onDragOverCapture={stopInput} onDropCapture={stopInput}
      onContextMenuCapture={stopInput}>
      <TeachingSurface onMount={mount} />
    </div>
  );
}

export default function Board(props) {
  return <LessonBoard key={props.lesson.id} {...props} />;
}
