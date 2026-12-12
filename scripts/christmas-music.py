"""Trazolino Christmas score. Render or check MP3 loops offline, see docs/christmas-music.md."""
from argparse import ArgumentParser
from dataclasses import dataclass
from pathlib import Path
import re
import subprocess
from tempfile import TemporaryDirectory

import numpy as np
from scipy import signal

RATE = 32000
OUTPUT = Path(__file__).resolve().parents[1] / "public/christmas/music"


@dataclass(frozen=True)
class Air:
    number: int
    title: str
    key: int  # transpose from C in semitones
    bpm: int  # quarter notes per minute
    lead: str
    theme: str


@dataclass(frozen=True)
class Suite:
    metre: str
    harmony: str
    bridge_harmony: str
    bridge: str
    airs: tuple[Air, ...]


# Each character is an eighth note. Upper case begins at middle C, lower case
# an octave above. Hold the last note with '-' or leave a rest with '.'.
# Each drawing has its own eight-bar melody. Every five related pieces share
# a bridge, as if all five were opening a different window onto the same scene.
WALTZ = Suite(
    "3/4",
    "C Em/B Am C/G F C/E Dm G7",
    "F C/E Dm Am F Fm C/G G7",
    "A--G-A c--G-- F-G-A- E---.. A-c-d- c--G-- E-D-C- D---..",
    (
        Air(1, "Light the tree", 2, 79, "celesta",
            "E-G-c- B--G-- A--E-G E---.. F-A-c- G--E-- D--E-F G---.."),
        Air(4, "A bauble turns", -2, 76, "keys",
            "G---EG B-A-G- E---CD E-C-.. A--F-A G--E-G F-D-A- B---.."),
        Air(15, "Pine circle", -3, 82, "harp",
            "c--B-G E-G-.. c--B-A G---.. A-G-F- E--G-C F---ED D---.."),
        Air(17, "Six little arms", 3, 74, "box",
            "E-E-G- B---.. c-c-A- G---.. F-A-G- E-G-E- D-F-D- D---.."),
        Air(22, "Snow under glass", 0, 77, "flute",
            "G--c-- d-B-G- E--A-- c---.. c--d-c G--A-G F--A-F G---.."),
    ),
)
HEARTH = Suite(
    "4/4",
    "C Cmaj7 F Fm C/E Am Dm Gsus",
    "Am Em F C/E Dm Am D7 G7",
    "E--G-A-- B---G--- A-c---A- G-----.. F--A-c-- A---E--- D---A--- G---D---",
    (
        Air(7, "One warm mitten", 0, 72, "harp",
            "E---D-E- G-----.. A---G-A- c-----.. c--G--E- A---E--- F-E-D--- D---...."),
        Air(13, "Cocoa steam", 3, 70, "keys",
            "..G-A-G- E---D--- F---A--- G---.... ..E-G-E- C---E--- F-A---F- D-----.."),
        Air(19, "Candlelight", -2, 65, "flute",
            "G---E--- D---G--- A--c--A- G------- E---G--- c---A--- F--A--F- G-----.."),
        Air(26, "Windows at dusk", -3, 68, "celesta",
            "c---G-E- G---B--- c--A--F- F------- G--E--G- A---c--- d-c-A--- G-----.."),
        Air(29, "Embers and wool", 2, 66, "keys",
            "C--D--E- G---E-D- C--F--A- G---F--- E---..G- A--G--E- D---F--- G---...."),
    ),
)
SLEIGH = Suite(
    "6/8",
    "C G/B C F Dm C/G G7 C",
    "F G Em Am Dm C/E F G7",
    "A--c-A B--G-- E--G-B c---.. d--A-F G--E-- F-GA-F G---..",
    (
        Air(2, "Two snowballs", 0, 80, "marimba",
            "G-EG-- D--B-- c-GE-- F---.. D-FD-- E--G-- B-AF-D C---.."),
        Air(10, "Red ribbon bells", 4, 84, "box",
            "E--G-G D--G-G E--G-c A---.. F--A-A G--c-E D-FB-D C---.."),
        Air(12, "Soft hoofprints", -2, 78, "harp",
            "E-Gc-E D-Gd-B c--G-E F---.. A-cd-c G--E-- F-GA-B c---.."),
        Air(23, "Over the rooftops", -3, 83, "celesta",
            "G--c-d B--G-- E-Gc-d c---.. d-cA-F G-EG-c B--G-B c---.."),
        Air(28, "A robin lands", 2, 75, "flute",
            "c-GA-G B--G-D E-GA-G A---.. A--F-- E--C-- D-ED-B c---.."),
    ),
)
WORKSHOP = Suite(
    "4/4 swing",
    "C Am Dm G7 Em Am D7 G7",
    "F Fm C/E A7 Dm G7 C G7",
    "A---c-A- G--F---- E---G-E- A---.... F-F---D- B--A--G- E-D-C--- D---....",
    (
        Air(5, "The smallest parcel", -2, 81, "marimba",
            "E-G-..E- A---C--- D-F-..A- G---.... G-B-..G- c---A--- A--D--A- B---...."),
        Air(11, "Button smile", 2, 85, "celesta",
            "C--E-G-- A--E-C-- D-F-A--- B-----.. E--G-B-- c--A-E-- D-E-D--- G-----.."),
        Air(18, "Wooden guard", 3, 79, "keys",
            "G-..G-E- A---E--- F-..F-A- G---D--- E-G-B--- A-E-C--- D--A--D- D---...."),
        Air(20, "Elf on tiptoe", 0, 84, "box",
            "..E-..G- c---A--- ..F-..A- B---G--- E--D-E-- A--G-A-- D---D-A- G-----.."),
        Air(25, "Train to the North", -3, 87, "harp",
            "G-G-E--G A-A-E--A F-F-D--F G---.... B-B-G--B c-c-A--c d--A--D- B---G---"),
    ),
)
CAROL = Suite(
    "3/4",
    "F G C/E Am Dm G7 C C7",
    "Dm Am Bb F/A Dm G7 C C7",
    "F---A- c--A-- d-c-d- c----- A--F-- G--D-- E-D-C- E-----",
    (
        Air(9, "Three red berries", 2, 78, "keys",
            "A-A-F- G---D- E--G-- A---.. F-F-D- G---B- c--G-- E---.."),
        Air(14, "A knock at the door", 0, 74, "marimba",
            "F---GA B--G-- G-E-G- c---.. d-A-F- G-B-D- C-E-G- G---.."),
        Air(24, "Bear in a jumper", -2, 77, "flute",
            "F-A-c- B--G-- E---G- A--E-- F--D-F G--D-F E-C-D- E---.."),
        Air(27, "Wooden rocker", 3, 81, "celesta",
            "c--A-c B--G-B G--E-G A---.. A--F-A G--D-G E--C-E G---.."),
        Air(30, "Aurora", -3, 69, "harp",
            "A---c- d---B- G--E-- A---.. F---A- B---D- E--G-- c---.."),
    ),
)
GINGER = Suite(
    "6/8",
    "C F/A G C/E Am Dm Gsus G7",
    "Am Em F C/E Dm C/G G7 C",
    "A-BA-G E--G-- A-cA-G G--E-- F--A-F G--E-- D--F-D C---..",
    (
        Air(3, "Candy stripes", 3, 77, "harp",
            "C-EG-- F-Ac-- B-GD-- E---.. A-EA-- F-DA-- G-DC-- D---.."),
        Air(6, "A bobble of snow", -3, 73, "box",
            "G--E-- F--A-- B-dB-G E---.. c--A-- d--A-- G-ED-C D---.."),
        Air(8, "Stocking at midnight", -2, 69, "keys",
            "G---EG A--c-- B---GD E--G-- A--c-A F--A-F D--C-- D---.."),
        Air(16, "Little footprints", 2, 79, "marimba",
            "E-EG-E F-FA-F D-DG-D E---.. C-CE-A D-DF-A G--D-C D---.."),
        Air(21, "Gingerbread roof", 0, 71, "celesta",
            "c--G-- A-GF-A B--G-- G---.. A--E-- F-ED-F G--C-- D---.."),
    ),
)

