import { useEffect, useLayoutEffect, useRef, useState } from "react";

// Policy is authored here. A recording can never advance the drawing.
// Practice starts after both the scheduled demonstration and the spoken cue.
export function stageTiming(stage, slow) {
  const { phase, strokes, take } = stage;
  const factor = slow ? 1.5 : 1;
  const reveal = phase === "colour" ? 13000
    : phase === "drawing" ? Math.max(4400, 2500 + strokes * 1800) : 0;
  const practice = phase === "explore" ? Infinity : phase === "see" ? 18000
    : phase === "colour" ? 90000 : 34000 + strokes * 6500;
  const demo = Math.max(reveal * factor, take.durationMs + 1200);
  return { reveal: reveal * factor, demo, total: demo + practice * factor };
}

// Advance by foreground animation intervals only. Dropped frames, background
// time and long stalls must never cause a jump into the next demonstration.
export function usePaperClock({ stage, run, enabled, hold, slow, still, onNext }) {
  const [clock, setClock] = useState({ run, time: 0 });
  const elapsed = useRef(0);
  const next = useRef(onNext);
  next.current = onNext;
  const timing = stageTiming(stage, slow);
  const time = run === clock.run ? clock.time : 0;
  useLayoutEffect(() => {
    elapsed.current = 0;
    setClock({ run, time: 0 });
  }, [run]);
  useEffect(() => {
    if (!enabled) return;
    let previous = performance.now();
    let frame;
    let painted = -1;
    function tick(now) {
      const delta = now - previous;
      previous = now;
      if (!document.hidden && delta > 0 && delta < 500) elapsed.current += delta;
      if (elapsed.current >= timing.total && !hold) {
        next.current();
        return;
      }
      if (elapsed.current >= timing.demo && (hold || !Number.isFinite(timing.total))) {
        elapsed.current = Math.min(elapsed.current, timing.total - 1000);
      }
      // Do not re-render the entire lesson at display refresh speed when
      // observing a finished picture or waiting for someone to draw.
      const progress = still ? 0 : Math.min(timing.reveal, elapsed.current);
      const visible = elapsed.current >= timing.demo ? timing.demo : progress;
      if (visible !== painted) {
        setClock({ run, time: visible });
        painted = visible;
      }
      if (visible >= timing.demo && (hold || !Number.isFinite(timing.total))) return;
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [run, enabled, hold, timing.demo, timing.total, timing.reveal, still]);
  return {
    progress: timing.reveal === 0 ? 1 : Math.min(1, time / timing.reveal),
    quiet: time >= timing.demo,
  };
}

export function useInterruption(onInterrupt) {
  const callback = useRef(onInterrupt);
  callback.current = onInterrupt;
  useEffect(() => {
    const interrupt = () => callback.current();
    const visibility = () => { if (document.hidden) interrupt(); };
    document.addEventListener("visibilitychange", visibility);
    document.addEventListener("freeze", interrupt);
    window.addEventListener("pagehide", interrupt);
    window.addEventListener("blur", interrupt);
    return () => {
      document.removeEventListener("visibilitychange", visibility);
      document.removeEventListener("freeze", interrupt);
      window.removeEventListener("pagehide", interrupt);
      window.removeEventListener("blur", interrupt);
    };
  }, []);
}

// An interrupted play() request can reject after an unrelated step starts.
// Ignore settled requests as soon as their playback effect is cleaned up.
function useChannel(ref, src, enabled, run, onError) {
  const fail = useRef(onError);
  fail.current = onError;
  const take = useRef(null);
  useLayoutEffect(() => {
    const audio = ref.current;
    if (!enabled || !audio || document.hidden) return;
    if (take.current !== run || audio.getAttribute("src") !== src) {
      audio.src = src;
      take.current = run;
    } else if (audio.ended) return;
    let active = true;
    const error = () => { if (active) fail.current(); };
    audio.addEventListener("error", error);
    audio.play().catch(error);
    return () => {
      active = false;
      audio.removeEventListener("error", error);
      audio.pause();
    };
  }, [ref, src, enabled, run]);
}

export function useLessonSound({ take, track, enabled, run, options, hint, hintRun }) {
  const speech = useRef(null);
  const music = useRef(null);
  const hintAudio = useRef(null);
  const [failure, fail] = useState(null);
  const [talking, speak] = useState(false);
  const [buffering, buffer] = useState(false);
  const [hintPlaying, setHintPlaying] = useState(false);
  const duck = talking || hintPlaying;
  const volume = Math.min(1, Math.max(0, options.volume)) * (duck ? 0.28 : 1);
  useLayoutEffect(() => {
    const audio = music.current;
    // iOS may reserve volume for system controls.
    if (audio.paused || volume === 0) { audio.volume = volume; return; }
    const start = audio.volume;
    const time = performance.now();
    let frame;
    const fade = now => {
      const fraction = Math.min(1, Math.max(0, (now - time) / 240));
      audio.volume = Math.min(1, Math.max(0, start + (volume - start) * fraction));
      if (fraction < 1) frame = requestAnimationFrame(fade);
    };
    frame = requestAnimationFrame(fade);
    return () => cancelAnimationFrame(frame);
  }, [volume]);
  useEffect(() => { fail(null); buffer(false); }, [run, options.music, options.voice, hintRun]);
  useEffect(() => {
    if (!buffering || !enabled) return;
    const timer = setTimeout(() => {
      speech.current?.pause();
      fail("voice");
      buffer(false);
    }, 12000);
    return () => clearTimeout(timer);
  }, [buffering, enabled, run]);
  useChannel(speech, take.src, enabled && options.voice && !hint, run, () => fail("voice"));
  useChannel(hintAudio, take.hint.src, enabled && hint && options.voice, hintRun, () => fail("voice"));
  useChannel(music, track, enabled && options.music && options.volume > 0, track, () => fail("music"));
  function silence() {
    for (const ref of [speech, music, hintAudio]) ref.current?.pause();
  }
  return { speech, music, hintAudio, buffer, buffering: buffering && options.voice && !failure, speak, setHintPlaying, hintPlaying, silence, failure };
}
