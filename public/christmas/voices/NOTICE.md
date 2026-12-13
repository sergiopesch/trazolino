# Trazolino Christmas audio credits

## What families hear

Trazolino prepared fresh speech for every Christmas greeting, lesson step and
Help prompt. The teaching script supplies both the caption and the words
sent to the local speech engine. Identical lines for the same voice can share
one MP3. Each English option has its own performance of the shared script.

The team used existing Piper voice models to speak the new scripts. No
recordings from the earlier catalogue were sampled, spliced or used for voice
cloning. The [original recording credits](/narration/NOTICE.md) apply to that
separate catalogue. The Christmas production used no ElevenLabs services.

The Latin American Spanish option (`es-419`) uses a **Mexican Spanish voice**
with Latin American Spanish pronunciation settings. The former speaker had
a Venezuelan accent. This release changes that accent. The Irish and Scottish
options use an Irish speaker and an Edinburgh speaker respectively. Both
models use the British English pronunciation setting `en-gb-x-rp`, so words may
sound different from local usage. Independent native-speaker listening
and family review are pending.

## Voices and sources

The table identifies the model and speaker index used for each option.
The credits and terms refer to the training data described in each model
card or its linked dataset record.

| Option | Piper model | Speaker | Source and dataset terms |
| --- | --- | --- | --- |
| British English · `en-GB` | `en_GB-cori-medium` | 0 | [Cori, Bryce Beattie](https://brycebeattie.com/files/tts/), trained on [LibriVox](https://librivox.org/) recordings identified as public domain in the model card. |
| Irish English · `en-IE` | `en_GB-jenny_dioco-medium` | 0 | **[Jenny (Dioco)](https://github.com/dioco-group/jenny-tts-dataset)**. Dioco’s terms require attribution for interactive generation and welcome it for distribution of prepared clips. |
| Scottish English · `en-GB-x-scotland` | `en_GB-vctk-medium` | 80, p262 | [CSTR VCTK Corpus, version 0.92](https://doi.org/10.7488/ds/2645), Junichi Yamagishi, Christophe Veaux and Kirsten MacDonald, University of Edinburgh. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). |
| Latin American Spanish · `es-419` | `es_MX-claude-high` | 0 | [Claude, Mexican Spanish](https://huggingface.co/rhasspy/piper-voices/blob/main/es/es_MX/claude/high/MODEL_CARD). The card lists [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0) and points to [HirCoir’s Spanish Piper project](https://huggingface.co/spaces/HirCoir/Piper-TTS-Spanish). |
| Spain Spanish · `es-ES` | `es_ES-sharvard-medium` | 1, F | [Sharvard corpus](https://datashare.ed.ac.uk/handle/10283/574), Vincent Aubanel, María Luisa García Lecumberri and Martin Cooke. [Research paper](https://doi.org/10.3109/14992027.2014.907507). [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). |
| French · `fr-FR` | `fr_FR-siwis-medium` | 0 | [SIWIS French Speech Synthesis Database](https://doi.org/10.7488/ds/1705), Junichi Yamagishi, Pierre-Edouard Honnet, Philip Garner and Alexandros Lazaridis, University of Edinburgh. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). |
| German · `de-DE` | `de_DE-thorsten-medium` | 0 | [Thorsten Voice, Thorsten Müller](https://github.com/thorstenMueller/Thorsten-Voice). [CC0](https://creativecommons.org/publicdomain/zero/1.0/). |
| Italian · `it-IT` | `it_IT-paola-medium` | 0 | [Voice Dataset Italian, paolapersico1](https://huggingface.co/datasets/paolapersico1/Voice-Dataset-Italian). The dataset record lists [CC0](https://creativecommons.org/publicdomain/zero/1.0/). |
| Dutch · `nl-NL` | `nl_NL-pim-medium` | 0 | [Pim, Open Home Foundation Voice Datasets](https://github.com/OHF-Voice/voice-datasets). [CC0](https://creativecommons.org/publicdomain/zero/1.0/). |

The Claude card links to a demonstration site. We could not independently
verify the original recording permissions there. Check the upstream terms
before redistributing third-party assets or using them commercially. This
notice grants no additional rights. The credits imply no endorsement by
any contributor, speaker or institution.

## Production and privacy

The offline renderer used [Piper](https://github.com/OHF-Voice/piper1-gpl)
(`piper-tts` 1.4.2, [GPL-3.0-or-later](https://www.gnu.org/licenses/gpl-3.0.html))
and ONNX Runtime with [Piper voices](https://huggingface.co/rhasspy/piper-voices)
packaged by [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models).
The release archives are named `vits-piper-<model>.tar.bz2` and include
a `MODEL_CARD` and speaker configuration. The engine, voice models and
training datasets stay outside the web application.

Trazolino adjusted speaking pace and sentence pauses, softened clip edges,
normalised loudness and encoded the results as 22,050 Hz mono MP3s. See
`src/christmas/speakers.js`, `scripts/render-christmas-speech.py` and
`scripts/christmas-voices.mjs` in the source repository. The website plays
prepared files on demand. It does not record families or send lesson text
to a speech provider.

## Christmas music

Each of the 30 drawings has its own original instrumental loop. Trazolino
composed and synthesised the scores offline from notes, oscillators and
filtered noise, without external samples or music generation services.
See `docs/christmas-music.md` and `scripts/christmas-music.py` in the
source repository.