SUITES = (WALTZ, HEARTH, SLEIGH, WORKSHOP, CAROL, GINGER)

# Upright bass + three string voices, with inversions for stepwise motion.
CHORDS = {
    "C":     (36, 48, 55, 64),
    "C/E":   (40, 48, 55, 64),
    "C/G":   (43, 48, 55, 64),
    "Cmaj7": (36, 47, 55, 64),
    "C7":    (36, 46, 55, 64),
    "Dm":    (38, 50, 57, 65),
    "D7":    (38, 48, 54, 62),
    "Em":    (40, 47, 55, 64),
    "Em/B":  (35, 47, 55, 64),
    "F":     (41, 48, 57, 65),
    "F/A":   (45, 48, 57, 65),
    "Fm":    (41, 48, 56, 65),
    "G":     (43, 50, 59, 67),
    "G/B":   (35, 50, 59, 67),
    "G7":    (43, 50, 59, 65),
    "Gsus":  (43, 50, 60, 67),
    "Am":    (45, 48, 57, 64),
    "A7":    (45, 49, 55, 64),
    "Bb":    (34, 50, 58, 65),
}
PITCHES = dict(zip("CDEFGABcdefgab", (60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79, 81, 83)))
# Tuning, amplitude and exponential decay (in seconds) of each ringing mode.
# Mallets strike bars with inharmonic modes, plucked strings gently stretch.
MODES = {
    "celesta": ((1, 1, .77), (2.002, .19, .4), (3.97, .20, .21), (8.92, .065, .079)),
    "box": ((1, 1, .6), (1.0034, .28, .38), (2.008, .12, .27), (5.84, .12, .077),
            (8.26, .058, .04)),
    "marimba": ((1, 1.34, .29), (3.997, .20, .112), (9.36, .07, .037)),
    "keys": ((1, .68, 1.13), (1.002, .36, .88), (2.001, .38, .49), (3.004, .19, .36),
             (4.009, .10, .22), (5.018, .042, .16), (7.04, .025, .12)),
    "harp": ((1, 1.03, .86), (2, .41, .52), (3.001, .24, .37), (4.006, .13, .19),
             (5.01, .14, .122), (6.015, .10, .068), (8.034, .05, .051)),
    "bass": ((1, .91, .84), (2, .39, .66), (3, .21, .47), (4, .14, .29), (5, .06, .15)),
}


