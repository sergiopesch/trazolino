# Christmas teaching voices

Families follow a drawing on the board and the Christmas directions on screen.
The accompanying voice coaches a movement, a shape relationship or a colour
technique. It does not read every caption verbatim. An adult can read the
subject-specific directions with the child.

This edition uses the nine original Trazolino speakers. Each teaching cue
plays a single continuous recording. Most play directly from the original
files. When a recording also describes an unrelated picture, the player
uses a contiguous excerpt of complete sentences cut at a natural pause.
There are no joins between recordings inside a cue. Help plays a separate,
uncut recording on request.

See the original [recording notice](/narration/NOTICE.md) for provenance
and applicable provider terms. The Christmas edit uses local FFmpeg
processing only. It makes no speech-generation calls, trains no models and
collects no family audio.

In the source repository, scripts/christmas-voices.mjs links each cue to
its original recording IDs and speaker-specific edit points. It verifies
source and output hashes, text, speaker identity and duration metadata.
The optional decode checks the length and peak of each retained excerpt.
Automated checks cannot establish pronunciation, naturalness or suitability
for a family. Full listening and independent native-speaker review are pending.

# Christmas music

Every drawing has its own original instrumental loop. The thirty scores
were composed and synthesised offline from notes, oscillators and filtered
noise. No external samples or music generation service were used.
See docs/christmas-music.md and scripts/christmas-music.py in the repository.
