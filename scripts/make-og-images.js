// Generates one Open Graph image (1200x630 PNG) per page into assets/og/<url-with-dashes>.png.
// The layout uses it when it exists, otherwise assets/og/home.png.
// Usage: build the site first (jekyll build -d /tmp/site), then:
//   node scripts/make-og-images.js /tmp/site
// Needs the `playwright` package and its Chromium. Re-run after adding pages.
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const site = process.argv[2];
const repo = path.join(__dirname, '..');
const logo = 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(repo, 'assets/logo-brainsower-white.svg')).toString('base64');
const font = 'data:font/woff2;base64,' + fs.readFileSync(path.join(repo, 'assets/fonts/archivo-var.woff2')).toString('base64');
const products = fs.readFileSync(path.join(repo, '_data/products.yml'), 'utf8');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
function pages(dir, out = []) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) { if (!['assets'].includes(f)) pages(p, out); }
    else if (f === 'index.html') out.push(p);
  }
  return out;
}
(async () => {
  const outDir = path.join(repo, 'assets/og'); fs.mkdirSync(outDir, { recursive: true });
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1200, height: 630 } });
  for (const file of pages(site)) {
    const html = fs.readFileSync(file, 'utf8');
    const url = '/' + path.relative(site, path.dirname(file)).split(path.sep).filter(Boolean).join('/') + (file === path.join(site, 'index.html') ? '' : '/');
    const name = url === '/' ? 'home' : url.slice(1).replace(/\/$/, '').split('/').join('-');
    let title = (html.match(/<meta property="og:title" content="([^"]*)"/) || [])[1] || 'Brainsower Tools';
    title = title.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
    const section = { actors: 'Tool', guides: 'Guide', tutorials: 'Tutorial' }[url.split('/')[1]] || 'Brainsower Tools';
    const price = (html.match(/<p class="buy-price">([^<]*)<\/p>\s*<p class="buy-unit">([^<]*)</) || []);
    const priceLine = price[1] ? `${price[1]} ${price[2]}` : 'Paid per result · prices on every page';
    await pg.setContent(`<html><head><style>@font-face{font-family:A;src:url(${font})}
      body{margin:0;width:1200px;height:630px;background:#121212;color:#fff;font-family:A,sans-serif;display:flex;flex-direction:column;justify-content:space-between;padding:64px 72px;box-sizing:border-box}
      .k{font:500 22px monospace;letter-spacing:.06em;text-transform:uppercase;color:#FF9A6B}
      h1{font-size:${title.length > 70 ? 54 : 64}px;font-weight:800;letter-spacing:-.03em;line-height:1.05;margin:18px 0 0;max-width:1000px}
      .f{display:flex;justify-content:space-between;align-items:flex-end;border-top:2px solid #333;padding-top:28px}
      .p{font:500 26px monospace;color:#B5B5B5} img{height:58px}</style></head>
      <body><div><div class="k">${esc(section)}</div><h1>${esc(title)}</h1></div>
      <div class="f"><div class="p">${esc(priceLine)}</div><div style="display:flex;align-items:center;gap:16px"><img src="${logo}"><span style="font-size:26px;color:#B5B5B5;border-left:2px solid #4A4A4A;padding-left:16px">Tools</span></div></div></body></html>`);
    await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: path.join(outDir, name + '.png') });
    console.log(name);
  }
  await b.close();
})();