def jingle(t, rng):
    """A quiet pair of rattling sleigh bells, each with several shell modes."""
    note = np.zeros_like(t)
    for delay, level in ((.006, .38), (.048, .80), (.083, .43), (.147, .25)):
        strike = np.maximum(0, t - delay)
        for pitch in (2270, 3320, 4980, 5800, 7140, 8230):
            tone = rng.uniform(.985, 1.015) * pitch
            env = (1 - np.exp(-strike / .002)) * np.exp(-strike / rng.uniform(.026, .072))
            note += level * np.sin(2 * np.pi * tone * strike) * env
    return note


def sample(instrument, midi, duration, rng):
    """Model one note in isolation, including the portion ringing over the next beat."""
    hz = 440 * 2 ** ((midi - 69) / 12)
    release = {"strings": .27, "flute": .073, "bass": .085, "marimba": .09}.get(instrument, .19)
    t = np.arange(round((duration + 5 * release) * RATE)) / RATE
    phase = t * (2 * np.pi * hz)
    note = np.zeros_like(t)
    if instrument == "bells":
        return jingle(t, rng)
    if instrument == "strings":
        # Slow fade in, no hard bow changes, independent intonation per desk.
        attack = .31
        for detune in (-.0034, -.0017, .0004, .003):
            vibrato = .2 * np.sin(t * 2 * np.pi * rng.uniform(4.2, 5.1) + rng.uniform(0, 6))
            pulse = .82 + .18 * np.sin(t * rng.uniform(2.7, 4) + rng.uniform(0, 6))
            voice = phase * (1 + detune) + vibrato
            for k, amp in enumerate((.54, .23, .139, .11, .083, .058, .039, .019), start=1):
                note += amp * pulse * np.sin(k * voice + rng.uniform(0, 6))
    elif instrument == "flute":
        attack = .051
        vibrato = .21 * np.sin(t * 2 * np.pi * rng.uniform(4.6, 5)) * np.minimum(1, t / .36)
        air = signal.sosfilt(signal.butter(2, [800, 3000], "bandpass", fs=RATE, output="sos"),
                             rng.normal(0, .057, len(t)))
        voice = phase + vibrato - .3 * np.exp(-t / .024)
        note = (.62 * np.sin(voice) + .10 * np.sin(voice * 2) + .033 * np.sin(voice * 3) + air)
        note *= .91 + .09 * np.cos(t * 11)
    else:
        attack = {"bass": .016, "keys": .010, "harp": .007}.get(instrument, .005)
        damp = (hz / 340) ** .18
        for mult, amp, ring in MODES[instrument]:
            if hz * mult < RATE * .43:
                note += amp * np.sin(phase * mult) * np.exp(-t * damp / ring)
        # Felt, wood or finger against the sounding surface.
        tap = signal.sosfilt(signal.butter(2, 3200, fs=RATE, output="sos"),
                             rng.normal(0, .115, len(t)))
        note += tap * np.exp(-t / .015)
    note *= np.sin(np.minimum(1, t / attack) * np.pi / 2) ** 2
    note *= np.exp(-np.maximum(0, t - duration) / release)
    note[-96:] *= np.linspace(1, 0, 96)
    return note.astype(np.float32)


