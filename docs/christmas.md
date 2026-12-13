# Drawing Christmas together

## At the table

Give each person a sheet of paper and a pencil. Put the screen where both can see it and keep the paper within easy reach. Let the child choose a picture. The first image shows what the lines could become. The large example on the board is the one to follow. The small colour reference comes from exactly the same lines as the moving pencil.

Try the tree first. Ask where it looks widest. Invite the child to point, then each draw a triangle with space above it. As you draw the next layer, say what you notice about your own line. “Mine goes a little further out on this side.” If the child wants help, show that movement again on your paper. They can leave the decorations for another day.

If hands get tired, put the pencil down. **Pause** keeps the picture visible and silences the lesson. **More time** lets the demonstration finish and holds that step. Tap the step number to go back to any direction. Choose **At our pace** for manual progression throughout. The last idea always stays open.

## What the lessons teach

Every lesson has a question about the picture, a sequence of pencil movements, a colour demonstration and a final invitation. See the [illustrated gallery](media/christmas-gallery.jpg) and [teaching notes for each lesson](christmas-art.md). Each level has ten pictures. Levels describe the composition and number of decisions, with no age cut-off or score.

| Beginner | Try this on your own pages | Intermediate | Try this on your own pages | Expert | Try this on your own pages |
| --- | --- | --- | --- | --- | --- |
| Christmas tree | Build wider layers under a point. | Gingerbread friend | Change an arm to show a dance. | Gingerbread cottage | Fit new windows into a taller building. |
| Snowman | Compare the two snowballs and draw around the scarf. | Reindeer | Branch a line into antlers. | Snow globe | Scale down a cabin to fit between trees. |
| Candy cane | Draw a curve and follow its bend. | Festive hot cocoa | Let steam curl into a shape. | Santa’s sleigh | Hide part of a passenger behind the rim. |
| Christmas bauble | Fit a band and loop to a round shape. | Santa Claus | Carry a wavy edge around the beard. | Christmas polar bear | Repeat a pattern across a curved shape. |
| Wrapped present | Cross two ribbons on a box. | Christmas wreath | Look at the space inside a ring. | Toy train | Put both pages together and line up the rails. |
| Santa’s hat | Show a soft shape folding over. | Winter penguin | Turn ovals into a trail of footprints. | Snowy village | Make distant houses smaller. |
| Cosy mitten | Swap sides for the second thumb. | Snowflake | Repeat a mark along six arms. | Rocking horse | Balance a new toy on a curved runner. |
| Christmas stocking | Connect a tall shape to a rounded toe. | Nutcracker | Change a face with one eyebrow. | Robin on holly | Turn a second bird to face the first. |
| Christmas holly | Join pointed leaves around berries. | Christmas candle | Use short lines to suggest light. | Christmas fireplace | Fit a new shape into the foreground. |
| Jingle bell | Change the length of a sound mark. | Christmas elf | Tilt the ears towards a sound. | Northern lights | Vary the height of waves in a distant sky. |

## Why this sequence

