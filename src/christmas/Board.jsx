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
const VIEW_BOX = `0 0 ${PAGE.w} ${PAGE.h}`;
// Same cue as the printed step cards. The dot stays in place to guide
// children who look up again after trying a line on their own paper.
const NEW_INK = "#b51938";
const USER = {
  userPreferences: { id: "local-demonstration", colorScheme: "light", areKeyboardShortcutsEnabled: false },
  setUserPreferences: () => {},
};

function Pencil({ x, y }) {
  // Keep the graphite tip on the stroke. Allow for the eraser's width when
  // tilting the pencil along an edge. Only a tight corner needs foreshortening.
  const above = Math.max(0, y - 7);
  const right = Math.max(0, PAGE.w - x - 7);
  const reach = Math.max(1, Math.min(46, Math.hypot(above, right)));
  const minAngle = Math.acos(clamp(above / reach)) * 180 / Math.PI;
  const maxAngle = Math.asin(clamp(right / reach)) * 180 / Math.PI;
  const angle = Math.min(maxAngle, Math.max(minAngle, 32));
  return (
    <g data-lesson-pencil="" transform={`translate(${x} ${y}) rotate(${angle}) scale(1 ${reach / 46})`}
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
  return <SVGContainer viewBox={VIEW_BOX} width={PAGE.w} height={PAGE.h}>
    <Crayon paintD={paintD} fill={fill} colour={colour} shading={shading} />
  </SVGContainer>;
}

function Mark({ d, stroke, strokeWidth, outline, colour, drawing, tipX, tipY,
  current, startX, startY, startRadius }) {
  if (!outline && !drawing && !current) return null;
  return (
    <SVGContainer viewBox={VIEW_BOX} width={PAGE.w} height={PAGE.h}>
      {current && !outline && (
        <circle data-lesson-halo="" cx={startX} cy={startY} r="10" fill="#ffcf4d" fillOpacity=".38"
          stroke="#da920f" strokeWidth="1" aria-hidden="true" />
      )}
      {outline > 0 && (
        <path data-lesson-ink="" d={d} stroke={current ? NEW_INK : colour > 0 ? stroke : INK}
          strokeWidth={strokeWidth} fill="none"
          pathLength="1" strokeDasharray={outline < 1 ? `${outline} 1` : undefined} />
      )}
      {drawing && <Pencil x={tipX} y={tipY} />}
      {current && (
        <circle data-lesson-start="" cx={startX} cy={startY} r={outline ? startRadius : 4}
          stroke="#9c1230" strokeWidth="1.5" fill="#fff0ab" aria-hidden="true" />
      )}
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
    current: T.boolean, startX: T.number, startY: T.number, startRadius: T.number,
  };

  getDefaultProps() {
    return {
      ...PAGE, ...paint([""]), shading: "", outline: 0, colour: 0,
      drawing: false, tipX: 0, tipY: 0,
      current: false, startX: 0, startY: 0, startRadius: 4,
    };
  }

  component(shape) { return <Mark {...shape.props} />; }
  backgroundComponent(shape) { return <PaintLayer {...shape.props} />; }
  // The localized caption describes the whole step. Individual gestures,
  // including those waiting to be drawn, have no keyboard actions.
  canTabTo() { return false; }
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
      const origin = path.getPointAtLength(0);
      // Keep even the smallest dots and dashes visible long enough to copy.
      const weight = Math.max(25, length);
      const coloured = props.fill !== "none" || props.stroke !== INK;
      const mark = {
        id: createShapeId(`lesson-${index}-${i}`), index, path, length, weight,
        props: {
          ...props, shading: props.fill !== "none" ? crayonPath(paintPath) : "",
          startX: origin.x, startY: origin.y,
          // Scale the dot down for tiny eyes and dashes so the line stays readable.
          startRadius: Math.min(4, props.strokeWidth * 0.85, Math.max(1.4, length / 12)),
        },
        start: total, colourStart: colourWeight, coloured,
      };
      total += weight;
      if (coloured) colourWeight += weight;
      return mark;
    });
    group.forEach((mark, order) => marks.push({
      ...mark, total, order, count: group.length,
      nextTip: group[order + 1]?.path.getPointAtLength(0),
    }));
  });
  return { marks, colourWeight, steps: lesson.steps.length };
}

