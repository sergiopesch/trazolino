import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon, CaretDownIcon, CheckIcon, ListIcon, StackIcon, StarIcon } from "@phosphor-icons/react";
import { LOCALES, getLocale } from "../locale-registry.js";
import { languageFromSearch, languageHref } from "../locale-url.ts";
import { LocaleContext, useLocale } from "../i18n.jsx";
import { Modal } from "../Modal.jsx";
import { Privacy } from "../Privacy.jsx";
import { HowItWorks } from "../HowItWorks.jsx";
import { messages, speakerFlag, textIndex } from "./copy.js";
import directory from "./directory.json";
import { Brand } from "./Brand.jsx";
import "./winter.css";

const levels = ["beginner", "intermediate", "expert"];
// Browsers can cache failed module fetches. Retry with a distinct static
// import so Vite knows both URLs and no arbitrary script URL is constructed.
const lessonModules = [
  retry => retry ? import("./beginner.js?retry") : import("./beginner.js"),
  retry => retry ? import("./intermediate.js?retry") : import("./intermediate.js"),
  retry => retry ? import("./expert.js?retry") : import("./expert.js"),
];
const loadSession = retry => retry ? import("./Session.jsx?retry") : import("./Session.jsx");

function Header({ show }) {
  const { locale, t } = useLocale();
  const lang = getLocale(locale);
  return <header className="winter-header">
    <Brand />
    <nav aria-label={t("About the studio")}>
      <button className="winter-link" onClick={() => show("how")}>{t("How it works")}</button>
      <button className="winter-link" onClick={() => show("adults")}>{t("For grown-ups")}</button>
      <button className="locale-button" onClick={() => show("language")} aria-haspopup="dialog"
        aria-label={lang.name + " " + t(lang.region) + " · " + t("Choose your language")}>
        <span aria-hidden="true">{speakerFlag(lang)}</span>{lang.name}<CaretDownIcon size={18} weight="bold" />
      </button>
      <button className="winter-menu" onClick={() => show("menu")} aria-label={t("About the studio")}><ListIcon size={26} weight="bold" /></button>
    </nav>
  </header>;
}

function Hero({ words, column }) {
  return <section className="winter-hero" data-column={column}>
    <div>
      <h1 id="home-title" tabIndex={-1}>
        <span>{words.draw}</span>{" "}
        <span>{words.christmas}
          <svg aria-hidden="true" viewBox="0 0 340 24" preserveAspectRatio="none">
            <path d="M4 20Q162 -14 336 18Q341 20 334 23Q188 3 14 24Z" fill="currentColor" />
          </svg>
        </span>
      </h1>
      <p>{words.together}</p>
    </div>
  </section>;
}

function Catalogue({ level, setLevel, column, words, choose, pending }) {
  const { t } = useLocale();
  return <section className="winter-library" aria-labelledby="drawing-title">
    <div className="library-row">
      <h2 id="drawing-title" className="rays">{words.lessons}</h2>
      <div className="levels" role="group" aria-label={t("Choose a drawing level")}>
        {levels.map((id, i) => <button key={id} aria-pressed={level === i} onClick={() => setLevel(i)}>
          <span>{Array.from({ length: i + 1 }, (_, n) => <StarIcon weight="fill" key={n} aria-hidden="true" />)}</span>
          {words[id]}
        </button>)}
      </div>
    </div>
    <div className="drawing-grid" aria-busy={pending !== null}>
      {directory[level].map(({ id, title, count }, i) =>
        <button key={id} className="drawing-card" aria-haspopup="dialog" data-lesson={id} onClick={() => choose(i)}>
          <span className="drawing-art">
            <img src={"/christmas/art/" + String(level * 10 + i + 1).padStart(2, "0") + ".webp"} alt="" width="508" height="337" loading={i < 4 ? "eager" : "lazy"} />
            <span aria-hidden="true">{i + 1}</span>
          </span>
          <span className="card-label">
            <span>
              <strong>{title[column]}</strong>
              <small><StackIcon size={21} aria-hidden="true" />{pending === i ? t("Loading lessons…") : count + " " + words.steps}</small>
            </span>
            <span className="card-go"><ArrowRightIcon weight="bold" size={24} aria-hidden="true" /></span>
          </span>
        </button>)}
    </div>
  </section>;
}

