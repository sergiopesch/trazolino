import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowCounterClockwiseIcon, ArrowLeftIcon, ArrowRightIcon, CaretDownIcon, CheckIcon, ClockIcon,
  GearIcon, MusicNotesIcon, PauseIcon, PencilSimpleIcon, PlayIcon, QuestionIcon,
  SpeakerHighIcon, SpeakerSlashIcon, StopIcon, XIcon,
} from "@phosphor-icons/react";
import { useLocale } from "../i18n.jsx";
import { getLocale } from "../locale-registry.js";
import { Modal } from "../Modal.jsx";
import { Privacy } from "../Privacy.jsx";
import DemonstrationErrorBoundary from "../DemonstrationErrorBoundary.js";
import { Brand } from "./Brand.jsx";
import { LessonReference, PaperGuide } from "./PaperGuide.jsx";
import { Artwork } from "./Artwork.jsx";
import { textIndex } from "./copy.js";
import { musicUrl } from "./music.js";
import { voice } from "./voices.js";
import { stagesFor } from "./stages.js";
import { setSpeechPace, useInterruption, useLessonSound, usePaperClock } from "./playback.js";
import "./session.css";

function Toggle({ label, description, checked, onChange }) {
  return <label className="option-line">
    <input type="checkbox" checked={checked} onChange={event => onChange(event.target.checked)} aria-label={label} />
    <span>{label}{description && <small>{description}</small>}</span>
  </label>;
}

function SoundOptions({ options, update, words }) {
  const { t } = useLocale();
  return <>
    <div className="sound-pair">
      <Toggle label={words.audio} checked={options.voice} onChange={voice => update({ voice })} />
      <Toggle label={t("Music")} checked={options.music} onChange={music => update({ music })} />
    </div>
    <label className="sound-level">{t("Music volume")}
      <input type="range" min="0" max="1" step=".01" disabled={!options.music} value={options.volume}
        onChange={event => update({ volume: Number(event.target.value) })} />
    </label>
  </>;
}

function Pace({ options, update }) {
  const { t } = useLocale();
  return <Toggle label={t("At our pace")} checked={options.manual} description={t("We choose when to start the next step.")}
    onChange={manual => update({ manual })} />;
}

export function Setup({ index, lesson, options, update, words, begin, exit }) {
  const { t, locale } = useLocale();
  const lang = getLocale(locale);
  const [adult, confirmAdult] = useState(false);
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState(false);
  const audio = useRef(null);
  function stop() {
    audio.current?.pause();
    setPreview(null);
  }
  useInterruption(stop);
  function play(type) {
    stop();
    if (type === preview || !adult) return;
    const node = audio.current;
    setPreview(type);
    setError(false);
    node.volume = type === "music" ? options.volume : 1;
    if (type === "voice") setSpeechPace(node);
    else { node.defaultPlaybackRate = 1; node.playbackRate = 1; }
    node.src = type === "music" ? musicUrl(index) : voice(locale, "welcome").src;
    node.play().catch(e => {
      if (e.name !== "AbortError" && audio.current) {
        stop();
        setError(true);
      }
    });
  }
  return <Modal title={t("Ready to draw together?")} onClose={() => { stop(); exit(); }} className="prep">
    <div className="prep-drawing">
      <Artwork lesson={lesson} />
      <div><strong>{lesson.title[textIndex(locale)]}</strong>
        <span>{lang.flag} {lang.name} · {t(lang.region)}</span>
      </div>
    </div>
    <p className="paper-note"><PencilSimpleIcon size={25} />{words.togetherOnPaper}</p>
    <p className="coach-note">{words.coach}</p>
    <Pace options={options} update={update} />
    <label className="adult-check">
      <input type="checkbox" checked={adult} onChange={event => { stop(); confirmAdult(event.target.checked); }} />
      {t("I’m the supervising adult. I’ll stay with my child throughout.")}
    </label>
    <details className="sound-settings" onToggle={event => { if (!event.currentTarget.open) stop(); }}>
      <summary>{t("Sound options")}</summary>
      <SoundOptions options={options} words={words} update={patch => { stop(); update(patch); }} />
      <div className="sound-pair">
        <button disabled={!adult || !options.voice} onClick={() => play("voice")}>
          {preview === "voice" ? <StopIcon /> : <SpeakerHighIcon />}
          {t(preview === "voice" ? "setup.stopVoicePreview" : "Hear a hello")}
        </button>
        <button disabled={!adult || !options.music || !options.volume} onClick={() => play("music")}>
          {preview === "music" ? <StopIcon /> : <MusicNotesIcon />}
          {t(preview === "music" ? "Stop music check" : "Hear the music")}
        </button>
      </div>
      <audio ref={audio} onEnded={stop} preload="none" />
      {error && <p role="alert">{t("Sound couldn’t play. Try again, or read the written steps together.")}</p>}
    </details>
    <button className="primary wide" disabled={!adult} onClick={() => { stop(); if (adult) begin(); }}>
      {t("Let’s begin")} <ArrowRightIcon weight="bold" aria-hidden="true" />
    </button>
  </Modal>;
}

