---
title: "Website Screenshot & PDF: full page, element, mobile"
description: "Screenshots and PDFs for a list of URLs: viewport, full page, one element by CSS selector, desktop, tablet and mobile presets. Fixed price per successful capture, failures are free."
permalink: /actors/website-screenshot-pdf/
---

# Website Screenshot & PDF

Turns a list of URLs into image and PDF files with a direct link to each file: visible area, full page, one element picked by CSS selector, or a print PDF. Desktop, tablet and mobile presets, cookie banners hidden. You pay per successful capture; pages that fail, are blocked or are skipped by robots.txt are free, and the Actor never bypasses a block.

- **Apify Store page:** [apify.com/brainsower/website-screenshot-pdf](https://apify.com/brainsower/website-screenshot-pdf?fpr=2vk49s)
- **API id:** `brainsower~website-screenshot-pdf`
- **Tutorial:** [step-by-step guide](/tutorials/website-screenshot-pdf/)
- **n8n template:** [Daily website screenshots saved to Google Drive](/templates/website-screenshot-pdf/)

## Pricing (pay per event, as set on 2026-12-11)

| Price | Charged | Event |
|---|---|---|
| $0.003 | per viewport screenshot saved | `viewport-capture` |
| $0.003 | per element screenshot saved | `element-capture` |
| $0.004 | per full-page screenshot saved | `fullpage-capture` |
| $0.004 | per PDF saved | `pdf-capture` |

No start fee, same price on every plan. Set **Maximum cost per run** in Apify to cap spending. The Actor page is the reference if prices change.

## Main inputs

`urls`, `formats` (`viewport`, `fullPage`, `element`, `pdf`), `device`, `imageType`, `elementSelector`, `hideSelectors`, `waitForSelector`, `delaySecs`, `maxFullPageHeight`, `pageTimeoutSecs`

## Good to know

Use it on pages you own or are allowed to capture. robots.txt is respected, one second between pages of the same site, no proxy, no login. 401, 403, 429, CAPTCHA and bot challenges are reported as `blocked` and not charged. Very heavy pages may need more memory or a longer `pageTimeoutSecs`.
