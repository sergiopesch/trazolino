# Trazolino Christmas speech audit

A local recognizer transcribed 1,126 of 1,126 unique Spanish recordings (106 minutes) and a second recognizer tested 18 of 18 tree and snowman openings across the nine voice options. This report uses the installed Christmas catalogue.

The audit recomputed SHA-256 on all 5,066 distinct speech files. It excluded earlier takes and matched each result to the current script, speaker and audio bytes. The recordings total about seven hours and 18 minutes. Their measured integrated loudness ranges from −21.39 to −20.82 LUFS.

[Listen to the snowman in nine voices](media/christmas-voices.mp3) · [Read the transcript](media/christmas-voices.txt) · [See voice credits](../public/christmas/voices/NOTICE.md)

## Spanish recordings

| Voice | Unique audio | Script entries | Drawing steps | Openings | Colour and closing | Secondary checks | Mean character difference |
|---|---:|---:|---:|---:|---:|---:|---:|
| es-419 | 563 | 592 | 356 | 30 | 60 | 26 | 1.68% |
| es-ES | 563 | 592 | 356 | 30 | 60 | 15 | 1.43% |

Each Spanish option has 356 individual drawing steps, 30 introductions, 30 colouring stages, 30 closing invitations, 145 help prompts and one greeting. Identical lines from one speaker can share one MP3.

The first pass used the Spanish NeMo FastConformer CTC model from [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx/releases/tag/asr-models). A separate multilingual NeMo Parakeet TDT v3 model transcribed selected passages and the opening samples. Both ran offline on MP3 audio decoded to 16 kHz mono. The transcribers received no lesson text. The comparison removed case, punctuation, accent marks and spaces and expanded isolated digits. It averaged the character edit distance divided by the reference length for each clip.

Transcription differences can reflect recognition mistakes, homophones, spelling, or unclear speech. These figures measure the agreement of two text strings. They cannot establish regional authenticity, pleasantness, educational value or how well a child will understand the speaker.

## Nine voice options

| Voice | Unique audio | Median words/minute | 95th percentile | Tree opening difference | Snowman opening difference |
|---|---:|---:|---:|---:|---:|
| en-GB | 563 | 175 | 193 | 0.00% | 1.00% |
| en-IE | 563 | 176 | 192 | 0.00% | 1.00% |
| en-GB-x-scotland | 563 | 161 | 186 | 3.49% | 0.00% |
| es-419 | 563 | 145 | 178 | 1.18% | 1.01% |
| es-ES | 563 | 169 | 189 | 0.00% | 3.03% |
| fr-FR | 562 | 174 | 192 | 4.21% | 1.80% |
| de-DE | 563 | 175 | 191 | 2.20% | 3.70% |
| it-IT | 563 | 175 | 192 | 4.71% | 2.00% |
| nl-NL | 563 | 152 | 181 | 0.00% | 3.77% |

Words per minute use the published script and full file duration, including pauses. Word lengths and sentence rhythms vary by language.

## Review notes

The Latin American Spanish voice uses a Mexican model. It does not reproduce the earlier Venezuelan speaker. Irish and Scottish recordings use regionally identified speakers with a British English phoneme dictionary. These synthetic voices need native-speaker listening to establish how natural they sound.

The first Spanish tests identified a possible B/V confusion in the Latin American voice. Spelling out *uve* improved recognition of the shape. Replacing a letter at the end of the elf’s first drawing direction with an explicit down-and-back-up motion removed a second source of ambiguity. Both systems recognized the revised red hat opening. Some occurrences of *gorrito* were still transcribed as *corrito*. Other checks worth a listener’s attention include the words *baya* and *probad* in the Spain Spanish holly and penguin lessons and the train’s *chucu, chucu*. A native listener should check these in context.

The script and audio identity checks complement the visual and playback tests. They cannot establish that every device starts, pauses or displays the teaching board correctly.