function Settings({ options, words, update, close, privacy }) {
  const { t } = useLocale();
  return <Modal title={t("For grown-ups")} onClose={close}>
    <SoundOptions {...{ options, words, update }} />
    <Pace {...{ options, update }} />
    <Toggle label={t("Still demonstrations")} checked={options.still} onChange={still => update({ still })} />
    <Toggle label={t("Extra slow")} checked={options.slow} onChange={slow => update({ slow })} />
    <p className="coach-note">{words.invite}</p>
    <div className="dialog-actions">
      <button className="quiet-button" onClick={privacy}>{t("Privacy & supervision")}</button>
      <button className="primary" onClick={close}>{t("Done")}<CheckIcon /></button>
    </div>
  </Modal>;
}

function Header({ title, options, update, show, words, position, count }) {
  const { t } = useLocale();
  return <>
    <header className="winter-header">
      <Brand />
      <nav aria-label={t("Lesson and grown-up controls")}>
        <button aria-label={t("Music")} title={t("Music")} aria-pressed={options.music} onClick={() => update({ music: !options.music })}>
          <MusicNotesIcon weight="fill" />
        </button>
        <button aria-label={words.audio} title={words.audio} aria-pressed={options.voice} onClick={() => update({ voice: !options.voice })}>
          {options.voice ? <SpeakerHighIcon weight="fill" /> : <SpeakerSlashIcon weight="fill" />}
        </button>
        <button aria-label={t("For grown-ups")} title={t("For grown-ups")} onClick={() => show("settings")}><GearIcon weight="fill" /></button>
        <button aria-label={t("Finish for now")} title={t("Finish for now")} onClick={() => show("exit")}><XIcon weight="bold" /></button>
      </nav>
    </header>
    <section className="lesson-heading" aria-labelledby="lesson-title">
      <button onClick={() => show("exit")}><ArrowLeftIcon weight="bold" />{words.return}</button>
      <h1 id="lesson-title" tabIndex={-1} className="rays">{title}</h1>
      <div className="stage-counter">
        <button aria-haspopup="dialog" onClick={() => show("timeline")}>
          {words.step.replace("#", position).replace("%", count)} <CaretDownIcon aria-hidden="true" weight="bold" />
        </button>
        <progress max={count} value={position} aria-label={t("Guided lesson progress")} />
      </div>
    </section>
  </>;
}

const boardLoader = () => import("./Board.jsx");