def room(stereo, rng):
    """Wrap both the direct sound and the reverb tail through the loop boundary."""
    out = stereo.copy()
    for channel in (0, 1):
        t = np.arange(round(RATE * 2.1)) / RATE
        tail = rng.normal(size=len(t)) * np.exp(-t / .298) * np.minimum(1, t / .087)
        tail[:round(RATE * .018)] = 0
        tail = signal.sosfilt(signal.butter(2, 4450, fs=RATE, output="sos"), tail)
        tail *= .36 / np.linalg.norm(tail)
        for delay, gain in ((.023, .115), (.032, -.093), (.045, .091), (.071, .045)):
            tail[round(RATE * delay * rng.uniform(.91, 1.09))] += gain
        wet = signal.fftconvolve(stereo.mean(axis=1), tail.astype(np.float32))
        out[:, channel] += wet[:len(out)]
        out[:len(wet) - len(out), channel] += wet[len(out):]
    return out


def pattern(metre, voice, section):
    # Broken chords, alternating pairs and a rocking thumb, in eighth notes.
    figures = {
        "3/4": ("1.23.2", "1.3.2.", ".123.2", "1.2.3.", "12.3.2"),
        "6/8": ("1.23.2", "12.32.", "1.2.32", ".231.2", "12.3.2"),
        "4/4": ("1.2.3..2", "1.23..2.", "1..23.2.", "1.2..3.2", ".1.23..2"),
        "4/4 swing": ("1.2..3.2", "1..2.3..", "..231..2", "1.2..23.", ".12.3..2"),
    }
    return figures[metre][(voice + section) % 5]


