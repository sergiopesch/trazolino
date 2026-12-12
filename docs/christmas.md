# Drawing Christmas together

## At the table

Give each person a sheet of paper and a pencil. Put the screen where both can see it and keep the paper within easy reach. Let the child choose a picture. The first image shows what the lines could become. The large example on the board is the one to follow. The small colour reference comes from exactly the same lines as the moving pencil.

Try the tree first. Ask where it looks widest. Invite the child to point, then each draw a triangle with space above it. As you draw the next layer, say what you notice about your own line. “Mine goes a little further out on this side.” If the child wants help, show that movement again on your paper. They can leave the decorations for another day.

If hands get tired, put the pencil down. **Pause** keeps the picture visible and silences the lesson. **More time** lets the demonstration finish and holds that step. Tap the step number to go back to any direction. Choose **At our pace** for manual progression throughout. The last idea always stays open.

## What the lessons teach

Every lesson has a question about the picture, a sequence of pencil movements, a colour demonstration and a final invitation. Each level has ten pictures. Levels describe the composition and number of decisions, with no age cut-off or score.

| Beginner | Try this on your own pages | Intermediate | Try this on your own pages | Expert | Try this on your own pages |
| --- | --- | --- | --- | --- | --- |
| Christmas tree | Build wider layers under a point. | Gingerbread friend | Change an arm to show a dance. | Gingerbread cottage | Fit new windows into a taller building. |
| Snowman | Stack circles of different sizes. | Reindeer | Branch a line into antlers. | Snow globe | Scale down a cabin to fit between trees. |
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

The catalogue in `src/christmas/directory.json` loads first. Selecting a card loads its level and the family setup. Starting the lesson loads the tldraw SDK. Each of 464 gestures has a locked shape on a 320 by 280 page. A separate fill contour can reuse an earlier edge. The moving pencil follows the visible path by distance. The colouring pass reveals clipped crayon strokes. Reduced motion and still demonstrations show the current step complete.

The three level files contain 66, 105 and 122 drawing steps. Adding three other stages per lesson gives 383 stages per voice. The written columns are English, Latin American Spanish, Spain Spanish, French, German, Italian and Dutch. The three English speakers share that first column. The nine versions total 3,447 stages.

`playback.js` reserves time for the longer of the demonstration and spoken cue. Ordinary practice allows 18 seconds to observe, 34 seconds plus 6.5 seconds per pencil contact to draw, and 90 seconds for colour. Extra slow extends demonstration and practice time. The clock ignores long gaps. A hidden page or interruption silences playback and requires the grown-up to continue. These times are adjustable starting points for families.

The pencil pauses briefly between separate marks. The board checks for visible ink or a pencil, checks again after a resize and monitors later canvas loss. If the editor fails, the lesson stops and displays the current paper step. The family can choose **Continue with step pictures**. This uses standalone static illustrations and restarts the current instruction. A red line indicates the new movement and a ring marks the starting point. A rejected editor is never restarted. A production build without a key still serves the screenshot tour only.

## Voice and music

The adult reads each Christmas direction. An accompanying voice gives a technique tip for the movement. For example, where the screen asks for a triangle with room for the star, the voice describes the slope up to the tip and back down. The exact spoken line appears by the speaker icon, or once as the main direction when they match. Help gives an additional recorded tip alongside the original direction. The two texts serve different roles. A non-reader needs the grown-up for the subject-specific words.

The [nine-voice sample](media/christmas-voices.mp3) plays one uninterrupted clip per voice, with a one-second gap. The Venezuelan Spanish example starts at 0:25. See the [transcript](media/christmas-voices.txt). The editor selects one original recording or a continuous excerpt from one recording. There are no splices between takes. The player requests 0.92× speed with pitch preservation and budgets the slower duration before practice. The sampler is at the original speed. Across all nine lesson sequences, 3,231 instructions use uncut files, 216 use single-source excerpts and all 3,447 Help assignments use uncut files. The player uses 2,237 unique speech files, including the welcome previews.

The [music sampler](media/christmas-music.mp3) visits six scores in order, beginning with the tree, penguin, holly, mitten, elf and robin. The [music guide](christmas-music.md) describes the instruments, the thirty scores and the technical checks.

## Maintaining the edition

1. Edit the level files, `prompts.js`, `copy.js` and `stages.js` in `src/christmas/`. A drawing step has an array of translated directions, one technique cue and one or more pencil contacts. Keep each contact continuous. Match the cue, drawing direction and requested hint in every language.
2. Keep the numbered WebP reference and MP3 score aligned with the flattened lesson order. Regenerate the small directory with `node scripts/christmas-directory.mjs --write`. Use `npm run update:social-card` after a change to the share design.
3. Run `npm run check:christmas`. This compares prepared voice sources and hashes, checks drawing paths and verifies the complete cross-product of lessons and locales. The additional `node scripts/christmas-voices.mjs --decode` decodes edited narration with FFmpeg. Rebuild edits only when necessary, using the [recording notice](../public/christmas/voices/NOTICE.md).
4. Generate the [offline listening sheets](localization/README.md#christmas-course-review) with `npm run review:christmas`. Match feedback to the worksheet and recording hashes. Independent native-speaker listening and educator, family and physical-device trials are separate acceptance steps.
5. Run `npm run check` and the [browser checks](../README.md#run-locally). The development server defaults to Christmas. The dedicated original browser regression server uses `--mode classic`. A production build without an appropriate key remains a screenshot tour. The [deployment guide](deployment.md) covers release verification.
