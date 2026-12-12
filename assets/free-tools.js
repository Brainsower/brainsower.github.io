(function () {
  'use strict';
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function setStatus(el, msg, bad) { el.textContent = msg; el.className = 'ft-status' + (bad ? ' ft-bad' : ''); }
  function cleanDomain(v) {
    v = String(v || '').trim().toLowerCase().replace(/^[a-z]+:\/\//, '').replace(/^[^@/]*@/, '').split(/[/?#]/)[0].replace(/:\d+$/, '').replace(/\.$/, '');
    if (v.indexOf('.') < 1 || /\s/.test(v)) return null;
    try { v = new URL('http://' + v).hostname; } catch (e) { return null; }
    return /^[a-z0-9.-]+$/.test(v) && v.length <= 253 ? v : null;
  }
  function fetchJson(url, accept, ms) {
    var c = new AbortController(), t = setTimeout(function () { c.abort(); }, ms || 10000);
    return fetch(url, { headers: { accept: accept }, signal: c.signal }).then(function (r) { clearTimeout(t); return r; }, function (e) { clearTimeout(t); throw e; });
  }
  function wire(formId, run) {
    var f = $(formId); if (!f) return;
    f.addEventListener('submit', function (e) { e.preventDefault(); run(); });
    var q = new URLSearchParams(location.search).get('q');
    if (q && f.elements.q) { f.elements.q.value = q; run(); }
  }

  /* DNS over HTTPS: dns.google first, Cloudflare as fallback. Both allow cross-origin reads. */
  var TYPES = ['A', 'AAAA', 'CNAME', 'MX', 'NS', 'TXT', 'SOA', 'CAA'];
  var CODES = { 1: 'A', 2: 'NS', 5: 'CNAME', 6: 'SOA', 15: 'MX', 16: 'TXT', 28: 'AAAA', 257: 'CAA' };
  function doh(name, type) {
    var q = 'name=' + encodeURIComponent(name) + '&type=' + type;
    return fetchJson('https://dns.google/resolve?' + q, 'application/dns-json').then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .catch(function () { return fetchJson('https://cloudflare-dns.com/dns-query?' + q, 'application/dns-json').then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); }); });
  }
  function txtValue(d) { return String(d).replace(/^"|"$/g, '').replace(/"\s+"/g, ''); }
  function dnsRun() {
    var out = $('dns-out'), st = $('dns-status'), d = cleanDomain($('dns-form').elements.q.value);
    if (!d) { setStatus(st, 'Enter a domain such as example.com.', true); out.innerHTML = ''; return; }
    setStatus(st, 'Looking up ' + d + ' ...'); out.innerHTML = '';
    var names = [[d, TYPES], ['_dmarc.' + d, ['TXT']]];
    var jobs = [];
    names.forEach(function (n) { n[1].forEach(function (t) { jobs.push(doh(n[0], t).then(function (j) { return { name: n[0], type: t, j: j }; }, function () { return { name: n[0], type: t, err: true }; })); }); });
    Promise.all(jobs).then(function (res) {
      var failed = res.filter(function (r) { return r.err; }).length;
      if (failed === res.length) { setStatus(st, 'The DNS resolvers did not answer. Check your connection or an ad blocker, then try again.', true); return; }
      var rows = [], txt = [], dmarc = [], nx = false;
      res.forEach(function (r) {
        if (r.err) return;
        if (r.j.Status === 3) { if (r.name === d) nx = true; return; }
        (r.j.Answer || []).forEach(function (a) {
          var t = CODES[a.type] || String(a.type);
          if (r.name === d) {
            if (t === r.type || t === 'CNAME') rows.push({ type: t, name: a.name.replace(/\.$/, ''), ttl: a.TTL, data: a.data });
            if (t === 'TXT') txt.push(txtValue(a.data));
          } else if (t === 'TXT') dmarc.push(txtValue(a.data));
        });
      });
      if (nx) { setStatus(st, d + ' does not exist in DNS (NXDOMAIN).', true); return; }
      var seen = {}; rows = rows.filter(function (r) { var k = r.type + r.name + r.data; if (seen[k]) return false; seen[k] = 1; return true; });
      rows.sort(function (a, b) { return TYPES.indexOf(a.type) - TYPES.indexOf(b.type); });
      var spf = txt.filter(function (x) { return /^v=spf1(\s|$)/i.test(x); });
      var dm = dmarc.filter(function (x) { return /^v=DMARC1\s*;?/i.test(x); });
      var html = '';
      if (!rows.length) html += '<p>No records of these types for ' + esc(d) + '.</p>';
      else {
        html += '<div class="ft-scroll"><table><thead><tr><th>Type</th><th>Name</th><th>TTL</th><th>Value</th></tr></thead><tbody>';
        rows.forEach(function (r) { html += '<tr><td>' + esc(r.type) + '</td><td>' + esc(r.name) + '</td><td>' + esc(r.ttl) + '</td><td><code>' + esc(r.type === 'TXT' ? txtValue(r.data) : r.data) + '</code></td></tr>'; });
        html += '</tbody></table></div>';
      }
      html += '<h3>Mail records</h3><ul class="ft-list">';
      if (spf.length === 1) {
        var all = (spf[0].match(/\s([-~?+]?)all\b/i) || [])[1];
        var note = all === '-' ? 'strict (-all)' : all === '~' ? 'soft fail (~all)' : all === '?' ? 'neutral (?all), not protective' : all === '+' ? '+all allows anyone to send, fix it' : 'no "all" mechanism at the end';
        var lookups = (spf[0].match(/\b(include:|a\b|mx\b|ptr\b|exists:|redirect=)/gi) || []).length;
        html += '<li><strong>SPF</strong> found, ' + esc(note) + '. <code>' + esc(spf[0]) + '</code>' + (lookups > 8 ? ' This record has ' + lookups + ' mechanisms that may need a DNS lookup; receivers stop at 10.' : '') + '</li>';
      } else if (spf.length > 1) html += '<li class="ft-bad"><strong>SPF</strong>: ' + spf.length + ' records found. Only one SPF record is allowed, receivers treat several as an error.</li>';
      else html += '<li class="ft-bad"><strong>SPF</strong>: no record found.</li>';
      if (dm.length === 1) {
        var pol = (dm[0].match(/;\s*p\s*=\s*(\w+)/i) || [])[1] || '?';
        html += '<li><strong>DMARC</strong> found, policy <code>' + esc(pol.toLowerCase()) + '</code>' + (pol.toLowerCase() === 'none' ? ' (monitoring only, nothing is blocked)' : '') + '. <code>' + esc(dm[0]) + '</code></li>';
      } else if (dm.length > 1) html += '<li class="ft-bad"><strong>DMARC</strong>: ' + dm.length + ' records found at _dmarc.' + esc(d) + '. Keep one.</li>';
      else html += '<li class="ft-bad"><strong>DMARC</strong>: no record at _dmarc.' + esc(d) + '.</li>';
      html += '</ul><p class="muted">DKIM is not checked: its selector name is not public, so one lookup cannot find it.</p>';
      out.innerHTML = html;
      setStatus(st, rows.length + ' records for ' + d + (failed ? ' (' + failed + ' of ' + res.length + ' queries failed)' : '') + '.');
    });
  }

  /* RDAP through rdap.org, which redirects to the registry (cross-origin reads allowed). */
  function vcardName(e) {
    var v = e.vcardArray && e.vcardArray[1]; if (!v) return '';
    for (var i = 0; i < v.length; i++) if (v[i][0] === 'fn') return v[i][3];
    return '';
  }
  function dateOf(events, action) {
    for (var i = 0; i < (events || []).length; i++) if (events[i].eventAction === action) return events[i].eventDate;
    return '';
  }
  function fmt(s) { return s ? new Date(s).toISOString().slice(0, 10) : 'not published'; }
  function rdapRun() {
    var out = $('rdap-out'), st = $('rdap-status'), d = cleanDomain($('rdap-form').elements.q.value);
    if (!d) { setStatus(st, 'Enter a domain such as example.com.', true); out.innerHTML = ''; return; }
    setStatus(st, 'Asking the registry about ' + d + ' ...'); out.innerHTML = '';
    fetchJson('https://rdap.org/domain/' + encodeURIComponent(d), 'application/rdap+json', 15000).then(function (r) {
      if (r.status === 404) { setStatus(st, d + ' was not found at the registry. It may be unregistered, or its extension has no public RDAP service (.de, for example).', true); return; }
      if (!r.ok) throw new Error('http ' + r.status);
      return r.json().then(function (j) {
        var ev = j.events || [], exp = dateOf(ev, 'expiration'), reg = dateOf(ev, 'registration'), chg = dateOf(ev, 'last changed');
        var registrar = ''; (j.entities || []).forEach(function (e) { if ((e.roles || []).indexOf('registrar') >= 0 && !registrar) registrar = vcardName(e); });
        var ns = (j.nameservers || []).map(function (n) { return String(n.ldhName || '').toLowerCase(); }).filter(Boolean);
        var days = exp ? Math.round((new Date(exp) - new Date()) / 86400000) : null;
        var left = days === null ? '' : days < 0 ? ' (expired ' + (-days) + ' days ago)' : ' (in ' + days + ' days)';
        var html = '<div class="ft-scroll"><table><tbody>' +
          '<tr><th scope="row">Domain</th><td>' + esc(String(j.ldhName || d).toLowerCase()) + '</td></tr>' +
          '<tr><th scope="row">Expires</th><td' + (days !== null && days < 30 ? ' class="ft-bad"' : '') + '>' + esc(fmt(exp)) + esc(left) + '</td></tr>' +
          '<tr><th scope="row">Registered</th><td>' + esc(fmt(reg)) + '</td></tr>' +
          '<tr><th scope="row">Last changed</th><td>' + esc(fmt(chg)) + '</td></tr>' +
          '<tr><th scope="row">Registrar</th><td>' + esc(registrar || 'not published') + '</td></tr>' +
          '<tr><th scope="row">Status</th><td>' + esc((j.status || []).join(', ') || 'not published') + '</td></tr>' +
          '<tr><th scope="row">Name servers</th><td>' + (ns.length ? ns.map(function (n) { return '<code>' + esc(n) + '</code>'; }).join(', ') : 'not published') + '</td></tr>' +
          '</tbody></table></div><p class="muted">Registrant details are not shown: registries hide them, and this tool does not display personal data.</p>';
        out.innerHTML = html;
        setStatus(st, 'Registry answer for ' + d + '.');
      });
    }).catch(function () {
      setStatus(st, 'No answer. Some registries (for example .de, .io, .it) have no public RDAP service or do not allow browser requests. An ad blocker can also block the request.', true);
    });
  }

  /* JSON-LD: checks syntax and the properties Google Search documents for common types (a subset). */
  var RULES = {
    Product: { req: ['name'], one: [['offers', 'review', 'aggregateRating']], rec: ['image', 'description', 'sku', 'brand'] },
    Offer: { req: ['price', 'priceCurrency'], rec: ['availability', 'url'] },
    AggregateOffer: { req: ['lowPrice', 'priceCurrency'], rec: ['highPrice', 'offerCount'] },
    Article: { req: [], rec: ['headline', 'image', 'datePublished', 'dateModified', 'author'] },
    FAQPage: { req: ['mainEntity'], rec: [] },
    Question: { req: ['name', 'acceptedAnswer'], rec: [] },
    Answer: { req: ['text'], rec: [] },
    BreadcrumbList: { req: ['itemListElement'], rec: [] },
    ListItem: { req: ['position'], rec: ['name', 'item'] },
    Organization: { req: [], rec: ['name', 'url', 'logo', 'sameAs'] },
    LocalBusiness: { req: ['name', 'address'], rec: ['telephone', 'openingHours', 'url', 'geo'] },
    Recipe: { req: ['name', 'image'], rec: ['recipeIngredient', 'recipeInstructions', 'author', 'datePublished'] },
    Event: { req: ['name', 'startDate', 'location'], rec: ['endDate', 'eventStatus', 'offers', 'image'] },
    VideoObject: { req: ['name', 'thumbnailUrl', 'uploadDate'], rec: ['description', 'contentUrl', 'duration'] },
    JobPosting: { req: ['title', 'description', 'datePosted', 'hiringOrganization'], rec: ['jobLocation', 'validThrough', 'baseSalary', 'employmentType'] },
    SoftwareApplication: { req: ['name'], one: [['offers']], rec: ['applicationCategory', 'operatingSystem', 'aggregateRating'] },
    WebSite: { req: [], rec: ['name', 'url'] },
    Person: { req: ['name'], rec: ['url'] }
  };
  var ALIAS = { NewsArticle: 'Article', BlogPosting: 'Article', TechArticle: 'Article', Restaurant: 'LocalBusiness', Store: 'LocalBusiness', Dentist: 'LocalBusiness', ProfessionalService: 'LocalBusiness', MobileApplication: 'SoftwareApplication', WebApplication: 'SoftwareApplication' };
  function present(v) { return !(v === undefined || v === null || v === '' || (Array.isArray(v) && !v.length)); }
  function posOf(err, text) {
    var m = /line (\d+) column (\d+)/i.exec(err.message);
    if (m) return { line: +m[1], col: +m[2] };
    m = /position (\d+)/i.exec(err.message);
    if (m) { var p = +m[1], before = text.slice(0, p).split('\n'); return { line: before.length, col: before[before.length - 1].length + 1 }; }
    return null;
  }
  function nodesOf(x, acc) {
    if (Array.isArray(x)) { x.forEach(function (y) { nodesOf(y, acc); }); return acc; }
    if (x && typeof x === 'object') {
      if (x['@type']) acc.push(x);
      Object.keys(x).forEach(function (k) { if (k !== '@context') nodesOf(x[k], acc); });
    }
    return acc;
  }
  function checkNode(n) {
    var types = [].concat(n['@type']).map(function (t) { return String(t).replace(/^.*[\/#]/, ''); });
    var res = [];
    types.forEach(function (t) {
      var r = RULES[t] || RULES[ALIAS[t]];
      if (!r) { res.push({ t: t, known: false, errors: [], warns: [] }); return; }
      var e = [], w = [];
      r.req.forEach(function (k) { if (!present(n[k])) e.push('Missing required property "' + k + '"'); });
      (r.one || []).forEach(function (g) { if (!g.some(function (k) { return present(n[k]); })) e.push('Needs at least one of: ' + g.join(', ')); });
      r.rec.forEach(function (k) { if (!present(n[k])) w.push('Missing recommended property "' + k + '"'); });
      res.push({ t: t, known: true, errors: e, warns: w });
    });
    return res;
  }
  function ldRun() {
    var out = $('ld-out'), st = $('ld-status'), text = $('ld-input').value;
    if (!text.trim()) { setStatus(st, 'Paste the HTML source of a page, or a JSON-LD block.', true); out.innerHTML = ''; return; }
    var blocks = [];
    if (/<script/i.test(text)) {
      var doc = new DOMParser().parseFromString(text, 'text/html');
      doc.querySelectorAll('script[type="application/ld+json" i]').forEach(function (s) { blocks.push(s.textContent); });
      if (!blocks.length) { setStatus(st, 'No <script type="application/ld+json"> block found in this HTML. Microdata and RDFa are not read by the free tool.', true); out.innerHTML = ''; return; }
    } else blocks.push(text);
    var html = '', errs = 0, warns = 0, nodes = 0;
    blocks.forEach(function (b, i) {
      html += '<h3>Block ' + (i + 1) + '</h3>';
      var j;
      try { j = JSON.parse(b); } catch (e) {
        var p = posOf(e, b); errs++;
        html += '<p class="ft-bad">Invalid JSON' + (p ? ' at line ' + p.line + ', column ' + p.col : '') + ': ' + esc(e.message) + '</p>';
        if (p) { var ln = b.split('\n')[p.line - 1] || ''; html += '<pre><code>' + esc(ln.slice(Math.max(0, p.col - 40), p.col + 40)) + '</code></pre>'; }
        return;
      }
      var roots = Array.isArray(j) ? j : [j];
      var ctx = roots.some(function (r) { return r && typeof r === 'object' && /schema\.org/.test(JSON.stringify(r['@context'] || '')); });
      if (!ctx) { warns++; html += '<p class="ft-warn">No "@context" pointing to schema.org found.</p>'; }
      var ns = nodesOf(j, []);
      if (!ns.length) { errs++; html += '<p class="ft-bad">No object with an "@type" found.</p>'; return; }
      html += '<ul class="ft-list">';
      ns.forEach(function (n) {
        checkNode(n).forEach(function (r) {
          nodes++;
          if (!r.known) { html += '<li><strong>' + esc(r.t) + '</strong>: no rule in the free tool for this type, so only its syntax was checked.</li>'; return; }
          errs += r.errors.length; warns += r.warns.length;
          if (!r.errors.length && !r.warns.length) html += '<li><strong>' + esc(r.t) + '</strong>: no problem found.</li>';
          r.errors.forEach(function (m) { html += '<li class="ft-bad"><strong>' + esc(r.t) + '</strong>: ' + esc(m) + '</li>'; });
          r.warns.forEach(function (m) { html += '<li class="ft-warn"><strong>' + esc(r.t) + '</strong>: ' + esc(m) + '</li>'; });
        });
      });
      html += '</ul>';
    });
    out.innerHTML = html;
    setStatus(st, blocks.length + ' block(s), ' + nodes + ' typed item(s): ' + errs + ' error(s), ' + warns + ' warning(s). Nothing was sent anywhere.', errs > 0);
  }

  wire('dns-form', dnsRun); wire('rdap-form', rdapRun);
  var lf = $('ld-form'); if (lf) lf.addEventListener('submit', function (e) { e.preventDefault(); ldRun(); });
})();
