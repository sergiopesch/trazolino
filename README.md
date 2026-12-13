<p align="center">
  <img src="public/brand/pencil.webp" width="96" alt="A friendly drawing pencil" />
</p>

# Trazolino · Christmas on paper

[Open Trazolino](https://trazolino.org/) · [Español latinoamericano](https://trazolino.org/?lang=es-419) · [Español de España](https://trazolino.org/?lang=es-ES)

Draw a tree together, invent a jumper for a polar bear or build a snowy village. Trazolino shows a pencil moving across a read-only tldraw board. The child and their grown-up each draw on paper.

[Christmas guide](docs/christmas.md) · [All 30 drawings](docs/media/christmas-gallery.jpg) · [Teaching notes](docs/christmas-art.md) · [Watch the snowman lesson](docs/media/snowman-es-419-excerpt.mp4) · [Spanish lesson](docs/media/christmas-es-419.png) · [Step pictures](docs/media/christmas-steps.png) · [Phone layout](docs/media/christmas-phone.png) · [Music sampler](docs/media/christmas-music.mp3) · [Nine voices](docs/media/christmas-voices.mp3) · [Speech review](docs/christmas-speech.md) · [Run locally](#run-locally) · [Deployment](docs/deployment.md)

![Trazolino Christmas library with level buttons and illustrated drawing choices](docs/media/home.png)

## Draw together

[Watch a 72-second Spanish excerpt](docs/media/snowman-es-419-excerpt.mp4) with [optional captions](docs/media/snowman-es-419-excerpt.vtt). This local recording shows the opening, hat, two snowballs, scarf, smile and final invitation. It skips some steps and shortens the quiet practice intervals. In the lesson, each family can pause for as long as they want.

1. Pick a language and voice, a level and a picture. All 30 drawings are available from the start.
2. Get two sheets of paper, pencils and any colours you like. A grown-up confirms they’ll stay throughout. Choose **At our pace** to decide when to move on.
3. Look at the picture together. Wave back at the snowman or try the gingerbread friend’s dance pose. Give the child time to point to something they notice.
4. Listen to the direction. The same sentence appears on screen. Find the dot, watch the red line grow and try it on your own sheets.
5. Choose **Replay** for another look, **Help** for a recorded tip or **More time** to keep drawing. Select the step number to revisit any part.
6. Add colour or leave the lines as they are. Try the final idea together or invent a different one. This step waits until you finish.

![A pencil adds the next layer of the tree, with playback controls, a coloured reference and the written direction](docs/media/lesson.png)

## The collection

| Level | Drawings | Practice |
| --- | --- | --- |
| Beginner | 10 pictures with 9–18 steps each | Big shapes, open curves and where lines meet |
| Intermediate | 10 pictures with 12–20 steps each | Repeated shapes, balance and overlapping details |
| Expert | 10 pictures with 16–22 steps each | Proportion, spaces between shapes, foreground and distance |

The nine options are British, Irish and Scottish English, Latin American and Spain Spanish, French, German, Italian and Dutch. The three English speakers share written directions. The Christmas recordings use new synthetic voices. Latin American Spanish uses a Mexican voice in place of the original Venezuelan speaker. [Hear each snowman opening](docs/media/christmas-voices.mp3) or [follow the transcript](docs/media/christmas-voices.txt).

We recorded the complete picture-specific instructions and separate Help prompts locally using [Piper](public/christmas/voices/NOTICE.md). The player runs these recordings at their original speed. All 30 [instrumental scores](docs/christmas-music.md) were composed and synthesised locally. Both voice and music are optional. Music softens under the voice.

If the teaching board cannot display the drawing, the lesson stops and offers **Continue with step pictures**. The same step stays visible. Each new line is red with a dot where the pencil starts. This option uses still illustrations and preserves the language, voice and pacing controls. The tldraw SDK still enforces its licence.

## Privacy and supervision

An adult stays alongside the child. A local acknowledgement cannot verify identity or continuous supervision. Trazolino never captures or evaluates the paper drawing. There is no camera, microphone, upload, account, advertising, analytics integration, live AI or stored child profile. The hosting provider handles ordinary web requests and operational logs.

## Run locally

Use Node.js 24. From a checkout of this edition, run

```sh
npm ci
npm run dev
```

Development on localhost runs the full lesson. The prepared recordings, music, fonts, illustration files and tldraw assets are included. No generation services or credentials are needed. Production builds require a valid `VITE_TLDRAW_LICENSE_KEY` for the deployment domain. Without a key the build shows the Christmas screenshot tour and excludes the teaching SDK.

```sh
npm run check:christmas
npm run check
npm run review:christmas
npx playwright install chromium
npm run test:browser -- christmas --project=desktop-chromium --project=small-screen-chromium
```

The full source suite requires Python 3 and FFmpeg 8.x for the original offline audio fixtures. The browser configuration starts the Christmas studio and a separate local server for the original regression tests. See the [Christmas guide](docs/christmas.md) for authoring, media checks and test scope, and [development](docs/development.md) for the original platform and its tooling.

## Project status and rights

This is an evolving family drawing project. Automated checks do not establish educational efficacy, legal compliance, comprehensive accessibility or safeguarding approval. Our next steps are educator/family evaluation, native-language listening review and carefully reviewing additional languages.

The hosted application at trazolino.org runs under a tldraw hobby (non-commercial) licence approved on **11 November 2026**, valid until **11 November 2027**, covering both trazolino.org and the originally registered Site domain. Licence keys are excluded from this repository, and the SDK's licence enforcement is unchanged. See the [tldraw licensing documentation](https://tldraw.dev/community/license).

## License

Trazolino's own code is released under the MIT License (see the [LICENSE](LICENSE) file). You are free to use, modify, and distribute this code under the terms of the MIT License.

However, Trazolino depends on third-party components that have their own licenses:

- **tldraw** (version 5.5.2): The drawing SDK uses the [tldraw license](public/tldraw/LICENSE.md), which is a proprietary license. Anyone deploying Trazolino for production use must obtain their own tldraw license key. For licensing options and requirements, see the [tldraw licensing documentation](https://tldraw.dev/community/license).
- Other third-party components retain their own terms. See [third-party notices](THIRD_PARTY_NOTICES.md), [narration provenance](public/narration/NOTICE.md), and [Christmas media provenance](public/christmas/voices/NOTICE.md).
