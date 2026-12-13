---
title: "Transform a whole dataset in one call: JSONPath, CSV to JSON, Base64, hash, URL-encode"
description: "Chain JSONPath extraction, CSV to JSON, Base64, hashing and URL-encoding over thousands of items in a single run, with a real result, the limits and a factual price comparison with the public Actors of the Apify Store."
permalink: /tutorials/json-toolkit/
product: "json-toolkit"
published: false
---

# How to transform a whole dataset in one call: JSONPath, CSV to JSON, Base64, hash, URL-encode

You have a dataset, a CSV export or a big JSON file, and the same clean-up has to be applied to every row: pull a price out of a nested list, turn text into numbers, drop the expensive rows, hash an e-mail into a stable ID, Base64-encode a field, percent-encode a query. Writing a script for each file is slow; calling one single-purpose tool per step and per row is slower. This guide uses **JSON Toolkit**, an Apify Actor that takes your data and an **ordered list of operations** and applies the whole chain to every item in one run.

No code is executed: each operation is a small JSON object, so the same input can be sent from the console, a script or a workflow.

All figures marked "measured" below come from running the Actor's own transformation code on the sample data of this page. The Apify prices were read on the public Store pages on 13 December 2026.

## What you need

- An Apify account (the run is billed to it, see [what it costs](#what-it-costs)).
- Your data in one of four forms: a JSON array, pasted text (JSON, NDJSON or CSV with a header row), the URL of a file (up to 20 MB) or one or more Apify datasets.

## Step 1: give it the data

Pick one source (they are read in this order if you give several):

| Field | What it is |
|---|---|
| `items` | A JSON array. Objects are used as they are, any other value becomes `{"value": ...}` |
| `text` | Pasted JSON, NDJSON or CSV, up to 10 MB. The format is detected; the CSV separator (`,` `;` tab `|`) too |
| `url` | Public URL of one JSON, NDJSON or CSV file (20 MB, one request) |
| `datasetIds` | Apify datasets, read page by page (up to 20) |

If the list of items sits inside a JSON document (`{"data": {"results": [...]}}`), set `itemsPath` to `$.data.results`.

## Step 2: list the operations

`operations` is an ordered list. Each item goes through every step; field names use dots for nested values (`address.city`, `tags.0`).

| Need | Operation |
|---|---|
| jq / JSONPath-style extraction | `{"op":"jsonpath","path":"$.offers[*].price","to":"prices","all":true}` |
| Keep, drop, rename, copy fields | `pick`, `omit`, `rename`, `copy`, `set` |
| Nested to flat and back | `flatten`, `unflatten` |
| Text to number, integer, boolean, ISO date | `{"op":"cast","fields":["price"],"type":"number"}` (`"12,5"` and `"1,234.5"` are understood) |
| Base64 (standard or URL-safe) | `base64Encode`, `base64Decode` |
| Hash | `{"op":"hash","fields":["email"],"algorithm":"sha256","to":"emailHash"}` (md5, sha1, sha256, sha512) |
| Percent-encoding | `urlEncode`, `urlDecode` |
| Text and lists | `trim`, `lowercase`, `uppercase`, `split`, `join`, `jsonParse`, `jsonStringify` |
| Keep or drop rows | `filter` (equals, contains, gt, lt, regex, in, exists and more), `limit`, `skip` |

CSV to JSON needs no operation at all: send the CSV as `text` or `url` with an empty list and you get one JSON object per row.

## Step 3: a real example, CSV to clean JSON

Input (`text`), five rows, with a price written two ways, an empty tag list and a bad price:

```csv
sku,name,price,tags,email
A-100,Desk lamp,"24,90","office, lighting",Ann@Example.com
A-101,Office chair,129,"office,furniture",bob@example.com
A-102,Monitor stand,39.50,,cy@example.com
A-103,Server rack,abc,it,dee@example.com
A-104,Cable,150,it,ed@example.com
```

Operations: read prices as numbers, keep the ones under 100, split the tags, lowercase the e-mail then hash it, Base64 and URL-encode the name, keep six fields.

```json
{
  "operations": [
    { "op": "cast", "fields": ["price"], "type": "number" },
    { "op": "filter", "field": "price", "operator": "lt", "value": 100 },
    { "op": "split", "fields": ["tags"], "separator": "," },
    { "op": "lowercase", "fields": ["email"] },
    { "op": "hash", "fields": ["email"], "algorithm": "sha256", "to": "emailSha256" },
    { "op": "base64Encode", "fields": ["name"], "to": "nameB64" },
    { "op": "urlEncode", "fields": ["name"], "to": "nameUrl" },
    { "op": "pick", "fields": ["sku", "name", "price", "tags", "emailSha256", "nameB64", "nameUrl"] }
  ]
}
```

Result (measured), one dataset row per kept item:

```json
{ "sku": "A-100", "name": "Desk lamp", "price": 24.9, "tags": ["office", "lighting"], "emailSha256": "71d4f55f…6476", "nameB64": "RGVzayBsYW1w", "nameUrl": "Desk%20lamp" }
{ "sku": "A-102", "name": "Monitor stand", "price": 39.5, "tags": [], "emailSha256": "c42f5d00…6029", "nameB64": "TW9uaXRvciBzdGFuZA==", "nameUrl": "Monitor%20stand" }
```

What happened to the other three rows: A-101 (129) and A-104 (150) were removed by the filter, and A-103, whose price `abc` is not a number, becomes an **error row** (`field "price": "abc" is not a number`, with the operation, the index and the original item) so nothing is lost silently. Filtered-out items and error rows are **not charged**, and the rest of the batch continues.

A configuration mistake (unknown operation, missing parameter) stops the run **before any item is processed**, with a message naming the faulty operation.

## Step 4: run it on a whole dataset

Replace the data by the dataset of a previous run (for example the output of another Actor) and keep the same operations:

```json
{
  "datasetIds": ["YOUR_DATASET_ID"],
  "operations": [
    { "op": "jsonpath", "path": "$.offers[0].price", "to": "price" },
    { "op": "cast", "fields": ["price"], "type": "number" },
    { "op": "hash", "fields": ["sku", "shop"], "algorithm": "sha1", "to": "id" }
  ],
  "outputFormat": "csv"
}
```

`outputFormat` also saves the result as one file (`json`, `ndjson` or `csv`, key `OUTPUT` of the run's key-value store); nested fields become `a.b` columns in CSV. A `SUMMARY` record gives items read, written, filtered out and errors.

## Call it from code

One synchronous call starts the Actor, waits and returns the dataset items. Put your Apify API token in `APIFY_TOKEN`.

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~json-toolkit/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" -H "Content-Type: application/json" \
  -d '{"items":["aGVsbG8=","d29ybGQ="],"operations":[{"op":"base64Decode","fields":["value"]}]}'
```

returns `[{"value":"hello"},{"value":"world"}]`. A synchronous call stops waiting after 300 seconds: for a very large dataset, start the run with `/runs` and read the dataset when it ends.

## What it costs

Pay per event: **$0.0005 per item written to the dataset**, whatever the number of operations in the chain, **no start fee**. Failed items and filtered-out items are free.

| Run | Items written | Price |
|---|---|---|
| 5 rows of the example above (2 kept) | 2 | $0.001 |
| A 1,000-row CSV, all kept | 1,000 | $0.50 |
| A 20,000-item dataset, 12,000 kept by a filter | 12,000 | $6.00 |

Use `maxItems` and Apify's **Maximum cost per run** to cap a run. Prices checked on 13 Dec 2026 (the Actor page is the reference).

## How it compares, from public prices

Public Actors of the Apify Store that do one of these jobs, prices read on 13 December 2026 (free-plan tier, paid Apify plans may get discounts):

| Actor | What it does | Price |
|---|---|---|
| JSON Toolkit (this one) | JSONPath, CSV to JSON, Base64, hash, URL-encode, filters, in one chain | $0.0005 per item written, no start fee |
| rl1987/jq-helper | One jq query | Free; its latest build dates from 26 Oct 2026 |
| gazidev/base64-file-converter | Base64 only | $0.0002 per text, $0.0008 per file, plus $0.00005 per start |
| eliai/base64-encoder-decoder | Base64 only | $0.0015 per text, $0.003 per file |
| automa-flow/python-code-runner | Runs your own Python code | $0.004 per run plus $0.0003 per start, plus options |

Read it honestly: for **one single operation on a text**, the cheapest Base64-only Actor costs less per item than this one. The difference is the chain. Each of the Actors above does one job per call, so a flow that decodes, extracts, converts, hashes and filters means several runs per item, each with its own start and price, and the data goes back and forth between runs. Here it is one run over the whole dataset, at one price per item. Always check the current price on each Actor page.

## Good to know

- **No code is executed.** Operations are declarative; JSONPath filter expressions (`[?(...)]`) are disabled, extract with `jsonpath` then use `filter`. Regular expressions are limited to 200 characters, nested quantifiers and back-references are refused.
- **Limits:** 50 operations per run, 1,000,000 input items per run, `text` up to 10 MB, `url` up to 20 MB, one file of up to 200,000 rows for `outputFormat`.
- `base64Decode` returns text (UTF-8) only: binary content is reported as an item error.
- CSV cells are read as text: use `cast` for numbers, booleans and dates.
- No merging or deduplication across sources.
- Hashes are not encryption: never rely on an unsalted hash to protect personal data.

**Actor page:** [JSON Toolkit on the Apify Store](https://apify.com/brainsower/json-toolkit?fpr=2vk49s)

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).
