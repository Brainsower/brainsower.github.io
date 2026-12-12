---
title: "Merge, Deduplicate & Transform Datasets: combine Apify datasets"
description: "Merges several Apify datasets, removes duplicates on one or more fields, filters rows, keeps or renames fields. Works with limited permissions through the dataset picker."
permalink: /actors/merge-dedup-datasets/
---

# Merge, Deduplicate & Transform Datasets

Combines several Apify datasets into one clean dataset: deduplication on one or more fields (keep first or last), filters without code, keep/drop/rename fields, then export as CSV, JSON, Excel, XML or HTML.

- **Apify Store page:** [apify.com/brainsower/merge-dedup-datasets](https://apify.com/brainsower/merge-dedup-datasets?fpr=2vk49s)
- **API id:** `brainsower~merge-dedup-datasets`
- **Tutorial:** [step-by-step guide](/tutorials/merge-dedup-datasets/)

## Pricing (pay per event, as set on 2026-12-10)

| Price | Charged | Event |
|---|---|---|
| $0.0002 | per row written to the output dataset | `row-output` |
| $0.001 | per started block of 1,000 rows read | `rows-read` |

No start fee. Set **Maximum cost per run** in Apify to cap spending. The Actor page is the reference if prices change.

## Main inputs

`datasetIds` (picker), `datasetUrls`, `items`, `dedupFields`, `keep`, `output`, `trimWhitespace`, `caseInsensitive`, `filters`, `filterMode`, `fields`, `omitFields`, `renameFields`, `sourceField`, `maxOutputRows`

## Good to know

The result goes to the run's default dataset. Pick datasets with the picker so the run is allowed to read them.
