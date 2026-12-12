import { useState } from "react";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  HeartIcon,
  PauseIcon,
  PencilSimpleIcon,
} from "@phosphor-icons/react";
import { Brand } from "./christmas/Brand.jsx";
import { REVIEW_STAGES } from "./review-tour.js";
import "./review.css";

// This entry has English review copy only. Keep lesson resources out of the
// restricted build, including the locale registry's lazy module references.
export const dynamicLocale = () => null;

export function SiteEntry() {
  const [stageIndex, setStageIndex] = useState(0);
  const stage = REVIEW_STAGES[stageIndex];
  if (!stage) throw new TypeError("A known review stage is required.");
  return (
    <main className="licence-review">
      <header className="review-header">
        <Brand />
        <span className="review-badge">Hobby licence review</span>
      </header>

      <section className="review-hero" aria-labelledby="review-title">
        <div className="review-hero-copy">
          <p className="eyebrow">A PERSONAL, NONCOMMERCIAL FAMILY PROJECT</p>
          <h1 id="review-title">
            Let’s draw<br />
            <span>Christmas!</span>
          </h1>
          <p className="review-lead">
            Pick a Christmas tree, a robin or a whole snowy village. Watch one
            pencil movement, then try it together on paper. There are 30 drawings
            to explore at your own pace.
          </p>
          <p className="review-hero-note">
            <span aria-hidden="true" />
            Local prototype built with the tldraw React SDK.
          </p>
          <a className="review-link" href="#lesson-preview">
            Take a look at the lesson <ArrowDownIcon size={18} />
          </a>
        </div>
        <figure className="review-hero-media">
          <img
            src="/review/collection.jpg"
            width="1280"
            height="960"
            alt="Trazolino’s Christmas drawing collection with a tree, a snowman, a candy cane and a bauble."
            fetchPriority="high"
          />
          <figcaption>
            A teacher's drawing on screen. A child's drawing on paper.
          </figcaption>
        </figure>
      </section>

      <div className="review-status" role="note">
        <strong>Screenshot preview only.</strong>
        <p>
          This build has no tldraw key. The hosted lesson will be enabled after a hobby licence
          key is configured for this domain.
        </p>
      </div>

      <section
        id="lesson-preview"
        className="review-preview"
        aria-labelledby="preview-title"
      >
        <div className="review-section-heading">
          <p className="eyebrow">A SHORT TOUR OF THE LOCAL PROTOTYPE</p>
          <h2 id="preview-title">Watch a little. Try it together.</h2>
          <p>
            Choose a stage to explore the real interface. This is a manual
            screenshot walkthrough.
          </p>
        </div>
        <div
          className="review-chapters"
          role="group"
          aria-label="Screenshot walkthrough stages"
        >
          {REVIEW_STAGES.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={stageIndex === index}
              aria-controls="prototype-screenshot"
              onClick={() => setStageIndex(index)}
            >
              <span className="review-chapter-number" aria-hidden="true">
                0{index + 1}
              </span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>
        <figure id="prototype-screenshot" className="review-tour-frame">
          <img
            src={stage.image}
            width="1280"
            height="960"
            alt={stage.alt}
            loading="lazy"
          />
          <figcaption>
            <div aria-live="polite" aria-atomic="true">
              <strong>{stage.title}</strong>
              <p>{stage.caption}</p>
            </div>
            <a href={stage.image} target="_blank" rel="noopener noreferrer">
              View full size <ArrowUpRightIcon size={17} />
            </a>
          </figcaption>
        </figure>
      </section>

      <section className="review-about" aria-labelledby="tldraw-title">
        <div>
          <p className="eyebrow">WHY TLDRAW</p>
          <h2 id="tldraw-title">
            A drawing surface
            <br />
            for a patient teacher.
          </h2>
          <p>
            The local prototype uses the tldraw React SDK as a read-only
            teaching board. Each Christmas drawing unfolds one movement at a
            time, with replay and a stable view of the earlier steps.
          </p>
          <p>
            tldraw gives me the drawing surface, shape records and camera
            controls. Each demonstration leaves quiet time for practice. We can
            also choose when to move on ourselves.
          </p>
          <p>
            My daughter draws on paper. The website doesn't capture or evaluate
            her picture.
          </p>
        </div>
        <aside className="review-project-facts" aria-labelledby="facts-title">
          <h3 id="facts-title">A small project, on purpose.</h3>
          <dl>
            <div>
              <dt>Purpose</dt>
              <dd>Personal, noncommercial family use.</dd>
            </div>
            <div>
              <dt>Commercial offering</dt>
              <dd>No ads, subscriptions or payments.</dd>
            </div>
            <div>
              <dt>Current status</dt>
              <dd>
                This build shows a tour of the local Christmas edition.
              </dd>
            </div>
            <div>
              <dt>Project domain</dt>
              <dd className="review-domain">
                {window.location.hostname}
              </dd>
            </div>
          </dl>
          <p>
            The SDK and its licence checks are unchanged. This review page does
            not run an unlicensed tldraw instance.
          </p>
        </aside>
      </section>

      <section className="review-family" aria-labelledby="family-title">
        <div className="review-family-copy">
          <p className="eyebrow">MADE FOR DRAWING TOGETHER</p>
          <h2 id="family-title">
            The paper is theirs.
            <br />
            The time is ours.
          </h2>
          <ul>
            <li>
              <HeartIcon size={23} />
              <div>
                <strong>A grown-up alongside.</strong>
                <p>
                  The adult stays alongside, reads the steps and can try each
                  movement on a separate piece of paper.
                </p>
              </div>
            </li>
            <li>
              <PauseIcon size={23} />
              <div>
                <strong>No timer to race.</strong>
                <p>
                  Repeat, revisit, pause or finish. Optional instruction voice
                  and gentle music can both stay off.
                </p>
              </div>
            </li>
            <li>
              <PencilSimpleIcon size={23} />
              <div>
                <strong>Just paper and possibility.</strong>
                <p>
                  No camera, microphone, uploads, cloud AI, accounts or stored
                  child profiles are implemented.
                </p>
              </div>
            </li>
          </ul>
          <p className="review-privacy">
            No app analytics. The hosting provider receives ordinary connection
            metadata. This prototype has not been validated in a child-learning
            study.
          </p>
        </div>
        <figure className="review-phone">
          <img
            src="/review/showcase-mobile.jpg"
            width="375"
            height="849"
            alt="Actual phone-sized local prototype showing the final creative step, a Christmas tree demonstration and large labelled lesson controls."
            loading="eager"
          />
          <figcaption>The same local prototype, at phone size.</figcaption>
        </figure>
      </section>
      <footer className="review-footer">
        <span>Trazolino · a personal family project</span>
        <a href="/about/">About</a>
        <a
          href="https://tldraw.dev/get-a-license/hobby"
          target="_blank"
          rel="noopener noreferrer"
        >
          About tldraw's hobby licences <ArrowUpRightIcon size={15} />
        </a>
      </footer>
    </main>
  );
}
