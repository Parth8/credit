// Applies the shared <head> policy to every page and rebuilds sitemap.xml. Idempotent: node tools/heads.js
// Run it after adding a page, a guide or a track. It only touches: CSP, referrer policy, canonical, font links.
// It also copies each lab's own description into its share preview and writes guides/<id>.html, one page per guide in the catalog.
// tracks.html serves many URLs, so its canonical link is set at runtime by the page itself.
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
    .replace(/^[ \t]*<link rel="stylesheet" href="[^"]*css\/global\.css">\n/m, m => lines(fonts) + m)
    .replace(/(<meta property="og:description" content=")[^"]*/, (m, a) => p.startsWith('chapters/') ? a + src.match(/<meta name="description" content="([^"]*)/)[1] : m);
  if (!head.includes('Content-Security-Policy') || !head.includes('css/fonts.css')) throw new Error('head anchors missing in ' + p);
  const out = head + src.slice(end); if (out !== src) { fs.writeFileSync(file, out); console.log('updated', p); }
}
const win = {}; new Function('window', fs.readFileSync(path.join(root, 'js/catalog.js'), 'utf8'))(win);
const { guides, tracks } = win.DCC_CATALOG;

const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'), dir = path.join(root, 'guides');
const guide = (id, [title, shelf, mins, desc]) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#F7F3ED">
<title>${esc(title)} | Decoding Credit Cards</title>
<meta name="description" content="${esc(desc)} A plain-language guide, ${mins} min read, no adverts.">
<meta property="og:type" content="article">
<meta property="og:url" content="${SITE}guides/${id}.html">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)} A plain-language guide, ${mins} min read, no adverts.">
<meta property="og:image" content="${SITE}og-image.png">
<meta name="twitter:card" content="summary_large_image">
<script>document.documentElement.className = 'js'</script>
<link rel="canonical" href="${SITE}guides/${id}.html">
<link rel="preload" href="../fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="../fonts/instrument-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../css/fonts.css">
<link rel="stylesheet" href="../css/global.css">
</head>
<body data-base="../" data-guide="${id}">
<main class="page">
<div class="wrap wrap--narrow" id="root" data-loading><h1>${esc(title)}</h1><p class="standfirst">${esc(desc)}</p><noscript><p>This guide needs JavaScript to open.</p></noscript></div>
</main>
<script src="../js/regions.js"></script>
<script src="../js/catalog.js"></script>
<script src="../js/icons.js"></script>
<script src="../js/global.js"></script>
<script src="../kb/${shelf}.js"></script>
<script src="../js/read.js"></script>
</body>
</html>
`;
fs.mkdirSync(dir, { recursive: true });
for (const f of fs.readdirSync(dir)) if (!Object.hasOwn(guides, f.replace(/\.html$/, ''))) { fs.unlinkSync(path.join(dir, f)); console.log('removed guides/' + f); }
for (const id in guides) fs.writeFileSync(path.join(dir, id + '.html'), guide(id, guides[id]));
console.log(`guides/: ${Object.keys(guides).length} pages`);
const urls = ['', 'tracks.html', 'library.html', 'glossary.html', 'map.html', 'toolbox.html', 'letters.html', ...labs, ...Object.keys(tracks).map(t => 'tracks.html?t=' + t), ...Object.keys(guides).map(g => `guides/${g}.html`)];
fs.writeFileSync(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${SITE}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`sitemap.xml: ${urls.length} urls`);
