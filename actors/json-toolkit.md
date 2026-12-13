---
title: "JSON Toolkit: JSONPath, CSV to JSON, Base64, hash and URL-encode in one call"
description: "Chain declarative operations (pick, rename, JSONPath, flatten, cast, Base64, hash, URL-encode, split, filter) over a whole dataset, a CSV or a JSON file in one run. No code executed, failed items free."
permalink: /actors/json-toolkit/
published: false
---

# JSON Toolkit

Give it items (inline JSON, pasted JSON, NDJSON or CSV, a file URL or Apify datasets) and an ordered list of operations. Every item goes through the whole chain in **one call**: pick and rename fields, extract with JSONPath, flatten, cast types, Base64, hash (md5, sha1, sha256, sha512), URL-encode, split and join, filter, limit. The result lands in a dataset and, if you want, in a JSON, NDJSON or CSV file. No code is executed: operations are plain JSON objects.

- **Apify Store page:** [apify.com/brainsower/json-toolkit](https://apify.com/brainsower/json-toolkit?fpr=2vk49s)
- **API id:** `brainsower~json-toolkit`
- **Tutorial:** [step-by-step guide](/tutorials/json-toolkit/)

## Pricing (pay per event)

| Price | Charged | Event |
|---|---|---|
| $0.0005 | per item written to the dataset (the whole chain of operations included) | `item-transformed` |

No start fee. Items that fail an operation and items removed by a filter are free. Set **Maximum cost per run** in Apify to cap spending. The Actor page is the reference if prices change.

## Main inputs

`items`, `text`, `url`, `datasetIds`, `inputFormat`, `itemsPath`, `csvDelimiter`, `operations`, `outputFormat`, `includeErrors`, `maxItems`

## Good to know

No code execution, no proxy, one request at most (the `url` file). JSONPath filter expressions are disabled: extract with `jsonpath`, then use `filter`. `base64Decode` returns text only.
