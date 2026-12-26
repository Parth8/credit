// Renders one guide. guides/<id>.html (written by tools/heads.js) loads the guide's shelf from kb/ and then this file.
{
const { $, $$, R, rid, t, pick, catalog, item } = DCC;
const id = document.body.dataset.guide, it = item(id), g = (window.DCC_KB || {})[id], root = $('#root'), base = DCC.base;
const dom = catalog.domains[it.domain];
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const reg = g.reg ? (typeof g.reg === 'string' ? g.reg : pick(g.reg)) : '';
const see = (g.see || []).map(item).filter(Boolean);
root.innerHTML = t(`<div class="crumbs"><a href="${base}library.html">Library</a><span>›</span><a href="${base}library.html?d=${it.domain}">${dom[1]}</a></div>
  <span class="kind guide">Guide</span><span class="mono faint">${it.mins} min read · ${R.label}</span>
  <h1 style="margin-top:10px">${it.title}</h1><p class="standfirst">${it.desc}</p>
  ${g.brief ? `<div class="brief"><div class="eyebrow">In brief</div><ul>${g.brief.map(b => `<li>${b}</li>`).join('')}</ul></div>` : ''}
  ${g.sec.length > 2 ? `<nav class="toc-chips" aria-label="On this page">${g.sec.map(s => `<a href="#${slug(s[0])}">${s[0]}</a>`).join('')}</nav>` : ''}
  ${g.flow ? `<div class="stage"><div class="eyebrow">Watch it move</div><div id="flow"></div></div>` : ''}
  <article class="prose">${g.sec.map(s => `<h2 id="${slug(s[0])}">${s[0]}</h2>${s[1]}`).join('')}</article>
  ${g.facts ? `<div class="stage"><div class="eyebrow">Quick reference</div><div class="kv">${g.facts.map(f => `<div><span>${f[0]}</span><span style="white-space:normal;text-align:right;overflow-wrap:anywhere">${f[1]}</span></div>`).join('')}</div></div>` : ''}
  ${reg ? `<div class="callout" style="margin-top:26px"><b>In ${R.inName}</b>${reg}</div>` : ''}
  ${g.myth ? `<h2 class="h3" style="margin-top:40px">Common mistakes</h2><div style="margin-top:14px" class="myth">${g.myth.map(m => `<details class="fold"><summary><span class="h4">“${m[0]}”</span></summary><div class="fold-body"><p>${m[1]}</p></div></details>`).join('')}</div>` : ''}
  ${g.quiz ? `<h2 class="h3" style="margin-top:40px">Check yourself</h2><div class="stage" id="quiz" style="margin-top:14px"></div>` : ''}
  <div class="endmark">※</div>
  <div id="tnav"></div>
  ${see.length ? `<h2 class="h3" style="margin-top:40px">Keep going</h2><div class="stack" style="margin-top:14px;--gap:10px">${see.map(x => `<a class="card-link ${DCC.itemDone(x.id) ? 'done' : ''}" href="${x.href}"><span class="ic">${DCC.icon(x.type === 'lab' ? 'flask' : 'book')}</span><span><b>${x.title}</b><small>${x.desc}</small></span><span class="meta">${x.type === 'lab' ? 'Lab' : 'Guide'} · ${x.mins} min</span></a>`).join('')}</div>` : ''}`);
root.removeAttribute('data-loading');
if (g.flow) DCC.flow($('#flow'), { nodes: g.flow.nodes, steps: g.flow.steps.map(s => ({ from: s[0], to: s[1], tag: s[2], kind: s[3] || 'req', title: s[4], body: s[5] })) });
// scrolling to the end only counts as seen; the guide is passed by finishing its check
const finish = () => { $('#tnav').innerHTML = DCC.trackNav(id); };
if (g.quiz) DCC.quiz($('#quiz'), { shuffle: true, label: 'Question', items: g.quiz.map(q => ({ title: t(q[0]), opts: q[1].map((o, i) => ({ t: t(o), ok: i === 0 })), explain: q[2] ? `<p>${t(q[2])}</p>` : '' })),
  onEnd(s, n, again) { $('#quiz').innerHTML = `<div style="text-align:center"><h3 class="h3">${s} of ${n} <em>right</em>.</h3><div class="row" style="justify-content:center;margin-top:14px"><button class="btn btn--outline" id="again">↻ Again</button></div></div>`; $('#again').onclick = again; DCC.playSuccess(); DCC.markRead(id); finish(); } });
$('#tnav').innerHTML = DCC.trackNav(id);
new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { g.quiz ? DCC.markSeen(id) : DCC.markRead(id); finish(); o.disconnect(); } }), { threshold: 1 }).observe($('.endmark'));
DCC.fillAll(); DCC.observe();
if (location.hash) { const h = document.getElementById(location.hash.slice(1)); h && h.scrollIntoView(); }
}
