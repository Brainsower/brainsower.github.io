---
title: "How to convert PDFs to Markdown chunks that keep their page numbers"
description: "Turn public PDFs into clean Markdown page by page, then split them into chunks that carry the file name and page number, ready for a search index or a RAG pipeline. Includes a short Python script."
permalink: /guides/pdf-to-markdown-for-rag-with-page-numbers/
layout_type: article
product: "pdf-to-text-markdown"
---

<script type="application/ld+json">{"@context": "https://schema.org", "@graph": [{"@type": "HowTo", "name": "How to convert PDFs to Markdown chunks that keep their page numbers", "description": "Turn public PDFs into clean Markdown page by page, then split them into chunks that carry the file name and page number, ready for a search index or a RAG pipeline. Includes a short Python script.", "tool": [{"@type": "HowToTool", "name": "PDF to Text & Markdown (Apify Actor)"}], "step": [{"@type": "HowToStep", "position": 1, "name": "List the PDF links", "url": "https://tools.brainsower.com/guides/pdf-to-markdown-for-rag-with-page-numbers/#step-1"}, {"@type": "HowToStep", "position": 2, "name": "Convert the PDFs to Markdown", "url": "https://tools.brainsower.com/guides/pdf-to-markdown-for-rag-with-page-numbers/#step-2"}, {"@type": "HowToStep", "position": 3, "name": "Split the pages into chunks with metadata", "url": "https://tools.brainsower.com/guides/pdf-to-markdown-for-rag-with-page-numbers/#step-3"}, {"@type": "HowToStep", "position": 4, "name": "Re-run only for new PDFs", "url": "https://tools.brainsower.com/guides/pdf-to-markdown-for-rag-with-page-numbers/#step-4"}]}, {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": "Why keep the page number with each chunk?", "acceptedAnswer": {"@type": "Answer", "text": "So that anything retrieved from your index can cite its source (file and page) and a person can check it quickly."}}, {"@type": "Question", "name": "Does it work on scanned PDFs?", "acceptedAnswer": {"@type": "Answer", "text": "Yes, with ocr enabled: pages without a text layer are read by local OCR. See the guide on scanned PDFs below."}}, {"@type": "Question", "name": "What is a good chunk size?", "acceptedAnswer": {"@type": "Answer", "text": "It depends on your retrieval setup. Splitting on headings keeps sections whole; if a section is too long for your index, split it again by paragraph while keeping the same file and page."}}, {"@type": "Question", "name": "Is the output LLM-ready?", "acceptedAnswer": {"@type": "Answer", "text": "The Markdown is plain, structured text with page numbers, easy to feed to a search index or any downstream tool. Extraction is local and does not call any external service."}}]}]}</script>

# How to convert PDFs to Markdown chunks that keep their page numbers

To search your documents or feed them to a retrieval pipeline, you need text that is clean enough to split, and each piece must remember **where it came from**: file and page, so an answer can cite its source. Extracting text from a PDF with a generic library usually loses headings and tables and mixes columns.

<h3 id="step-1">Step 1: list the PDF links</h3>

The Actor takes **direct, public links** to PDFs you have the right to process. Private storage, local network addresses and pages behind a login are refused.

<h3 id="step-2">Step 2: convert the PDFs to Markdown</h3>

```json
{
  "pdfUrls": ["https://www.irs.gov/pub/irs-pdf/p1.pdf"],
  "outputFormat": "markdown",
  "pageRange": "1-5",
  "ocr": true
}
```

Each **page** becomes one dataset record with `fileName`, `page`, `pageCount`, `markdown`, `text`, `charCount`, `tableCount` and a `document` block with the PDF metadata. Headings are inferred from font size and bold, lists are kept, and tables drawn with ruling lines come out as Markdown tables. Use `pageRange` (for example `1-5,8,10-`) and `maxPagesPerPdf` to bound the work.

<h3 id="step-3">Step 3: split the pages into chunks with metadata</h3>

After downloading the dataset as JSON, split each page on its headings and attach the file and page to every chunk:

```python
import json, re

pages = json.load(open("dataset.json"))
chunks = []
for p in pages:
    if not p.get("markdown"):
        continue
    for part in re.split(r"\n\n(?=#)", p["markdown"]):
        if part.strip():
            chunks.append({"text": part.strip(), "file": p["fileName"], "page": p["page"]})
print(len(chunks), "chunks; first:", chunks[0]["file"], "page", chunks[0]["page"])
```

Index `text` in your vector store or search engine and keep `file` and `page` as metadata: a retrieved chunk can then point to "p1.pdf, page 1".

<h3 id="step-4">Step 4: re-run only for new PDFs</h3>

A PDF costs the same each time you convert it, so keep a list of the links already done and send only new links to the Actor. If the PDFs come from a feed or a sitemap, [RSS to JSON](/tutorials/rss-to-json-new-items/) or [Sitemap URL Inventory & Diff](/tutorials/sitemap-url-inventory-diff/) gives you the new links.

## Call it from code

One synchronous call starts the Actor, waits for the end of the run and returns the dataset items. Put your Apify API token in the `APIFY_TOKEN` environment variable (Apify Console, Settings, API and Integrations). The run is billed to your account, see [what it costs](#what-it-costs).

```bash
curl -s -X POST "https://api.apify.com/v2/acts/brainsower~pdf-to-text-markdown/run-sync-get-dataset-items&fields=fileName,page,pageCount,charCount,tableCount,markdown" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"pdfUrls": ["https://www.irs.gov/pub/irs-pdf/p1.pdf"], "outputFormat": "markdown", "pageRange": "1"}'
```

Output (shortened to the first characters of `markdown`, real run of 2026-12-12):

```json
{"fileName": "p1.pdf", "page": 1, "pageCount": 2, "charCount": 3905, "tableCount": 0, "markdown": "## Your Rights  Publication 1\n\n# as a Taxpayer\n\nThis publication explains your rights as a taxpayer and the processes for examination, appeal, collection, and refunds. Also available in Spanish.\n\n# The Taxpayer Bill of Rights\n\n1. The Right to Be Informed\n\nTaxpayers have the right to know what they need to do to comply…"}
```

A synchronous call times out after 300 seconds; for longer runs, start the Actor with `/runs` and read the dataset when it finishes. See also the [example clients](/actors/#example-code).

## What it costs

Pay per event, prices checked on {{ site.data.prices.checked_on | date: "%-d %b %Y" }} on the Actor page:

- **$0.003 per PDF** opened successfully.
- **$0.0005 per page with text**.
- **$0.004 per page read by OCR** (instead of the text price, never both).
- Files that fail and pages without any text are not charged.

A 100-page text PDF costs $0.003 + 100 × $0.0005 = **$0.053**. Set **Maximum cost per run** to cap spending.

## Limits to know

- Heading detection depends on the fonts of the PDF: a PDF with one font size for everything gives few headings, so chunks fall back to page-sized pieces.
- Tables drawn without ruling lines come out as aligned text, not as Markdown tables.
- Forms, annotations, images and charts are not extracted.
- PDFs may contain personal data: you are responsible for having the right to process them.

## FAQ

**Why keep the page number with each chunk?** So that anything retrieved from your index can cite its source (file and page) and a person can check it quickly.

**Does it work on scanned PDFs?** Yes, with ocr enabled: pages without a text layer are read by local OCR. See the guide on scanned PDFs below.

**What is a good chunk size?** It depends on your retrieval setup. Splitting on headings keeps sections whole; if a section is too long for your index, split it again by paragraph while keeping the same file and page.

**Is the output LLM-ready?** The Markdown is plain, structured text with page numbers, easy to feed to a search index or any downstream tool. Extraction is local and does not call any external service.

## Related

- [Convert PDF to Markdown for LLMs and RAG (with OCR)](/tutorials/pdf-to-markdown-for-llm/): full tutorial
- [How to OCR a scanned PDF to text](/guides/ocr-scanned-pdf-to-text/): for PDFs that are images

**Actor page:** [PDF to Text & Markdown on the Apify Store](https://apify.com/brainsower/pdf-to-text-markdown?fpr=2vk49s)

> **Try it on Apify:** [PDF to Text & Markdown](https://apify.com/brainsower/pdf-to-text-markdown?fpr=2vk49s) has a free first run on Apify's free plan. ⭐ Bookmark it in the Apify Store to find it later. Found a bug or want a feature? Open an issue on the Actor page.

[Create a free Apify account](https://console.apify.com/sign-up?fpr=2vk49s) to run it (affiliate link, see [disclosure](/about/#affiliate-links)).
