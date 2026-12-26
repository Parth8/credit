// QA sweep for the static site. Usage: node tools/qa.js [--quick] [--only=substr]   (needs playwright; exit 1 on failure)
// Serves the repo under /credit/ like GitHub Pages, then opens every page and guide in 4 regions at 360/820/1280 px and
// checks errors, requests, overflow, raw tokens and links; validates catalog, guides, tracks and glossary; bans U+2014;
// and monkey-clicks every lab. --quick: one region, 360 px, short monkey. --only: pages or files whose path contains substr.
// Prints failures only, plus one summary line.
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const root = path.join(__dirname, '..'), quick = process.argv.includes('--quick');
const only = (process.argv.find(a => a.startsWith('--only=')) || '').slice(7), want = s => s.includes(only);
const REGIONS = quick ? ['in'] : ['in', 'us', 'uk', 'au'], WIDTHS = quick ? [360] : [360, 820, 1280], STEPS = quick ? 30 : 80;
const fails = new Map(), fail = (where, msg) => { const k = `${where}: ${msg}`; fails.set(k, (fails.get(k) || 0) + 1); };
const BAD = /\{\$?[a-zA-Z_]+\}|\bundefined\b|\bNaN\b|\[object Object\]/;
const MIME = { html: 'text/html', js: 'text/javascript', css: 'text/css', png: 'image/png', svg: 'image/svg+xml', woff2: 'font/woff2', xml: 'text/xml', txt: 'text/plain' };
const read = f => fs.readFileSync(path.join(root, f), 'utf8'), ls = (d, e) => fs.readdirSync(path.join(root, d)).filter(f => f.endsWith(e) && !f.startsWith('google')).map(f => path.posix.join(d, f));

