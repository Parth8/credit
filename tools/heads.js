// Applies the shared <head> policy to every page and rebuilds sitemap.xml. Idempotent: node tools/heads.js
// Run it after adding a page, a guide or a track. It only touches: CSP, referrer policy, canonical, font links.
// read.html and tracks.html serve many URLs, so their canonical link is set at runtime by the page itself.
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), SITE = 'https://parth8.github.io/credit/';
const CSP = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'";
const labs = fs.readdirSync(path.join(root, 'chapters')).filter(f => f.endsWith('.html')).sort().map(f => 'chapters/' + f);
const pages = ['index.html', 'tracks.html', 'library.html', 'glossary.html', 'map.html', 'toolbox.html', 'letters.html', 'read.html', '404.html', ...labs];
const OLD = /^[ \t]*<(?:meta http-equiv="Content-Security-Policy"|meta name="referrer"|link rel="canonical"|link rel="preconnect"|link rel="preload"|link [^>]*fonts\.googleapis|link [^>]*css\/fonts\.css)[^>]*>\n/gm;
for (const p of pages) {
  const file = path.join(root, p), src = fs.readFileSync(file, 'utf8'), end = src.indexOf('</head>');
  const up = p === '404.html' ? '/credit/' : p.startsWith('chapters/') ? '../' : '', pad = p === 'index.html' ? '  ' : '';
  const canon = ['read.html', 'tracks.html', '404.html'].includes(p) ? [] : [`<link rel="canonical" href="${SITE}${p === 'index.html' ? '' : p}">`];
  const policy = [`<meta http-equiv="Content-Security-Policy" content="${CSP}">`, '<meta name="referrer" content="strict-origin-when-cross-origin">'];
  const fonts = [...canon, ...['fraunces', 'instrument-sans'].map(f => `<link rel="preload" href="${up}fonts/${f}-latin.woff2" as="font" type="font/woff2" crossorigin>`), `<link rel="stylesheet" href="${up}css/fonts.css">`];
  const lines = a => a.map(l => pad + l + '\n').join('');
  const head = src.slice(0, end).replace(OLD, '')
    .replace(/^[ \t]*<meta charset="UTF-8">\n/m, m => m + lines(policy))
    .replace(/^[ \t]*<link rel="stylesheet" href="[^"]*css\/global\.css">\n/m, m => lines(fonts) + m);
  if (!head.includes('Content-Security-Policy') || !head.includes('css/fonts.css')) throw new Error('head anchors missing in ' + p);
  const out = head + src.slice(end); if (out !== src) { fs.writeFileSync(file, out); console.log('updated', p); }
}
const win = {}; new Function('window', fs.readFileSync(path.join(root, 'js/catalog.js'), 'utf8'))(win);
const { guides, tracks } = win.DCC_CATALOG;
const urls = ['', 'tracks.html', 'library.html', 'glossary.html', 'map.html', 'toolbox.html', 'letters.html', ...labs, ...Object.keys(tracks).map(t => 'tracks.html?t=' + t), ...Object.keys(guides).map(g => 'read.html?e=' + g)];
fs.writeFileSync(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${SITE}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`sitemap.xml: ${urls.length} urls`);
