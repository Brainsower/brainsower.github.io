# Brainsower Tools

Source of **https://tools.brainsower.com**: step-by-step tutorials, guides and free browser tools for Brainsower's pay-per-result Apify Actors (web monitoring, document extraction, website audits).

## How it works

- Static site built by GitHub Pages (Jekyll, no plugin).
- Product cards, `llms.txt` and Actor pages are driven by `_data/products.yml`.
- After editing a tutorial, regenerate `llms-full.txt` with `python3 scripts/build-llms-full.py`.

## Preview locally

```bash
docker run --rm -v "$PWD":/srv/jekyll -p 4000:4000 jekyll/jekyll:pages jekyll serve
```

Then open http://localhost:4000.

## License

The code in this repository is released under the [MIT License](LICENSE).
The site's texts and images remain © Brainsower, all rights reserved.
