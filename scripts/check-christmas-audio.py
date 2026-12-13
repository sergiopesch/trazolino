"""Decode all Christmas media locally. Optionally make a snowman listening sample."""
import argparse
import hashlib
import json
from pathlib import Path
import numpy as np
import soundfile as sf

root = Path(__file__).resolve().parent.parent
voices = root / "public/christmas/voices"
sources = root / "src/christmas"
languages = ["es-419", "es-ES", "en-GB", "en-IE", "en-GB-x-scotland",
             "fr-FR", "de-DE", "it-IT", "nl-NL"]
rate = 22050

def check(path, duration=None):
    samples, frequency = sf.read(path, dtype="float32")
    if not np.isfinite(samples).all() or not np.any(samples):
        raise ValueError(f"Empty or corrupt audio in {path}")
    if duration is not None:
        if samples.ndim != 1 or frequency != rate or np.max(np.abs(samples)) >= .97:
            raise ValueError(f"Unexpected format or overload in {path}")
        if round(1000 * len(samples) / frequency) != duration:
            raise ValueError(f"Length mismatch in {path}")
        if hashlib.sha256(path.read_bytes()).hexdigest() != path.stem:
            raise ValueError(f"Invalid audio hash for {path}")
    return samples, frequency

def opener_sample(catalogue):
    # Use the real lesson plan to get the transcript, without inferring words
    # from filenames, array positions or speech recognition.
    import subprocess
    code = """
        import beginner from "./src/christmas/beginner.js";
        import { scriptFor } from "./src/christmas/sequence.js";
        import { speakers } from "./src/christmas/speakers.js";
        const lesson = beginner.find(item => item.id === "snowman");
        console.log(JSON.stringify(Object.fromEntries(Object.keys(speakers)
          .map(locale => [locale, scriptFor(lesson, locale)[0].caption]))));
    """
    words = json.loads(subprocess.check_output(["node", "--input-type=module", "-e", code], cwd=root))
    audio = []
    pos = 0
    lines = ["Trazolino · The snowman waves", "",
             "The lesson opening in all nine voices, with one second between recordings.",
             "The Latin American Spanish speaker uses a Mexican accent.", ""]
    for locale in languages:
        sha, duration = catalogue[locale]["clips"]["snowman/start"]
        samples, _ = check(voices / locale / (sha + ".mp3"), duration)
        minutes, seconds = divmod(pos // rate, 60)
        lines += [f"{minutes}:{seconds:02d}  {locale}", words[locale], ""]
        audio.extend([samples, np.zeros(rate, dtype="float32")])
        pos += len(samples) + rate
    out = root / "docs/media/christmas-voices"
    out.with_suffix(".txt").write_text("\n".join(lines), encoding="utf8")
    sf.write(out.with_suffix(".mp3"), np.concatenate(audio[:-1]), rate,
             format="MP3", bitrate_mode="CONSTANT", compression_level=.25)

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--sample", action="store_true")
    args = parser.parse_args()
    catalogue = json.loads((sources / "voices.json").read_text())
    if set(catalogue) != set(languages):
        raise ValueError("Missing language or voice")
    print("libsndfile", sf.__libsndfile_version__)
    total = 0
    for locale, bank in catalogue.items():
        files = dict(bank["clips"].values())
        total += len(files)
        seconds = 0
        for sha, duration in files.items():
            wave, freq = check(voices / locale / (sha + ".mp3"), duration)
            seconds += len(wave) / freq
        print(locale, len(files), "files,", round(seconds), "seconds", flush=True)
    for index in range(1, 31):
        check(root / f"public/christmas/music/{index:02d}.mp3")
    print(f"Decoded {total} speech files and 30 music loops.")
    if args.sample:
        opener_sample(catalogue)
