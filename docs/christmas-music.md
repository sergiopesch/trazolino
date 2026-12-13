# Christmas music

Every drawing has a separate instrumental score. Each starts with its own eight-bar tune, moves through a bridge shared by its suite and returns to the opening melody with a second instrument. The triple and compound metres add an eight-bar exchange between the two players.

| Suite | Metre | Drawings in catalogue order |
| --- | --- | --- |
| Waltz | 3/4 | 01 Tree, 04 Ornament, 15 Wreath, 17 Snowflake, 22 Snow globe |
| Hearth | 4/4 | 07 Mitten, 13 Cocoa, 19 Candle, 26 Village, 29 Fireplace |
| Sleigh | 6/8 | 02 Snowman, 10 Bell, 12 Reindeer, 23 Sleigh, 28 Robin |
| Workshop | Swung 4/4 | 05 Gift, 11 Gingerbread friend, 18 Nutcracker, 20 Elf, 25 Train |
| Carol | 3/4 | 09 Holly, 14 Santa, 24 Bear, 27 Rocking horse, 30 Northern lights |
| Ginger | 6/8 | 03 Candy cane, 06 Hat, 08 Stocking, 16 Penguin, 21 Cottage |

The score and synthesiser live in [christmas-music.py](../scripts/christmas-music.py). The first three rising notes in *Light the tree* lead up to the top of the tree. *Train to the North* alternates pairs of short notes with a longer one. *Aurora* leaves long spaces between notes over slowly changing chords. Music is optional atmosphere. Families can draw in silence.

The instruments are synthesised locally from pitched oscillators, envelopes and filtered noise. There are no external samples, existing song recordings, generation services or paid media. The script varies the players' timing and dynamics, wraps the room reflections back into the start of the piece and places the loop boundary near a quiet crossing in both channels. Browser and device handling of MP3 encoder padding can still affect the seam.

## Verify or render

The application reads ready-to-play stereo MP3 files at 32 kHz and 96 kbit/s. Building the site does not require the rendering tools. `musicUrl(0)` through `musicUrl(29)` map directly to `public/christmas/music/01.mp3` through `30.mp3`. If the catalogue order changes, move the corresponding score numbers and assets together.

The reference render used Python 3.12, NumPy 2.3.5, SciPy 1.17.0 and FFmpeg 7.1.5 with libmp3lame. Run these commands from the repository root.

```sh
# Check all existing tracks without changing them.
python3 scripts/christmas-music.py --check

# Render just the tree and the northern lights.
python3 scripts/christmas-music.py 1 30

# Rebuild the whole collection.
python3 scripts/christmas-music.py
```

Each render uses a fixed seed and replaces a file only after decoding and checking it. The script checks the duration against the score, integrated loudness within 1 LU of −20 LUFS, true peak at or below −2 dBTP and loudness range at or below 7 LU. It also compares the sample change across the seam with the 99.5th percentile of adjacent changes inside the recording. The thresholds are engineering targets for this mix. Volume preferences and suitability for an individual child still need family judgement.
