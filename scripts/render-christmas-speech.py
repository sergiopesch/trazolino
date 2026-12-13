"""Local-only Piper rendering for an exported Trazolino speech plan.

Provide the seven written scripts in a nine-voice plan, and separately
download the model directories described in docs/christmas.md. Never
contacts a service. Only audio, transcript and duration indexes ship.
"""
import argparse
from concurrent.futures import ProcessPoolExecutor
from hashlib import sha256
import json
import os
from pathlib import Path
import time

for name in ("OPENBLAS_NUM_THREADS", "MKL_NUM_THREADS", "OMP_NUM_THREADS"):
    os.environ[name] = "1"
import numpy as np
import onnxruntime as ort
import pyloudnorm as pyln
import soundfile as sf
from piper.voice import PiperVoice
from piper.config import PiperConfig, SynthesisConfig
from scipy import signal

def model_for(root, spec):
    stem = spec["model"]
    model = root / ("vits-piper-" + stem) / (stem + ".onnx")
    data = json.loads(Path(str(model) + ".json").read_text())
    if data["audio"]["sample_rate"] != 22050:
        raise ValueError(stem + " must use 22050 Hz")
    if stem == "en_GB-vctk-medium":
        assert data["speaker_id_map"]["p262"] == spec["speaker"]
    options = ort.SessionOptions()
    options.intra_op_num_threads = options.inter_op_num_threads = 1
    session = ort.InferenceSession(str(model), sess_options=options, providers=["CPUExecutionProvider"])
    return PiperVoice(session=session, config=PiperConfig.from_dict(data))

RATE = 22050

def silence(seconds):
    return np.zeros(round(seconds * RATE), dtype=np.float32)

def sentence(samples):
    # Leave soft consonants intact. Only shorten room tone outside the words.
    x = signal.sosfilt(signal.butter(2, 58, fs=RATE, btype="highpass", output="sos"), samples)
    audible = np.flatnonzero(np.abs(x) > .002)
    if not len(audible):
        raise ValueError("Empty sentence")
    x = x[max(0, audible[0] - 1544):audible[-1] + 1985]
    fade = np.sin(np.linspace(0, np.pi/2, 154)) ** 2
    x[:len(fade)] *= fade
    x[-len(fade):] *= fade[::-1]
    return x

def pace_factor(text, duration):
    # Flag unusually quick takes for one slower performance in the same model.
    # Count words only as a screening heuristic. Languages differ in rhythm.
    words = sum(any(c.isalpha() for c in word) for word in text.split())
    speed = 60000 * words / duration
    return min(1.24, speed / 169) if speed > 193 else 1

def render(job):
    locale, spec, root, cache = job
    dest = cache / locale
    dest.mkdir(exist_ok=True, parents=True)
    meter = pyln.Meter(RATE)
    voice = None
    start = time.monotonic()
    made = 0
    for text in spec["texts"]:
        params = {k: spec[k] for k in ("model", "speaker", "pace")}
        request = [params["model"], params["speaker"], round(params["pace"] * 100), text]
        key = sha256(json.dumps(request, ensure_ascii=False, separators=(",", ":")).encode()).hexdigest()
        metadata = dest / (key + ".json")
        audio = dest / (key + ".mp3")
        factor = 1
        if metadata.is_file() and audio.is_file():
            prior = json.loads(metadata.read_text())
            if "renderScale" in prior:
                continue
            factor = pace_factor(text, prior["durationMs"])
            if factor == 1:
                continue
        if voice is None:
            voice = model_for(root, spec)
        while True:
            scale = round(params["pace"] * factor, 3)
            config = SynthesisConfig(speaker_id=params["speaker"], length_scale=scale,
                                     noise_scale=.48, noise_w_scale=.48, normalize_audio=False)
            spoken = text.replace("’", "'").replace("…", ".").replace("\u202f", " ")
            chunks = list(voice.synthesize(spoken, syn_config=config))
            if not chunks:
                raise ValueError(text)
            parts = [silence(.08)]
            for index, chunk in enumerate(chunks):
                if index:
                    parts.append(silence(.31))
                parts.append(sentence(chunk.audio_float_array))
            x = np.concatenate(parts + [silence(.16)])
            if factor > 1:
                break
            factor = pace_factor(text, 1000 * len(x) / RATE)
            if factor == 1:
                break
        # Fixed programme loudness. Round only occasional peaks above the knee.
        x *= 10 ** ((-20.5 - meter.integrated_loudness(x)) / 20)
        x = np.sign(x) * (np.minimum(np.abs(x), .58) + .17 * np.tanh(np.maximum(0, np.abs(x) - .58) / .17))
        temp = dest / (key + ".partial")
        sf.write(temp, x, RATE, format="MP3", bitrate_mode="CONSTANT", compression_level=.25)
        y, rate = sf.read(temp)
        if rate != RATE or np.max(np.abs(y)) >= .97 or len(y) < RATE * .5:
            raise ValueError("Bad encoded speech: " + text)
        temp.replace(audio)
        take = dict(**params, text=text, renderScale=scale, durationMs=round(1000 * len(y) / rate),
                    sha256=sha256(audio.read_bytes()).hexdigest(), sentences=len(chunks),
                    peak=round(float(np.max(np.abs(y))), 4), lufs=round(meter.integrated_loudness(y), 2))
        metadata.write_text(json.dumps(take, ensure_ascii=False) + "\n")
        made += 1
        if made % 40 == 0:
            print(locale, made, round(time.monotonic() - start, 1), "s", flush=True)
    print(locale, "completed", made, "new files", round(time.monotonic() - start, 1), "s", flush=True)

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("plan", type=Path)
    parser.add_argument("models", type=Path)
    parser.add_argument("cache", type=Path)
    parser.add_argument("--jobs", type=int, default=3)
    parser.add_argument("--locales", nargs="*")
    args = parser.parse_args()
    requests = json.loads(args.plan.read_text())
    with ProcessPoolExecutor(max_workers=args.jobs) as pool:
        jobs = [(locale, requests[locale], args.models, args.cache) for locale in args.locales or requests]
        list(pool.map(render, jobs))
