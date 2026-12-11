---
title: "Merge and deduplicate Apify datasets: filter, rename fields, export CSV"
description: "Combine several Apify datasets into one, remove duplicates on one or more fields (keep the first or last), filter rows without code, rename fields and export to CSV or JSON."
permalink: /tutorials/merge-dedup-datasets/
layout_type: article
product: "merge-dedup-datasets"
---

# How to merge and deduplicate Apify datasets

You ran the same scraper several times and now you have five datasets with overlapping rows. You want **one clean dataset**: no duplicates, only the rows you care about, the fields you need, ready to download as CSV or JSON.

This tutorial does that with **[Merge, Deduplicate & Transform Datasets](https://apify.com/brainsower/merge-dedup-datasets?fpr=2vk49s)**, an Apify Actor that reads your datasets page by page and writes one new dataset. Nothing is written back to your source datasets.

## What you need

- An Apify account (the run is billed to it, see [cost](#what-it-costs)).
- Two or more datasets in that account, for example the results of several runs of the same Actor.

## Step 1: pick your datasets

Open the Actor and click **Try for free**. The input is prefilled with six sample rows (two are duplicates), so you can run it once and see the result before using your own data.

In **Datasets to merge**, use the **dataset picker** and select your datasets. They are read in the order you pick them.

**Why use the picker instead of pasting IDs?** The Actor runs with *limited permissions*: it cannot read everything in your account, only what you explicitly give it. Selecting a dataset in the picker grants read access to that dataset, for this run only. If you type an ID of a private dataset instead, Apify refuses the read and the run stops with a clear message. (Datasets that are readable by anyone with the ID can go in `datasetUrls`, as an ID, `username~dataset-name` or a dataset URL.)

## Step 2: choose how to deduplicate

Enter the field(s) that identify a row in **Deduplicate by fields**. Rows with the same values in **all** these fields are duplicates. Use dots for nested fields (`address.city`).

```json
{
  "dedupFields": ["url"],
  "keep": "last",
  "trimWhitespace": true,
  "caseInsensitive": true
}
```

- **One field or several**: `["url"]`, or `["sku", "country"]` to treat a product as a duplicate only if both match.
- **Keep first or last**: `first` keeps the earliest occurrence. `last` keeps the most recent one, which is what you want when later runs have fresher data. The row stays at its reading position; only the last occurrence per key is written. (`last` reads the datasets twice, see [cost](#what-it-costs).)
- **Whitespace and case**: with the two options above, `" A-100 "`, `"a-100"` and `"A-100"` count as the same value. The output keeps the original text.
- **Rows without a key**: if all the deduplication fields are empty, the row is kept and never counted as a duplicate of another empty one. The summary reports how many.
- **Just audit**: set `output` to `duplicates` to get only the rows that would be removed.

Leave `dedupFields` empty to only merge.

## Step 3: filter rows, no code

Filters are conditions on a field. Rows must match all of them (`AND`) or any of them (`OR`, via `filterMode`). They are applied **before** deduplication.

```json
{
  "filters": [
    { "field": "price", "operator": "lessThan", "value": 100 },
    { "field": "title", "operator": "isNotEmpty" }
  ]
}
```

Operators: `equals`, `notEquals`, `contains` (text, or a value inside a list), `notContains`, `startsWith`, `endsWith`, `isEmpty`, `isNotEmpty`, `greaterThan`, `greaterOrEqual`, `lessThan`, `lessOrEqual` (numbers, also when stored as text, and ISO dates) and `matchesRegex`. Text comparisons ignore case unless you add `"caseSensitive": true`.

## Step 4: keep, drop and rename fields

```json
{
  "fields": ["url", "title", "price"],
  "renameFields": { "title": "product_name" },
  "sourceField": "_source"
}
```

- `fields` keeps only these fields; `omitFields` drops some instead.
- `renameFields` changes column names, handy before importing into another tool.
- `sourceField` adds the ID of the source dataset to every row, so you can tell where each row came from.

## Step 5: run and export

Run the Actor, then open the **Output** tab. The merged rows are in the run's default dataset, in the order of your source datasets. Use the standard **Export** button to download **CSV, JSON, Excel, XML or HTML**, or read the dataset through the API.

A summary is saved in the `OUTPUT` record of the key-value store:

```json
{
  "read": 484, "output": 284, "duplicates": 200, "filteredOut": 0,
  "invalid": 0, "noKey": 0, "stoppedBy": null,
  "sources": [{ "id": "…", "itemCount": 200, "read": 200 }]
}
```

If a dataset ID is wrong, a dataset is not shared with the run or a filter is invalid, the run stops **before writing anything** and tells you what to fix.

## Full input example

```json
{
  "datasetIds": ["<your dataset ID>", "<another dataset ID>"],
  "dedupFields": ["url"],
  "keep": "last",
  "caseInsensitive": true,
  "filters": [
    { "field": "price", "operator": "lessThan", "value": 100 },
    { "field": "title", "operator": "isNotEmpty" }
  ],
  "fields": ["url", "title", "price"],
  "renameFields": { "title": "product_name" },
  "sourceField": "_source",
  "maxOutputRows": 100000
}
```

## Automation recipe

- **Schedule**: save the input as a task and add a **Schedule** to rebuild the clean dataset after your scraper runs.
- **Make, Zapier, n8n**: trigger on *Actor run finished*, then fetch the dataset items of the merge run and send them to a sheet, a database or a CRM.
- **Another Actor**: pass the output dataset to the next Actor in your pipeline.

## Call it from code

One synchronous call starts the Actor, waits for the end of the run and returns the dataset items. Put your Apify API token in the `APIFY_TOKEN` environment variable (Apify Console, Settings, API and Integrations). The run is billed to your account, see [what it costs](#what-it-costs).

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~merge-dedup-datasets/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"items": [{"sku": "A-100", "name": "Desk lamp"}, {"sku": "A-100", "name": "Desk lamp"}, {"sku": "A-101", "name": "Chair"}], "dedupFields": ["sku"]}'
```

Output, one item per line (shortened, real run of 2026-12-11):

```json
{"sku": "A-100", "name": "Desk lamp"}
{"sku": "A-101", "name": "Chair"}
```

A synchronous call times out after 300 seconds; for longer runs, start the Actor with `/runs` and read the dataset when it finishes. See also the [example clients](/actors/#example-code).

## What it costs

Pay per event, no start fee. Prices as set for the Actor on 2026-12-10 (the Actor page is the reference):

- **$0.0002 per row written** to the output dataset. Rows removed as duplicates or filtered out are not charged as output.
- **$0.001 per block of 1,000 rows read** (each started block counts). With `keep: last` the datasets are read twice; the first pass only loads the key fields.

Example: three datasets of about 3,300 rows each (10,000 rows read, a single pass) with 8,000 unique rows written cost 8,000 × $0.0002 + about 12 blocks × $0.001 = **about $1.61**. Rows you paste in `items` are not counted as reads. Use `maxOutputRows` or **Maximum cost per run** to cap spending: the run stops cleanly when the cap is reached.

## Limits to know

- The result goes to the run's default dataset. Writing into an existing dataset is not supported in this version.
- Memory grows with the number of distinct keys (about 100 bytes each). The default 512 MB is enough for a few million unique keys; raise the memory for more.
- Deduplication is exact on the chosen fields (after the optional trim and case normalisation). It does not match "similar" rows.

## Related tutorials

- Collecting URLs first? [Export all URLs from a sitemap](/tutorials/sitemap-url-inventory-diff/) gives you a dataset to merge and compare.
- Exporting audit results from several sites? [Find broken links and export them to CSV](/guides/find-broken-links-export-csv/), then merge the runs.
- Watching feeds? [RSS to JSON, new items only](/tutorials/rss-to-json-new-items/).

**Actor page:** [Merge, Deduplicate & Transform Datasets on the Apify Store](https://apify.com/brainsower/merge-dedup-datasets?fpr=2vk49s)

> **Try it on Apify:** [Merge, Deduplicate & Transform Datasets](https://apify.com/brainsower/merge-dedup-datasets?fpr=2vk49s) runs on the sample input without any setup. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).