export function Player({ lesson, index, words, options, update, exit }) {
  const { t, locale } = useLocale();
  const sequence = useMemo(() => stagesFor(lesson, index, locale), [lesson, index, locale]);
  const [position, move] = useState(0);
  const [run, restart] = useState(0);
  const [paused, pause] = useState(false);
  const [hold, wait] = useState(false);
  const [dialog, show] = useState(null);
  const [hintRun, requestHint] = useState(0);
  const [hintOn, toggleHint] = useState(false);
  const [ready, setReady] = useState(false);
  const [attempt, retry] = useState(0);
  const [boardIssue, setBoardIssue] = useState(null);
  const [pictures, setPictures] = useState(false);
  const Board = useMemo(() => lazy(attempt ? () => import("./Board.jsx?retry") : boardLoader), [attempt]);
  const stage = sequence[position];
  const final = stage.phase === "explore";
  const title = lesson.title[textIndex(locale)];
  function go(step) {
    if (step < 0 || step >= sequence.length) return;
    pause(false);
    wait(false);
    show(null);
    restart(n => n + 1);
    move(step);
  }
  function help() {
    requestHint(n => n + 1);
    toggleHint(options.voice);
    show("help");
  }
  const helping = dialog === "help";
  const [motion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)"));
  const [reduced, reduce] = useState(motion.matches);
  useEffect(() => {
    const sync = () => reduce(motion.matches);
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, [motion]);
  const still = reduced || options.still;
  const available = pictures || (ready && !boardIssue);
  const playing = available && !paused && !dialog;
  function unavailable(reason) {
    setBoardIssue(reason);
    setReady(false);
  }
  function continueOnPaper() {
    setPictures(true);
    go(position);
  }
  const sound = useLessonSound({
    take: stage.take, track: musicUrl(index), run, options, hintRun,
    hint: helping && hintOn, enabled: playing || (helping && hintOn && available && !paused),
  });
  const { progress, quiet, revealMs } = usePaperClock({
    stage, run, still, enabled: playing && !sound.buffering, hold: options.manual || hold || final, slow: options.slow,
    speaking: sound.talking, onNext: () => go(position + 1),
  });
  useInterruption(() => {
    sound.silence();
    pause(true);
    show(current => current === "done" ? current : "interrupted");
  });
  useEffect(() => {
    document.querySelector(".lesson-heading h1")?.focus({ preventScroll: true });
    // A full module failure is handled by the boundary. Also cover a request
    // that never settles, leaving the adult an explicit retry.
    if (ready || boardIssue || pictures) return;
    const timer = setTimeout(() => setBoardIssue(issue => issue || "timeout"), 18000);
    return () => clearTimeout(timer);
  }, [attempt, ready, boardIssue, pictures]);
  function retryBoard() {
    if (attempt > 0) { location.reload(); return; }
    setBoardIssue(null);
    setReady(false);
    retry(n => n + 1);
  }
  const close = () => show(null);
  const done = () => { sound.silence(); show("done"); };
  const inGuide = Boolean(boardIssue || pictures);
  const drawing = stage.phase === "drawing";
  const canRetry = boardIssue === "failed" || boardIssue === "timeout";
  return <div className="winter-player">
    <audio ref={sound.speech} preload="none" onPlaying={() => { sound.speak(true); sound.buffer(false); }}
      onWaiting={() => sound.buffer(true)} onPause={() => { sound.speak(false); sound.buffer(false); }}
      onEnded={() => sound.speak(false)} />
    <audio ref={sound.music} preload="none" loop />
    <audio ref={sound.hintAudio} preload="none" onPlaying={() => sound.setHintPlaying(true)}
      onPause={() => sound.setHintPlaying(false)} onEnded={() => sound.setHintPlaying(false)} />
    <Header {...{ title, options, update, show, words }} position={position + 1} count={sequence.length} />
    <main className="lesson-wrap">
      <section className="board-sheet" aria-label={t("Watch here. Draw on paper.")}>
        <div className="sheet-surface">
          {inGuide ? (
            <PaperGuide lesson={lesson} stepIndex={position - 1} />
          ) : (
            <DemonstrationErrorBoundary key={attempt} resetKey={attempt} locale={locale} onRetry={retryBoard}
              onError={() => unavailable("failed")}>
              <Suspense fallback={<PaperGuide lesson={lesson} stepIndex={position - 1} />}>
                <Board lesson={lesson} stepIndex={position - 1} progress={still ? 1 : progress}
                  revealMs={revealMs} onUnavailable={unavailable} onReady={() => setReady(true)}
                  label={t("Teacher demonstration — draw on your paper")} />
              </Suspense>
            </DemonstrationErrorBoundary>
          )}
        </div>
        {boardIssue && !pictures && <div className="demonstration-unavailable paper-offer" role="alert">
          <p>{t("The drawing demonstration is unavailable.")}</p>
          <button className="primary guide-continue" onClick={continueOnPaper}>{words.guideContinue}</button>
          {canRetry && <button onClick={retryBoard}>{t("Try loading the demonstration again")}</button>}
        </div>}
        <div className="board-actions">
          <button onClick={() => go(position - 1)} disabled={!position}><ArrowLeftIcon weight="bold" />{t("Back")}</button>
          <button onClick={() => pause(!paused)}>{paused ? <PlayIcon weight="fill" /> : <PauseIcon weight="fill" />}
            {t(paused ? "Resume this step" : "lesson.pause")}</button>
          <button aria-pressed={hold} onClick={() => wait(!hold)}>
            <ClockIcon weight="bold" />{t(hold ? "Continue lesson" : "lesson.moreTime")}</button>
        </div>
      </section>
      <article className="step-panel">
        <LessonReference lesson={lesson} />
        <div className="step-copy" aria-live="polite" aria-atomic="true">
          <h2>{words[stage.phase]}</h2>
          <p className="step-caption">{stage.caption}</p>
          {stage.take.text !== stage.caption && options.voice && <p className="voice-caption">
            <SpeakerHighIcon aria-hidden="true" weight="fill" />{stage.take.text}
          </p>}
        </div>
        <p className="lesson-status" role="status">
          {!available ? (boardIssue ? words.paperSteps : t("Getting our drawing ready…")) :
            sound.failure ? t("Sound couldn’t play. Try again, or read the written steps together.") :
            paused ? t("The drawing and sound are paused. We’ll stay right here.") :
            pictures && drawing ? words.guideTip :
            final || hold || options.manual ? t("All the time you need.") :
            quiet ? t(stage.phase === "colour" ? "Your quiet colouring time." : "Your quiet drawing time.") :
            t("Watch here. Draw on paper.")}
        </p>
        <div className="step-actions">
          <button onClick={() => go(position)}><ArrowCounterClockwiseIcon weight="bold" />{t("Replay")}</button>
          <button onClick={help}><QuestionIcon weight="bold" />{t("Help")}</button>
        </div>
        <button className="next-step" onClick={() => final ? done() : go(position + 1)}>
          {t(final ? "Finish drawing" : "Next step")}
          {final ? <CheckIcon weight="bold" /> : <ArrowRightIcon weight="bold" />}
        </button>
      </article>
    </main>
    {dialog === "timeline" && <Modal title={t("Lesson timeline")} onClose={close}>
      <ol className="step-list">
        {sequence.map((item, i) => (
          <li key={i}>
            <button aria-current={i === position ? "step" : undefined} onClick={() => go(i)}>
              <strong>{i + 1}</strong>
              <span>{item.caption}</span>
            </button>
          </li>
        ))}
      </ol>
    </Modal>}
    {helping && <Modal title={t("Help")} onClose={close}>
      <p className="hint-copy">{stage.take.hint.text}</p>
      {options.voice && <button className="sound-check" onClick={() => {
        requestHint(n => n + 1);
        toggleHint(!sound.hintPlaying);
      }} disabled={paused}>
        {sound.hintPlaying ? <StopIcon /> : <SpeakerHighIcon />}
        {t(sound.hintPlaying ? "help.stopHint" : "help.playHint")}
      </button>}
      <p className="gentle-note">{stage.caption}</p>
      <button className="primary wide" onClick={close}>{t("Back to this step")}</button>
    </Modal>}
    {dialog === "settings" && <Settings {...{ options, words, update, close }} privacy={() => show("privacy")} />}
    {dialog === "privacy" && <Privacy christmas onClose={() => show("settings")} />}
    {dialog === "exit" && <Modal title={t("Finish this little drawing?")} onClose={close}>
      <p>{t("Your paper is yours to keep. Going home starts a fresh lesson next time.")}</p>
      <div className="end-actions">
        <button className="primary wide" onClick={close}>{t("Stay with this drawing")}</button>
        <button onClick={exit}>{t("Finish and go home")}</button>
      </div>
    </Modal>}
    {dialog === "interrupted" && <Modal title={t("We paused because playback was interrupted. Nothing has moved ahead.")}>
      <p>{t("The drawing and sound are paused. We’ll stay right here.")}</p>
      <button className="primary wide" onClick={() => { pause(false); close(); }}>{t("I’m here with my child and ready to continue.")}</button>
    </Modal>}
    {dialog === "done" && <Modal title={t("A drawing that’s yours.")} onClose={close}>
      <Artwork lesson={lesson} className="finished-picture" />
      <p>{t("Your picture can tell its own story. Talk about it together, if you like.")}</p>
      <div className="end-actions">
        <button className="primary wide" onClick={exit}>{t("Choose another drawing")}<ArrowRightIcon /></button>
        <button onClick={close}>{t("Keep drawing")}</button>
      </div>
    </Modal>}
  </div>;
}
