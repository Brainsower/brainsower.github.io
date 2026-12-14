---
title: "Audio & Video Transcriber: speech to text for files in bulk, $0.005 per minute"
description: "Transcribe audio and video files in bulk from direct links: full text, detected language and optional timestamped segments, one dataset row per file. $0.005 per minute, failed files free."
permalink: /actors/audio-video-transcriber/
---

# Audio & Video Transcriber

Give it direct links to audio or video files (MP3, WAV, M4A, MP4, MOV, OGG and more) and get one dataset row per file: the transcript, the detected language, the duration and, if you want, timestamped segments for subtitles or quotes. 50+ languages. Your files are not used for training; processing happens in the United States.

- **Apify Store page:** [apify.com/brainsower/audio-video-transcriber](https://apify.com/brainsower/audio-video-transcriber?fpr=2vk49s)
- **API id:** `brainsower~audio-video-transcriber`
- **Tutorial:** [step-by-step guide](/tutorials/audio-video-transcriber/)

## Pricing (pay per event)

| Price | Charged | Event |
|---|---|---|
| $0.005 | per started minute of audio transcribed, per file ($0.30 per hour) | `audio-minute` |

No start fee. Failed files are free. Set **Maximum cost per run** in Apify: a file is started only if its full price fits in the remaining budget. The Actor page is the reference if prices change.

## Main inputs

`mediaUrls`, `language`, `includeSegments`, `vocabularyHint`, `maxFiles`, `maxDurationMinutes`, `maxFileSizeMb`

## Good to know

Free Apify plan: up to 10 minutes per run and 30 minutes per day; paid plans have no such limit. At most 10 hours of audio per run. Not supported: YouTube and other platform pages, live streams, speaker identification, translation. A transcript can contain errors: review it before relying on it. Only transcribe content you have the right to use.