const server = http.createServer((q, s) => {
  const p = decodeURIComponent(q.url.split(/[?#]/)[0]), rel = p.startsWith('/credit/') ? p.slice(8) || 'index.html' : null;
  let f = rel && path.join(root, rel), code = 200;
  if (!f || !f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { f = path.join(root, '404.html'); code = 404; }
  s.writeHead(code, { 'content-type': MIME[path.extname(f).slice(1)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s);
});

(async () => {
  await new Promise(r => server.listen(0, r));
  const origin = `http://localhost:${server.address().port}`, site = origin + '/credit/', browser = await chromium.launch();
  const labs = ls('chapters', '.html').sort(), pages = [...ls('.', '.html').filter(f => f !== '404.html' && f !== 'read.html'), 'no/such/page', ...labs];
  const ids = new Map(), hrefs = new Map(); let loads = 0, clicks = 0;

  // ---- static: em dash, literal href/src targets ----
  for (const f of [...['.', 'js', 'css', 'kb', 'chapters', 'guides'].flatMap(d => ['.html', '.js', '.css', '.svg', '.xml'].flatMap(e => ls(d, e)))].filter(want)) {
    const src = read(f);
    src.split('\n').forEach((l, i) => { if (/\u2014|&mdash;|&#8212;|\\u2014/.test(l)) fail(`${f}:${i + 1}`, 'em dash'); });
    for (const m of src.split('</head>')[0].matchAll(/<(?:meta|title)[^\n]*?(\{\$?\w+\})/g)) if (f.endsWith('.html')) fail(f, `raw token ${m[1]} in head`);
    for (const [, u] of src.matchAll(/(?:href|src)="([^"$#?]+)[^"$]*"|url\((?!["']?data:)([^)]+)\)/g)) if (u && !/^(https?:|data:|mailto:|tel:)/.test(u)) {
      const t = u.startsWith('/credit/') ? path.join(root, u.slice(8)) : path.join(root, path.dirname(f), u);
      if (f.endsWith('.html') && !fs.existsSync(t)) fail(f, `dead link ${u}`);
    }
  }

  const open = async (url, width) => {
    const ctx = await browser.newContext({ viewport: { width, height: 800 } }), page = await ctx.newPage(), errs = []; loads++;
    page.on('pageerror', e => errs.push('page error ' + e.message));
    page.on('console', m => { if (m.type() === 'error' && !/status of 404/.test(m.text())) errs.push('console ' + m.text().slice(0, 200)); });
    page.on('request', r => { if (!r.url().startsWith(origin) && !r.url().startsWith('data:')) errs.push('off-origin request ' + r.url()); });
    page.on('response', r => { if (r.status() >= 400 && r.request().resourceType() !== 'document') errs.push(`${r.status()} ${r.url().slice(origin.length)}`); });
    page.on('requestfailed', r => { if (r.failure().errorText !== 'net::ERR_ABORTED') errs.push(`failed ${r.url()} ${r.failure().errorText}`); });
    // seeded Math.random so a monkey failure can be replayed
    await page.addInitScript(() => { let a = 7; Math.random = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; window.print = () => {}; });
    await page.goto(url);
    await page.waitForFunction(() => document.body.classList.contains('ready') && !document.querySelector('[data-loading]'), null, { timeout: 8000 }).catch(() => errs.push('body.ready or content missing'));
    return { page, errs, close: () => ctx.close() };
  };
  const text = page => page.evaluate(() => { const c = document.querySelector('main').cloneNode(true); c.querySelectorAll('script,style').forEach(x => x.remove()); return [c.textContent, ...[...c.querySelectorAll('[style],[class],[href],[aria-label],[placeholder]')].map(e => ['style', 'class', 'href', 'aria-label', 'placeholder'].map(a => e.getAttribute(a) || '').join(' '))].join('\n'); });
  const badText = async (page, where) => { const s = await text(page), m = s.match(BAD); if (m) fail(where, `raw "${m[0]}" near "${s.slice(Math.max(0, m.index - 50), m.index + 40).replace(/\s+/g, ' ')}"`); };
  const overflow = async (page, where) => { const o = await page.evaluate(() => { const d = document.documentElement; if (d.scrollWidth <= d.clientWidth) return ''; const e = [...document.querySelectorAll('main *')].find(x => x.getBoundingClientRect().right > d.clientWidth + 1); return `${d.scrollWidth} > ${d.clientWidth} ${e ? e.tagName + '.' + e.className : ''}`; }); if (o) fail(where, 'overflow ' + o); };

  // ---- content model, checked in a real page because guide bodies need window.DCC ----
  let guides = [];
  {
    const { page, close } = await open(site + 'library.html?r=in', 360);
    const r = await page.evaluate(async shelves => {
      const out = [], C = DCC.catalog, seen = {}, bad = (w, m) => out.push([w, m]);
      const load = f => new Promise((ok, no) => { const s = document.createElement('script'); s.src = f; s.onload = ok; s.onerror = () => { bad(f, 'does not load'); ok(); }; document.body.append(s); });
      window.DCC_KB = {};
      for (const f of shelves) { const before = { ...DCC_KB }; await load(f); for (const id in DCC_KB) if (DCC_KB[id] !== before[id]) { if (before[id]) bad(f, `guide ${id} defined twice`); seen[id] = f; } }
      for (const id in C.guides) { const g = C.guides[id]; if (!seen[id]) bad(id, 'in catalog, no body'); else if (seen[id] !== `kb/${g[1]}.js`) bad(id, `catalog says ${g[1]}, body in ${seen[id]}`); if (!C.domains[g[1]] || !(g[2] > 0) || !g[3]) bad(id, 'bad catalog card'); }
      const str = x => typeof x === 'string' && x.trim().length > 0;
      for (const id in DCC_KB) { const g = DCC_KB[id], w = 'guide ' + id;
        if (!C.guides[id]) bad(w, 'body without catalog card');
        if (!Array.isArray(g.brief) || !g.brief.length || !g.brief.every(str)) bad(w, 'brief');
        if (!Array.isArray(g.sec) || !g.sec.length || !g.sec.every(s => s.length === 2 && s.every(str))) bad(w, 'sec');
        else if (new Set(g.sec.map(s => s[0])).size !== g.sec.length) bad(w, 'duplicate section heading');
        (g.quiz || []).forEach((q, i) => { if (!str(q[0]) || !Array.isArray(q[1]) || q[1].length < 2 || !q[1].every(str) || new Set(q[1]).size !== q[1].length || (q[2] !== undefined && typeof q[2] !== 'string')) bad(w, `quiz ${i + 1} schema`); });
        for (const k of ['facts', 'myth']) (g[k] || []).forEach(x => { if (x.length !== 2 || !x.every(str)) bad(w, k + ' schema'); });
        if (g.flow) g.flow.steps.forEach((s, i) => { if (!g.flow.nodes[s[0]] || !g.flow.nodes[s[1]] || !str(s[4]) || typeof s[5] !== 'string') bad(w, `flow step ${i + 1}`); });
        (g.see || []).forEach(s => { if (!DCC.item(s) || s === id) bad(w, `see: ${s}`); }); }
      for (const t in C.tracks) { const a = C.tracks[t][3]; a.forEach(i => { if (!DCC.item(i)) bad('track ' + t, `unknown ${i}`); }); if (new Set(a).size !== a.length) bad('track ' + t, 'duplicate item'); }
      DCC.chapters.forEach(c => { if (!C.domains[C.labDomain[c.n]]) bad('lab ' + c.n, 'no domain'); });
      await load('kb/glossary.js'); const terms = new Set();
      DCC_GLOSSARY.forEach(g => { if (!str(g[0]) || !str(g[1])) bad('glossary', `bad entry ${g[0]}`); if (g[2] && !DCC.item(g[2])) bad('glossary ' + g[0], `unknown ${g[2]}`); const k = String(g[0]).toLowerCase(); if (terms.has(k)) bad('glossary', `duplicate ${g[0]}`); terms.add(k); });
      return { out, guides: Object.keys(C.guides), slugs: DCC.chapters.map(c => `chapters/${c.slug}.html`) };
    }, ls('kb', '.js').filter(f => !f.endsWith('glossary.js')));
    if (!only) { r.out.forEach(x => fail(...x)); if (r.slugs.join() !== labs.join()) fail('js/global.js', 'CH registry and chapters/ differ'); }
    guides = r.guides; await close();
    if (!only && ls('guides', '.html').map(f => path.basename(f, '.html')).sort().join() !== [...guides].sort().join()) fail('guides/', 'pages and catalog differ: run node tools/heads.js');
  }

  // ---- hostile input must neither break a page nor run ----
  const evil = ['library.html?r=constructor&d=__proto__&q=%3Cimg%20src%3Dx%20onerror%3Dpwned()%3E', 'glossary.html?q=%22%3E%3Cimg%20src%3Dx%20onerror%3Dpwned()%3E', 'read.html?e=constructor', 'read.html?e=__proto__', 'tracks.html?t=__proto__', 'tracks.html?t=constructor', ...[22, 15, 11, 19].map(n => labs[n - 1]), 'index.html'];
  const poison = { region: '"constructor"', done: '{"a":1}', read: '5', track: '"__proto__"', switches: 'true', pledge: '{', audit: '[1]', name: '{"x":"<img src=x onerror=pwned()>"}', mute: '"<img>"' };

  // ---- jobs ----
  const jobs = [];
  for (const r of REGIONS) for (const p of [...pages, ...guides.map(g => `guides/${g}.html`)].filter(want)) jobs.push(async () => {
    const w = `${p} [${r}]`, { page, errs, close } = await open(`${site}${p}${p.includes('?') ? '&' : '?'}r=${r}`, WIDTHS[0]);
    for (const x of WIDTHS) { if (x !== WIDTHS[0]) { await page.setViewportSize({ width: x, height: 800 }); await page.waitForTimeout(60); } await overflow(page, `${w} ${x}px`); }
    await badText(page, w);
    const got = await page.evaluate(() => ({ ids: [...document.querySelectorAll('[id]')].map(e => e.id), dup: [...document.querySelectorAll('[id]')].map(e => e.id).filter((x, i, a) => a.indexOf(x) !== i), links: [...document.querySelectorAll('a[href]')].map(a => a.href.baseVal === undefined ? a.href : new URL(a.href.baseVal, location.href).href) }));
    if (got.dup.length) fail(w, `duplicate id ${got.dup[0]}`);
    const key = u => { const x = new URL(u); return x.pathname + (x.searchParams.get('e') ? '?e=' + x.searchParams.get('e') : ''); };
    ids.set(key(page.url()), new Set([...(ids.get(key(page.url())) || []), ...got.ids]));
    got.links.filter(l => l.startsWith(origin)).forEach(l => hrefs.set(l.replace(/([?&])r=\w+/, '$1'), p));
    errs.forEach(e => fail(w, e)); await close();
  });
  if (!only) for (const u of evil) jobs.push(async () => {
    const ctx = await browser.newContext({ viewport: { width: 360, height: 800 } }), page = await ctx.newPage(), errs = []; loads++;
    page.on('pageerror', e => errs.push(e.message));
    await page.addInitScript(p => { window.pwned = () => { window.__p = 1; }; if (!sessionStorage.x) { sessionStorage.x = 1; for (const k in p) localStorage.setItem('dcc.' + k, p[k]); } }, poison);
    await page.goto(site + u); await page.waitForTimeout(500);
    if (!await page.evaluate(() => document.body.classList.contains('ready'))) errs.push('not ready');
    if (await page.evaluate(() => window.__p || document.querySelector('main img[src=x]'))) errs.push('markup injected');
    await badText(page, 'hostile ' + u); errs.forEach(e => fail('hostile ' + u, e)); await ctx.close();
  });
  for (const r of REGIONS) for (const p of labs.filter(want)) jobs.push(async () => {
    const w = `monkey ${p} [${r}]`, { page, errs, close } = await open(`${site}${p}?r=${r}`, 360); const log = [];
    for (let i = 0; i < STEPS && page.url().includes(p); i++) {
      const did = await page.evaluate(i => {
        const n = window.__n = window.__n || new Map(), key = e => e.id || (e.className + '|' + e.textContent).slice(0, 80);
        const c = [...document.querySelectorAll('main button, main .opt, main .tile, main input, main select')].filter(e => e.offsetParent && !e.disabled && !e.classList.contains('locked') && !e.closest('.sheet'));
        if (!c.length) return null;
        const least = Math.min(...c.map(e => n.get(key(e)) || 0)), pool = c.filter(e => (n.get(key(e)) || 0) === least), e = pool[i * 7 % pool.length], k = key(e); n.set(k, least + 1);
        if (e.tagName === 'SELECT') { e.selectedIndex = i % e.options.length; e.dispatchEvent(new Event('change', { bubbles: true })); }
        else if (e.type === 'range') { const f = [0, 1, .5, .2, .8][i % 5]; e.value = +e.min + (e.max - e.min) * f; for (const t of ['input', 'change']) e.dispatchEvent(new Event(t, { bubbles: true })); }
        else if (e.tagName === 'INPUT' && !/checkbox|radio/.test(e.type)) { e.value = ['', '0', '-5', '<b>x"&'][i % 4]; e.dispatchEvent(new Event('input', { bubbles: true })); }
        else e.click();
        return k.replace(/\s+/g, ' ').slice(-40);
      }, i);
      if (!did) { await page.waitForTimeout(250); continue; }
      clicks++; log.push(did); await page.waitForTimeout(25);
      const s = await page.evaluate(() => document.querySelector('main').innerText), m = s.match(BAD);
      if (m) { fail(w, `raw "${m[0]}" near "${s.slice(Math.max(0, m.index - 50), m.index + 40).replace(/\s+/g, ' ')}" after: ${log.slice(-3).join(' > ')}`); break; }
      if (errs.length) { fail(w, `${errs[0]} after: ${log.slice(-3).join(' > ')}`); break; }
    }
    if (page.url().includes(p)) await overflow(page, w); await close();
  });
  let next = 0; await Promise.all(Array.from({ length: 6 }, async () => { while (next < jobs.length) { const j = jobs[next++]; try { await j(); } catch (e) { fail('job', e.message.split('\n')[0]); } } }));

  // ---- rendered links: file exists, guide and track ids are real, anchors exist ----
  for (const [l, from] of hrefs) {
    const u = new URL(l), rel = decodeURIComponent(u.pathname.slice(8)) || 'index.html', e = u.searchParams.get('e');
    if (!u.pathname.startsWith('/credit/') || (rel !== 'no/such/page' && !fs.existsSync(path.join(root, rel)))) { fail(from, `dead link ${u.pathname}`); continue; }
    if (rel === 'read.html' && !guides.includes(e)) fail(from, `unknown guide ${e}`);
    const known = ids.get(u.pathname + (e ? '?e=' + e : '')); if (u.hash && known && !known.has(decodeURIComponent(u.hash.slice(1)))) fail(from, `missing anchor ${u.pathname}${u.hash}`);
  }
  await browser.close(); server.close();
  for (const [k, n] of fails) console.log('FAIL', k, n > 1 ? `(x${n})` : '');
  console.log(`qa: ${loads} loads, ${guides.length} guides, ${labs.length} labs, ${hrefs.size} links, ${clicks} monkey steps, ${fails.size} failures`);
  process.exit(fails.size ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