function InfoDialog({ type, show, select, words }) {
  const { locale, t } = useLocale();
  const close = () => show(null);
  if (type === "language") return <Modal title={t("Choose your language")} onClose={close} className="winter-languages">
    <div className="voice-grid">
      {LOCALES.map(lang => <button key={lang.id} onClick={() => select(lang.id)} aria-pressed={lang.id === locale}>
        <span aria-hidden="true">{speakerFlag(lang)}</span>
        <span><strong lang={lang.id}>{lang.name}</strong><small>{t(lang.region)}</small></span>
        {lang.id === locale && <CheckIcon weight="bold" aria-hidden="true" />}
      </button>)}
    </div>
  </Modal>;
  if (type === "how") return <HowItWorks onClose={close} />;
  if (type === "privacy") return <Privacy christmas onClose={close} />;
  if (type === "menu") return <Modal title={t("About the studio")} onClose={close}>
    <div className="winter-menu-items">
      <button onClick={() => show("how")}>{t("How it works")}</button>
      <button onClick={() => show("adults")}>{t("For grown-ups")}</button>
      <button onClick={() => show("privacy")}>{t("Privacy & supervision")}</button>
      <a href={languageHref("/about/", locale)}>{t("About")}</a>
    </div>
  </Modal>;
  if (type === "adults") return <Modal title={t("For grown-ups")} onClose={close}>
    <p>{words.invite}</p>
    <p>{words.coach}</p>
    <p>{t("Pause keeps the picture visible while you draw. Resume this step continues; Next step moves on.")}</p>
    <p className="gentle-note">{t("Stay alongside. Different lines, extra time and skipped details are welcome.")}</p>
    <div className="dialog-actions">
      <button className="quiet-button" onClick={() => show("privacy")}>{t("Privacy & supervision")}</button>
      <button className="primary" onClick={close}>{t("Done")}</button>
    </div>
  </Modal>;
  return null;
}

export function ChristmasStudio() {
  const [locale, selectLocale] = useState(() => languageFromSearch(location.search, LOCALES.map(l => l.id)));
  const [level, setLevel] = useState(0);
  const [overlay, show] = useState(null);
  const [entry, setEntry] = useState(null);
  const [started, start] = useState(false);
  const [pending, setPending] = useState(null);
  const [failed, setFailed] = useState(null);
  const [options, setOptions] = useState({ music: true, voice: true, volume: 0.18, manual: false, still: false, slow: false });
  const update = patch => setOptions(last => ({ ...last, ...patch }));
  const request = useRef(0);
  const column = textIndex(locale);
  const words = Object.fromEntries(Object.entries(messages).map(([key, values]) => [key, values[column]]));
  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = "Trazolino — " + words.draw + " " + words.christmas;
  }, [locale]);

  function cancel() {
    ++request.current;
    setPending(null);
    setFailed(null);
  }
  async function choose(i, retry = false) {
    cancel();
    const token = request.current;
    setPending(i);
    try {
      const [group, studio] = await Promise.all([lessonModules[level](retry), loadSession(retry)]);
      if (token === request.current) setEntry({ lesson: group.default[i], index: 10 * level + i, studio });
    } catch {
      if (token === request.current) setFailed({ i, retry });
    } finally {
      if (token === request.current) setPending(null);
    }
  }
  function exit() {
    setEntry(null);
    if (started) {
      start(false);
      requestAnimationFrame(() => document.querySelector('[data-lesson="' + entry.lesson.id + '"]')?.focus());
    }
  }
  return <LocaleContext.Provider value={locale}>
    <div className="winter">
      {started ? <entry.studio.Player {...entry} words={words} options={options} update={update} exit={exit} /> :
        <>
          <Header show={name => { cancel(); show(name); }} />
          <main>
            <Hero words={words} column={column} />
            <Catalogue {...{ level, column, words, choose, pending }} setLevel={n => { cancel(); setLevel(n); }} />
          </main>
          <Footer show={name => { cancel(); show(name); }} />
          <InfoDialog type={overlay} words={words} show={show} select={id => {
            selectLocale(id);
            history.replaceState(null, "", languageHref(location.pathname, id));
            show(null);
          }} />
          {failed !== null && <Failure retry={() => failed.retry ? location.reload() : choose(failed.i, true)} close={cancel} />}
          {entry && <entry.studio.Setup {...entry} words={words} options={options} update={update} exit={exit}
            begin={() => { window.scrollTo(0, 0); start(true); }} />}
        </>}
    </div>
  </LocaleContext.Provider>;
}

function Failure({ retry, close }) {
  const { t } = useLocale();
  return <Modal title={t("The selected language could not load. Please try again.")} onClose={close}>
    <button className="primary wide" onClick={retry}>{t("Try again")}</button>
  </Modal>;
}

function Footer({ show }) {
  const { t, locale } = useLocale();
  return <footer className="winter-footer">
    <button onClick={() => show("privacy")}>{t("Privacy & supervision")}</button>
    <a href={languageHref("/about/", locale)}>{t("About")}</a>
  </footer>;
}
