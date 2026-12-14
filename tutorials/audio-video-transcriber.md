---
title: "How to transcribe a batch of audio or video files to text ($0.005 per minute)"
description: "Turn a list of audio or video file links into transcripts in one run: language detection, optional timestamped segments, a real example with measured time and cost, the free-plan limits and the price per minute."
permalink: /tutorials/audio-video-transcriber/
layout_type: article
product: "audio-video-transcriber"
---

You have a folder of podcast episodes, interviews or lecture videos and you need the text: for show notes, subtitles, search, or to feed another tool. This tutorial turns a list of file links into transcripts in one run, with the Audio & Video Transcriber Actor on Apify.

## What you need

- Direct links to the files (the link downloads the file itself, e.g. it ends in `.mp3` or `.mp4`). Files stored in an Apify key-value store work too.
- An Apify account. On the free plan you can transcribe up to 10 minutes per run and 30 minutes per day; paid plans have no such limit.

All figures marked "real" come from sessions run on the public Actor. The price was read on the public Store page on 14 December 2026.

## Step 1: list your files

Open the Actor and paste your links in **Audio or video file URLs**, one per line. Up to 1,000 files per run.

Example (public domain, LibriVox: W. B. Yeats, "The Lake Isle of Innisfree", 78 s):

```
https://archive.org/download/spc137_1411_librivox/spc137_lakeisleinnisfree_wt_64kb.mp3
```

## Step 2: choose the options

- **Language**: leave *Auto-detect*, or pick the language for short clips and strong accents.
- **Timestamped segments**: turn on if you want subtitles or quotes with times.
- **Vocabulary hint**: names and jargon that appear in the audio, comma-separated.
- **Maximum duration per file**: files longer than this are skipped and not charged.

## Step 3: run and read the results

Click **Start**. Each file becomes one row: `text`, `detectedLanguage`, `durationSecs`, `billedMinutes`, and `segments` if you asked for them. Export as JSON, CSV or Excel from the dataset, or read it by API.

Real result for the example file (session on the public Store page, 14 December 2026): 1 row, status `ok`, language detected `en`, duration 78.9 s, **148 words**, 2 minutes billed (**$0.01**), finished in **14 seconds**. The text starts with:

```
The Lake Isle of Innisfree by William Butler Yeats. Read for LibriVox.org by Winston Tharp. I will arise and go now, and go to Innisfree, And a small cabin bill...
```

The Actor page has a ready-made task, `transcribe-short-audio-file`, which runs this exact example in one click.

## Step 4: automate it

Call the Actor from your code or workflow tool with the Apify API. For a few short files, the `run-sync-get-dataset-items` endpoint returns the transcripts in the HTTP response. For long batches, start a run and read the dataset when it finishes, or attach a webhook.

## What it costs

$0.005 per started minute of audio, per file: a 1-hour episode costs $0.30. Failed files are free, and the maximum cost per run you set when starting is respected.

## Good to know

- Not supported: YouTube and other video platform or social network pages. Use files you have the right to transcribe.
- Your files are not used for training. Processing happens in the United States.
- 50+ languages. Files are cut in chunks of about 10 minutes in silences and joined back with continuous timestamps.
- No speaker identification and no translation. A transcript can contain errors: review it before relying on it.

**Actor page:** [Audio & Video Transcriber on the Apify Store](https://apify.com/brainsower/audio-video-transcriber?fpr=2vk49s)

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).
