---
title: "BrainSower Actors on Apify: prices and inputs"
description: "The nine BrainSower monitoring Actors on the Apify Store, with their pay-per-event prices, main inputs, tutorials and example API clients in Python and Node.js."
permalink: /actors/
---

# Actors

{% include cards.html %}

All prices are pay per event on your Apify account; see [how pricing works](/about/).

Also available as an API on RapidAPI: [Hacker News New Stories Alerts API](https://rapidapi.com/MrVrops/api/hacker-news-new-stories-alerts-api) (the same "new stories only" idea as [Hacker News Watch](/actors/hacker-news-watch/), as a plain REST endpoint).

## Example code

Two minimal, dependency-free clients that start any of these Actors through the Apify API and print the results. The API token is read from the `APIFY_TOKEN` environment variable, never written in the code.

- Python: [apify-actor-client-python](https://github.com/brainsower/apify-actor-client-python)
- Node.js: [apify-actor-client-node](https://github.com/brainsower/apify-actor-client-node)

```bash
export APIFY_TOKEN=...   # from Apify Console > Settings > API & Integrations
python run_actor.py brainsower~hacker-news-watch '{"lists":["show"],"minPoints":100}'
```