def score(suite, air, voice):
    # Triple and compound metres get a middle-eight of instrumental dialogue.
    width = 8 if "4/4" in suite.metre else 6
    sections = ["air", "reply", "bridge", "return"] if width == 6 else ["air", "bridge", "return"]
    sections_n = len(sections)
    # Tiny breaths at cadences. The swung pairs always sum to one beat.
    beat = 30 / air.bpm
    pulses = np.tile([1.18, .82] if suite.metre == "4/4 swing" else [1., 1.], width // 2)
    rubato = np.tile([1., .992, .988, 1.02, .991, .989, .995, 1.025], sections_n)
    clock = np.r_[0, np.cumsum(np.kron(rubato, pulses) * beat)]
    stereo = np.zeros((round(clock[-1] * RATE), 2), dtype=np.float32)
    rng = np.random.default_rng(62100 + air.number)
    samples = {}

    def play(position, instrument, pitch, duration, gain, pan):
        # Thirty-millisecond bins share samples within an arrangement.
        key = (instrument, pitch + air.key, round(duration * 30) / 30)
        if key not in samples:
            samples[key] = sample(*key, rng)
        source = samples[key]
        offset = round((clock[position] + rng.uniform(-.013, .013)) * RATE) % len(stereo)
        gain *= rng.uniform(.92, 1.06)
        gains = (gain * np.sqrt(1 - pan), gain * np.sqrt(1 + pan))
        first = min(len(source), len(stereo) - offset)
        for side, amplitude in enumerate(gains):
            stereo[offset:offset+first, side] += source[:first] * amplitude
            if first < len(source):
                stereo[:len(source)-first, side] += source[first:] * amplitude

    partner = {"keys": "celesta", "box": "keys", "marimba": "harp",
               "harp": "box", "celesta": "flute", "flute": "keys"}[air.lead]
    for section_index, section in enumerate(sections):
        bridge = section == "bridge"
        chords = (suite.bridge_harmony if bridge else suite.harmony).split()
        melody = (suite.bridge if bridge else air.theme).split()
        assert len(chords) == len(melody) == 8
        for bar, (chord, notes) in enumerate(zip(chords, melody)):
            assert len(notes) == width, (air.title, notes)
            idx = (8 * section_index + bar) * width
            length = clock[idx+width] - clock[idx]
            rise = (1., .91, 1.02, .89, .97, 1.04, .96, .87)[bar]
            harmony = CHORDS[chord]

            # A plucked bass on the downbeat and the occasional pickup.
            play(idx, "bass", harmony[0], length * .79, .41 * rise, -.04)
            if bar in (2, 4, 6) and section != "reply":
                play(idx+width//2, "bass", harmony[0]+12, length * .32, .21, -.04)
            for part, pan in enumerate((-.39, .33, -.24), start=1):
                level = .102 if section in ("bridge", "return") else .08
                play(idx, "strings", harmony[part], length * .94, level * rise, pan)

            comp = "keys" if (voice + section_index) % 2 else "harp"
            for tick, digit in enumerate(pattern(suite.metre, voice, section_index)):
                if digit == ".":
                    continue
                play(idx+tick, comp, harmony[int(digit)], beat * 2.3, .26 * rise, .29)
                if section == "return" and tick == 2 and bar % 2 == 0:
                    play(idx+tick, "marimba", harmony[2], .48, .11, -.45)

            # A soft, off-centre sleigh bell to close each pair of measures.
            if bar % 2 == 1 or (suite in (SLEIGH, WORKSHOP) and not bridge):
                play(idx+width//2, "bells", 60+bar, .36, .022 if not bridge else .014, .38)

            for tick, char in enumerate(notes):
                if char in ".-":
                    continue
                end = tick + 1
                while end < width and notes[end] == "-":
                    end += 1
                length = clock[idx+end] - clock[idx+tick]
                gain = (.52 if tick == 0 else .44) * rise
                if end == tick + 1:
                    gain *= .83
                if section == "reply" and bar % 2 == 0:
                    # Chord tones fill in the question before the response.
                    if tick == 0:
                        for pulse, which in ((0, 1), (2, 2), (4, 3)):
                            play(idx+pulse, partner, harmony[which]+12, 2*beat, .35*rise, -.16)
                    continue
                solo = partner if bridge or section == "reply" else air.lead
                play(idx+tick, solo, PITCHES[char], length * .88, gain, -.12)
                # Small, intermittent pinpoints of light, never an alarm-like pulse.
                if tick == 0 and (bar+voice) % 2 == 0:
                    play(idx, "box", PITCHES[char]+12, length, .077, .42)
                if section == "return" and bar in (1, 3, 5, 6):
                    play(idx+tick, partner, PITCHES[char], length * .87, gain * .42, .23)
    mixed = room(stereo, rng)
    # Put the MP3 edit just before the first downbeat. Minimise amplitude and
    # slope at the join in both channels without fading the music in and out.
    tail = mixed[-int(.145 * RATE):-int(.025 * RATE)]
    cost = np.sum(tail[1:] ** 2 + 4 * np.diff(tail, axis=0) ** 2, axis=1)
    return np.roll(mixed, int(.145 * RATE) - np.argmin(cost) - 1, axis=0)


def measure(args, stdin=None):
    cmd = ["ffmpeg", "-nostdin", "-hide_banner", "-threads", "1", *args,
           "-af", "ebur128=peak=true", "-f", "null", "-"]
    summary = subprocess.run(cmd, input=stdin, stderr=subprocess.PIPE, check=True).stderr.decode()
    return tuple(float(re.findall(rf"{name}:\s+(-?[\d.]+)", summary)[-1])
                 for name in ("I", "LRA", "Peak"))


def verify(path, air):
    loudness, spread, peak = measure(["-i", path])
    pcm = subprocess.check_output(["ffmpeg", "-nostdin", "-v", "error", "-i", path,
                                   "-f", "f32le", "-"])
    audio = np.frombuffer(pcm, dtype="<f4").reshape(-1, 2)
    seconds = len(audio) / RATE
    # 24 four-beat measures or 32 three-beat measures.
    assert abs(seconds - 96 * 60 / air.bpm) <= 1 / RATE, (path, seconds)
    assert -21 < loudness < -19 and spread <= 7 and peak <= -2, (path, loudness, spread, peak)
    seam = np.abs(audio[0] - audio[-1]).max()
    diff = np.abs(np.diff(audio, axis=0))
    assert seam < np.quantile(diff, .995), (path, seam)
    assert np.isfinite(audio).all()
    print(f"{air.number:02}   {seconds:5.1f}s   {loudness:.1f} LUFS   {spread:.1f} LU   "
          f"{peak:5.1f} dBTP   seam {seam:.5f}   {air.title}", flush=True)


def render(suite, air, voice, path):
    stereo = score(suite, air, voice)
    raw = ["-f", "f32le", "-ar", str(RATE), "-ac", "2", "-i", "-"]
    loudness, _, peak = measure(raw, stereo.tobytes())
    # Account for the encoder's small level change. Enforce the targets again
    # on the MP3 decode so the asset, rather than just the mix, is verified.
    gain = min(-19.6 - loudness, -2.7 - peak)
    with TemporaryDirectory(dir=path.parent) as temp:
        target = Path(temp) / path.name
        cmd = ["ffmpeg", "-nostdin", "-v", "error", *raw, "-af", f"volume={gain}dB",
               "-c:a", "libmp3lame", "-b:a", "96k", "-write_xing", "1", "-id3v2_version", "0",
               target]
        subprocess.run(cmd, input=stereo.tobytes(), check=True)
        verify(target, air)
        target.replace(path)


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("numbers", type=int, nargs="*", help="Lesson numbers (1–30), empty for all")
    parser.add_argument("--check", action="store_true", help="Measure existing files only")
    args = parser.parse_args()
    arrangements = {air.number: (suite, air, voice)
                    for suite in SUITES for voice, air in enumerate(suite.airs)}
    assert set(arrangements) == set(range(1, 31))
    assert len({air.theme for _, air, _ in arrangements.values()}) == 30
    OUTPUT.mkdir(parents=True, exist_ok=True)
    for n in args.numbers or sorted(arrangements):
        if n not in arrangements:
            parser.error("Expected lesson numbers between 1 and 30")
        suite, air, voice = arrangements[n]
        path = OUTPUT / f"{n:02}.mp3"
        if args.check:
            verify(path, air)
        else:
            render(suite, air, voice, path)


if __name__ == "__main__":
    main()