- **Look before drawing.** In a [small randomised study by Vlach and Carver](https://ecrp.illinois.edu/v10n1/vlach.html), kindergarteners who practised observing objects improved on drawing detail and accuracy measures. Each opening prompt asks about something visible, such as the gap inside a wreath.
- **Name a relationship.** [Bremner and colleagues](https://pubmed.ncbi.nlm.nih.gov/10953929/) found that highlighting faces helped children transfer what they practised in a cube task. Here the adult can ask where an edge meets the previous shape. A line can end against another shape without retracing the shared edge.
- **Give the adult a drawing too.** [Braswell and Callanan](https://digitalcommons.wayne.edu/mpq/vol49/iss4/5/) observed a relationship between discussion of identifying features and drawing sophistication. An adult can describe their choices and ask about the child’s version. Neither sheet needs correcting.
- **Change one decision.** The last question invites the child to use the movement in a new way. A second candy cane curves the other way to make a heart. The child can also finish with just the first cane.

These design choices draw on the [project’s evidence review](../research/teaching-methodology-review.md). The studies covered specific ages, materials and tasks. They do not validate these digital lessons, these timings or a particular learning outcome.

## Teaching board and pacing

The catalogue in `src/christmas/directory.json` loads first. Selecting a card loads its level and the family setup. Starting the lesson loads the tldraw SDK. Each of 575 gestures has a locked shape on a 320 by 280 page. A separate fill contour can reuse an earlier edge. The moving pencil follows the visible path by distance. The colouring pass reveals clipped crayon strokes. Reduced motion and still demonstrations show the current step complete.

The three level files contain 83, 118 and 155 drawing steps. Adding three other stages per lesson gives 446 stages per voice. The written columns are English, Latin American Spanish, Spain Spanish, French, German, Italian and Dutch. The three English speakers share that first column. The nine versions total 4,014 stages.

`playback.js` reserves time for the longer of the demonstration and spoken cue. Ordinary practice allows 18 seconds to observe, 34 seconds plus 6.5 seconds per pencil contact to draw, and 90 seconds for colour. Extra slow extends demonstration and practice time. The clock ignores long gaps. A hidden page or interruption silences playback and requires the grown-up to continue. These times are adjustable starting points for families.

The family has 850 milliseconds to find the starting point before the pencil sets off. The current step is red, with previous lines in dark pencil. A small ring shows where to begin. The pencil lifts between separate marks for 350 milliseconds. The board checks for visible ink or a pencil, checks again after a resize and monitors later canvas loss. If the editor fails, the lesson stops and displays the current paper step. The family can choose **Continue with step pictures**. This uses standalone static illustrations and restarts the current instruction. A red line indicates the new movement and a ring marks the starting point. A rejected editor is never restarted. A production build without a key still serves the screenshot tour only.

## Voice and music

Each of the 30 openings invites the family into a particular picture. For the [snowman](media/christmas-snowman.png), wave back, then compare the head and tummy. For the gingerbread friend, try the pose before drawing and decide which hand is higher. An adult can wait for an answer or show how to look again. During the drawing, the voice says the complete caption. Help gives another way to try that movement.

The [72-second Spanish walkthrough](media/snowman-es-419-excerpt.mp4) shows steps 1–7, 10 and 18 at normal speech speed. Practice pauses are shortened in the video. [Spanish subtitles](media/snowman-es-419-excerpt.vtt) are available separately.

The [nine-voice sample](media/christmas-voices.mp3) plays the same snowman opening in every voice, starting with Latin American Spanish. See the [transcript](media/christmas-voices.txt). We recorded the Christmas directions, family prompts, hints and setup greetings from fresh scripts with local Piper models. The player uses 5,066 distinct speech files. Repeated wording in a single voice can share a file. The player runs at normal speed. Model timing, short sentence pauses and loudness adjustment are built into the recordings.

The [credits](../public/christmas/voices/NOTICE.md) identify the speakers and regional limits. The [speech audit](christmas-speech.md) covers file identity, pacing, speech recognition and words to check by ear. In particular, the Latin American Spanish model uses a Mexican voice. It changes the earlier Venezuelan accent. The release has no independent native-speaker sign-off.

The [music sampler](media/christmas-music.mp3) visits six scores in order, beginning with the tree, penguin, holly, mitten, elf and robin. The [music guide](christmas-music.md) describes the instruments, the thirty scores and the technical checks.

## Maintaining the edition

1. In `src/christmas/`, edit the level files for geometry and directions, `prompts.js` for opening and closing ideas, `colouring.js` for the colouring direction and `guidance.js` for technique-specific Help. Each pencil contact has one continuous path. Check placement against the preceding marks in colour, outline and motion.
2. Keep the MP3 scores in catalogue order. Use `node scripts/christmas-directory.mjs --write` to refresh the step counts and `node scripts/christmas-cards.mjs` to render the numbered WebP cards from the teaching art. This uses Playwright Chromium. Set `CHROMIUM_PATH` to use a local Chromium executable.
3. If a script changed, regenerate the affected audio as described below. Run `npm run check:christmas` to verify the scripts, speaker identities, hashes, drawing paths and all 270 combinations.
4. Generate the [offline listening sheets](localization/README.md#christmas-course-review) with `npm run review:christmas`. Match feedback to the worksheet and recording hashes. Independent native-speaker listening and educator, family and physical-device trials are separate acceptance steps.
5. Run `npm run check` and the [browser checks](../README.md#run-locally). The development server defaults to Christmas. The original browser regression server uses `--mode classic`. A production build without an appropriate key remains a screenshot tour. The [deployment guide](deployment.md) covers release verification.

### Local recording workflow

Render only on an authoring machine. The site and build need no models. In a separate Python environment install `piper-tts==1.4.2`, `numpy`, `scipy`, `soundfile==0.14.0` with libsndfile MP3 support and `pyloudnorm==0.2.0`. Extract the nine [model archives](../public/christmas/voices/NOTICE.md) to `output/models/vits-piper-<model>/`. Keep the model names, ONNX files and JSON sidecars together. Check the speaker index and pronunciation in a short sample before rendering a course.

```sh
mkdir -p output/speech
node scripts/christmas-voices.mjs --plan output/speech/plan.json
python3 scripts/render-christmas-speech.py output/speech/plan.json output/models output/speech/cache --jobs 3
node scripts/christmas-voices.mjs --import output/speech/cache
python3 scripts/check-christmas-audio.py --sample
npm run check:christmas
```

The cache indexes the model, speaker, pace and exact text. The renderer screens unusually fast takes by word count and duration, then gives the model one slower pass. Word rates vary across languages. Listen to the result before judging naturalness. Use a fresh cache after changing model weights or synthesis settings. Neural runs may produce different waveforms. The importer checks the measured levels and content hashes before publishing the new index. Move any superseded files out of the public directory after matching the new index. The integrity check flags unreferenced files.