function renderFrame(editor, drawing, step, progress, revealMs) {
  const changes = [];
  let approaching = false;
  for (const mark of drawing.marks) {
    const shape = editor.getShape(mark.id);
    const { outline, colour, active, lift } = frameForMark(mark, drawing, step, progress, revealMs);
    const pencil = active || lift !== null;
    // Reveal the next starting point as the pencil lifts. In still mode
    // all the new lines and their starting points are visible together.
    const current = step === mark.index && (outline > 0 || pencil || approaching);
    approaching = lift !== null;
    const tip = pencil && mark.path.getPointAtLength(outline * mark.length);
    if (lift !== null) {
      // Move through the air without drawing a line to the next gesture.
      const ease = lift * lift * (3 - 2 * lift);
      tip.x += (mark.nextTip.x - tip.x) * ease;
      tip.y += (mark.nextTip.y - tip.y) * ease;
      tip.y -= Math.min(12, tip.y / 2) * Math.sin(Math.PI * lift);
    }
    const tipX = tip ? tip.x : 0;
    const tipY = tip ? tip.y : 0;
    const previous = shape.props;
    if (previous.current === current && previous.outline === outline && previous.colour === colour &&
        previous.drawing === pencil && previous.tipX === tipX && previous.tipY === tipY) continue;
    changes.push({
      ...shape,
      props: {
        ...previous, current, outline, colour, drawing: pencil, tipX, tipY,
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

// Measure the rendered paths against their sheet, independently of the
// browser's scroll position. A horizontal or vertical line can have a zero
// height or width, and the first frame may show only the pencil tip.
function showsDrawing(sheet) {
  const page = sheet.getBoundingClientRect();
  if (!page.width || !page.height) return false;
  for (const mark of sheet.querySelectorAll("[data-lesson-ink], [data-lesson-pencil]")) {
    if (mark.checkVisibility && !mark.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) continue;
    const style = getComputedStyle(mark);
    if (style.visibility !== "visible" || style.opacity === "0" || style.stroke === "none" ||
        style.strokeWidth === "0px" || style.strokeOpacity === "0") continue;
    const bounds = mark.getBoundingClientRect();
    if ((bounds.width || bounds.height) && bounds.left < page.right && bounds.right > page.left &&
        bounds.top < page.bottom && bounds.bottom > page.top) return true;
  }
  return false;
}

function LessonBoard({ lesson, stepIndex = -1, progress = 1, revealMs, onReady, onUnavailable, label }) {
  const host = useRef(null);
  const callbacks = useRef(null);
  callbacks.current = { onReady, onUnavailable };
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
    const sheet = host.current;
    const gated = () => sheet.querySelector("[data-testid='tl-license-expired']");
    const fit = () => {
      if (!editor || editor.isDisposed || gated()) return;
      // Use layout pixels, not the scaled screen rect of an embedded preview.
      const { clientWidth: width, clientHeight: height } = sheet;
      if (!width || !height) return;
      editor.updateViewportScreenBounds(sheet);
      const z = Math.max(0.1, Math.min(4, width / PAGE.w, height / PAGE.h));
      editor.setCamera({ x: (width / z - PAGE.w) / 2, y: (height / z - PAGE.h) / 2, z }, { force: true });
    };
    const observer = new ResizeObserver(fit);
    observer.observe(sheet);
    fit();

    // Mounting is not a guarantee that a gesture was painted. The SDK may
    // also withdraw the editor after validation. Report that state to the
    // lesson once and leave the SDK's decision intact. Never recreate it.
    let ready = false;
    let misses = 0;
    let timer;
    const check = () => {
      if (!sheet.isConnected) return;
      if (gated()) return callbacks.current.onUnavailable?.("licence");
      if (editor?.isDisposed) return callbacks.current.onUnavailable?.("canvas");
      if (editor && !document.hidden) {
        if (showsDrawing(sheet)) {
          misses = 0;
          if (!ready) {
            ready = true;
            callbacks.current.onReady?.();
          }
        } else {
          // Allow transient layout changes, including rotation on phones.
          if (++misses >= 6) return callbacks.current.onUnavailable?.("canvas");
          if (misses === 1) fit();
        }
      }
      timer = window.setTimeout(check, misses ? 200 : 500);
    };
    const frame = requestAnimationFrame(check);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [editor]);

  useLayoutEffect(() => {
    if (editor && !editor.isDisposed) renderFrame(editor, drawing, stepIndex, reduced ? 1 : clamp(progress), revealMs);
  }, [editor, drawing, stepIndex, progress, reduced, revealMs]);

  return (
    <div ref={host} className="christmas-board" role="region" aria-label={label}
      data-tracing={!reduced && stepIndex >= 0 && stepIndex < drawing.steps && progress < 1 ? "" : undefined}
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
