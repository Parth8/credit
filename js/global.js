// ============================================================
// DECODING CREDIT CARDS: Engine v4  (window.DCC)
// region lens · earned progress · recall · page chrome · shared interactions
// ============================================================
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  // own-property lookup: ids arrive from URLs and localStorage, so 'constructor' or '__proto__' must miss
  const own = (o, k) => typeof k === 'string' && Object.hasOwn(o, k) ? o[k] : undefined;
  const plain = v => v !== null && typeof v === 'object' && !Array.isArray(v);
  const REG = window.DCC_REGIONS;
  const CAT = window.DCC_CATALOG || { domains: {}, guides: {}, tracks: {}, labDomain: {} };
  const isId = s => /^ch\d+$/.test(s) ? +s.slice(2) >= 1 && +s.slice(2) <= CH.length : !!own(CAT.guides, s);
  const rcptKey = k => typeof k === 'string' && (/^home:[\w-]{1,24}$/.test(k) || (k.startsWith('ch') && isId(k)));
  // one validator per stored key: returns the clean value, or undefined to reject. Also guards progress import.
  const ints = (lo, hi) => v => Array.isArray(v) && v.length < 500 && v.every(n => Number.isInteger(n) && n >= lo && n <= hi) ? [...new Set(v)] : undefined;
  const ids = ok => v => Array.isArray(v) && v.length < 2000 && v.every(s => typeof s === 'string') ? [...new Set(v.filter(ok))] : undefined;
  const map = (ok, val) => v => plain(v) && Object.keys(v).length < 1000 && Object.values(v).every(val) ? Object.fromEntries(Object.entries(v).filter(([k]) => ok(k))) : undefined;
  const short = n => s => typeof s === 'string' && s.length <= n;
  const VALID = {
    region: v => own(REG, v) ? v : undefined,
    done: v => ints(1, CH.length)(v),
    read: ids(s => !!own(CAT.guides, s)),
    seen: ids(isId),
    recall: map(isId, e => Array.isArray(e) && e.length === 2 && Number.isInteger(e[0]) && e[0] >= 0 && e[0] <= 3 && Number.isInteger(e[1]) && e[1] >= 0 && e[1] < 1e6),
    track: v => v === null || own(CAT.tracks, v) ? v : undefined,
    receipt: v => Array.isArray(v) && v.length <= 60 ? [...new Map(v.filter(e => plain(e) && rcptKey(e.k) && short(90)(e.t) && short(24)(e.a)).map(e => [e.k, { k: e.k, t: e.t, a: e.a }])).values()] : undefined,
    lastPass: v => typeof v === 'string' && isId(v) ? v : undefined,
    switches: ints(0, 99), pledge: ints(0, 99),
    audit: map(short(20), short(20)),
    name: v => short(80)(v) ? v : undefined,
    mute: v => typeof v === 'boolean' ? v : undefined
  };
  const store = {
    // corrupt or tampered values fall back to the default
    get(k, d) { try { const v = JSON.parse(localStorage.getItem('dcc.' + k)); return (v === null ? undefined : own(VALID, k) ? VALID[k](v) : v) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem('dcc.' + k, JSON.stringify(v)); } catch { /* private mode */ } }
  };

  // ---------- icons ----------
  const ICONS = window.DCC_ICONS || {};
  const svg = (name, cls) => `<svg class="ico ${cls || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;
  // accepts an icon name or a known emoji; anything else is returned as is
  const icon = (name, cls) => { const n = own(ICONS, name) ? name : own(window.DCC_ICON_OF || {}, name); return n ? svg(n, cls) : name; };
  icon.of = e => icon(e);

  // ---------- chapters ----------
  const CH = [
    ['01-the-handshake', 'The Handshake', 'Tap a card. Watch a transaction happen. Meet the five players who get paid every time.', 5],
    ['02-getting-a-card', 'Getting a Card', 'Fill in an application and watch the lender’s model decide, and see which answers moved it.', 6],
    ['03-the-anatomy', 'The Anatomy of a Card', 'Poke every chip, stripe and digit. Learn what each part does and why it is still there.', 5],
    ['04-types-of-cards', 'Types of Cards', 'Secured, charge, prepaid, co-branded, business. Match six people to the card that fits them.', 6],
    ['05-the-billing-cycle', 'The Billing Cycle', 'Move a purchase around the calendar and see how many interest-free days it earns.', 6],
    ['06-the-trap', 'The Minimum Payment Trap', 'A live debt simulator. Drag the sliders and watch the minimum payment eat a decade.', 7],
    ['07-fees', 'Every Fee Explained', 'Trigger each fee yourself and watch exactly when and how it lands on the statement.', 9],
    ['08-the-score', 'Your Credit Score', 'Change your habits and watch the score react. See which factors really move it.', 7],
    ['09-rewards', 'The Rewards Game', 'Six purchases, six cards. Pick the one that pays best, and see what it really cost.', 7],
    ['10-fraud', 'Spot the Fraud', 'Six scams that are running right now. Decide what to do before you see the answer.', 8],
    ['11-fraud-defense', 'Your Defence System', 'The invisible layers that guard every payment, and the switches you control yourself.', 6],
    ['12-disputes', 'Disputes & Chargebacks', 'Something went wrong. Walk the exact steps that get your money back.', 6],
    ['13-international', 'Going International', 'Plan a trip, choose how to pay, and see what the “pay in your own currency” button costs.', 6],
    ['14-management', 'Managing Like a Pro', 'Six months of real life. Every decision moves your score and your savings.', 8],
    ['15-protections', 'Hidden Protections', 'The cover that comes with your card that most people never claim.', 5],
    ['16-customer-service', 'Talking to Your Bank', 'Practise the call. Learn the words that get a fee reversed or a complaint escalated.', 6],
    ['17-alternatives', 'Cards vs Everything Else', 'Instant bank payments, debit, pay-later, wallets. Pick the right tool for each job.', 6],
    ['18-taxes', 'Taxes & Your Card', 'Where tax quietly touches your card, and the myths that are simply wrong.', 5],
    ['19-students', 'Your First Card, Right', 'A five-step playbook for a first card, with commitments you tick off yourself.', 6],
    ['20-relationship', 'Your Relationship With Money', 'Six ways a card bends your judgement, and the fix for each.', 6],
    ['21-future', 'What’s Coming Next', 'Wallets, pay-by-bank, stablecoins and AI agents that shop for you.', 6],
    ['22-graduation', 'Graduation', 'Twelve questions across Part I. Earn the diploma, then go under the hood.', 10],
    // ---- Part II · Inside the machine ----
    ['23-the-message', 'Anatomy of an Authorisation', 'Open the message your card sends. Then sit in the issuer’s chair and approve or decline six of them.', 8],
    ['24-transaction-lifecycle', 'The Life of a Transaction', 'Holds, captures, reversals and refunds. Run a fuel pump, a hotel and a refund and watch three ledgers move.', 8],
    ['25-clearing-settlement', 'Clearing & Settlement', 'Four banks, a day of payments. Net them yourself and see why the money moves once, not a thousand times.', 7],
    ['26-interchange', 'Interchange & the Price of a Payment', 'Build a transaction and watch its price change with the card, the channel and the country.', 8],
    ['27-acquiring', 'The Acquiring Stack', 'Gateway, processor, acquirer, payment facilitator. Wire up three businesses and see who does what.', 7],
    ['28-tokens-3ds', 'Tokens, Wallets & 3-D Secure', 'Put a card in a phone, tap it, and pass a 3-D Secure check: one message at a time.', 8],
    ['29-fraud-engine', 'Build a Fraud Engine', 'Set the rules and the score threshold on a live stream of payments. Stop the fraud without declining your customers.', 8],
    ['30-chargeback-machine', 'The Chargeback Machine', 'Play the merchant. Fight or fold through every stage of a dispute and count what it costs.', 7],
    ['31-issuer-economics', 'Inside the Issuer', 'Run a card business. Set the rates, rewards and risk, and find out which customers pay for everyone else.', 9],
    // ---- Part III · Money beyond cards ----
    ['32-send-money', 'Send Money Five Ways', 'Race the same payment down five rails. See which arrives first, what it costs, and which one you can take back.', 7],
    ['33-correspondent-chain', 'The Correspondent Chain', 'Send money abroad through a chain of banks and watch fees, exchange margins and delays eat into it.', 7],
    ['34-build-a-ledger', 'Build a Ledger', 'Post deposits, transfers, fees and loans yourself. Then watch a retry bug break the books.', 8],
    ['35-assemble-a-bank', 'Assemble a Bank', 'Launch a credit card by choosing the BIAN service domains each step of the journey needs.', 7],
    ['36-dispute-desk', 'The Dispute Desk', 'Sit in the bank’s dispute team. Six cases, a regulatory clock, and rules that decide who gets the money.', 8],
    ['37-money-back', 'Get Your Money Back', 'Pick how you paid and what went wrong. See exactly what protection you have, the deadline, and what to do first.', 7]
  ].map(([slug, title, desc, mins], i) => ({ n: i + 1, slug, title, desc, mins, roman: roman(i + 1), part: i < 22 ? 1 : i < 31 ? 2 : 3 }));
  const PARTS = { 1: 'Part I · Your card', 2: 'Part II · Inside the machine', 3: 'Part III · Money beyond cards' };
  function roman(n) { const m = [[40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]; let s = ''; for (const [v, r] of m) while (n >= v) { s += r; n -= v; } return s; }

  const chN = parseInt(document.body.dataset.ch || '0', 10);
  const base = document.body.dataset.base || (chN ? '../' : '');
  const href = c => `${base}chapters/${c.slug}.html`;

  // ---------- region ----------
  function guessRegion() {
    let tz = '';
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { /* ignore */ }
    if (/^Asia\/(Kolkata|Calcutta)/.test(tz)) return 'in';
    if (/^(Australia|Pacific\/Auckland)/.test(tz)) return 'au';
    if (/^(Europe|Africa)|Asia\/(Dubai|Riyadh|Qatar)/.test(tz)) return 'uk';
    if (/^America/.test(tz)) return 'us';
    return 'in';
  }
  const urlR = new URLSearchParams(location.search).get('r');
  let stored = store.get('region', null);
  let guessed = false;
  let rid = own(REG, urlR) ? urlR : own(REG, stored) ? stored : (guessed = true, guessRegion());
  if (own(REG, urlR)) {
    store.set('region', urlR);
    // saved, so drop it from the address: going back to this page must not undo a later change of region
    if (store.get('region') === urlR) { const u = new URL(location.href); u.searchParams.delete('r'); history.replaceState(history.state, '', u); }
  }
  const R = REG[rid];
  document.documentElement.dataset.edition = rid;

  const nf = new Intl.NumberFormat(R.locale, { maximumFractionDigits: 0 });
  const nf2 = new Intl.NumberFormat(R.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const money = (n, dec) => { const s = (dec ? nf2 : nf).format(Math.abs(n)); return (n < 0 && /[1-9∞]/.test(s) ? '−' : '') + R.cur + s; };
  const num = n => nf.format(n);
  // {issuer} → region value, {$debt} → formatted amount from R.a
  const t = s => String(s).replace(/\{(\$?)([a-zA-Z_]+)\}/g, (m, d, k) => d ? (Object.hasOwn(R.a, k) ? money(R.a[k]) : m) : (Object.hasOwn(R, k) ? R[k] : m));
  const pick = v => (v && typeof v === 'object' && !Array.isArray(v) && ('in' in v || 'us' in v || 'uk' in v || 'au' in v)) ? (v[rid] ?? (rid === 'in' ? v.in : v.us) ?? v.in ?? v.us) : v;
  function setRegion(id) {
    if (!own(REG, id)) return;
    store.set('region', id);
    const u = new URL(location.href); u.searchParams.delete('r');
    if (id === rid) { closeSheets(); return; }
    // the same address with a #hash would only scroll, not reload
    u.href === location.href ? location.reload() : location.replace(u.href);
  }
  function localize(root = document.body) {
    $$('[data-r]', root).forEach(el => { if (!el.dataset.r.split(/\s+/).includes(rid)) el.remove(); });
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const hits = [];
    while (w.nextNode()) { const p = w.currentNode.parentNode; if (p && !/^(SCRIPT|STYLE)$/.test(p.nodeName) && w.currentNode.nodeValue.includes('{')) hits.push(w.currentNode); }
    hits.forEach(nd => { nd.nodeValue = t(nd.nodeValue); });
  }

  // ---------- progress: seen < passed (lab number in done, guide id in read) < kept (recalled later) ----------
  const doneSet = new Set(store.get('done', [])), readSet = new Set(store.get('read', [])), seenSet = new Set(store.get('seen', []));
  let memory = store.get('recall', {});
  const isDone = n => doneSet.has(n);
  const itemDone = id => /^ch\d+$/.test(id) ? doneSet.has(+id.slice(2)) : readSet.has(id);
  const state = id => itemDone(id) ? (own(memory, id)?.[0] >= 2 ? 'kept' : 'passed') : seenSet.has(id) ? 'seen' : 'new';
  const markSeen = id => { if (isId(id) && !seenSet.has(id)) { seenSet.add(id); store.set('seen', [...seenSet]); } };
  function markRead(id) { markSeen(id); if (readSet.has(id)) return; readSet.add(id); store.set('read', [...readSet]); store.set('lastPass', id); }
  function pass(n) {
    if (doneSet.has(n)) return;
    doneSet.add(n); store.set('done', [...doneSet]); markSeen('ch' + n); store.set('lastPass', 'ch' + n);
    $$(`.toc a[data-n="${n}"]`).forEach(a => a.classList.add('done'));
  }

  // ---------- receipt: what the learner chose and found; t and a are plain text, so render with textContent ----------
  const receipt = {
    get: () => store.get('receipt', []),
    add(k, t, a = '') {
      if (!rcptKey(k)) return;
      const list = receipt.get(), e = { k, t: String(t).slice(0, 90), a: String(a).slice(0, 24) }, i = list.findIndex(x => x.k === k);
      if (i < 0) list.push(e); else list[i] = e;
      store.set('receipt', list.slice(-60));
    }
  };

  // the page's public address, without the region or anything else that belongs to this visitor
  const share = async () => {
    const url = $('link[rel=canonical]')?.href || location.origin + location.pathname, title = document.title.split(' | ')[0];
    try {
      if (navigator.share) await navigator.share({ title, url });
      else { await navigator.clipboard.writeText(url); toast('Link copied'); }
    } catch (e) { if (e.name !== 'AbortError') toast(url.replace('https://', '')); }
  };

  // ---------- catalog: labs + guides, tracks ----------
  const item = id => {
    if (/^ch\d+$/.test(id)) { const c = CH[+id.slice(2) - 1]; return c && { id, type: 'lab', title: c.title, desc: c.desc, mins: c.mins, domain: CAT.labDomain[c.n], href: href(c), n: c.n }; }
    const g = own(CAT.guides, id); return g && { id, type: 'guide', title: g[0], domain: g[1], mins: g[2], desc: g[3], href: `${base}guides/${id}.html` };
  };
  // search rank, 0 for no match: whole words beat word starts beat mid-word hits (which short words never get, so "ach" does not find "each"); name beats text
  const at = (s, w) => { let best = 0; for (let i = s.indexOf(w); i >= 0; i = s.indexOf(w, i + 1)) best = Math.max(best, i && /[a-z0-9]/.test(s[i - 1]) ? +(w.length > 3) : /[a-z0-9]/.test(s[i + w.length] || ' ') ? 2 : 3); return best; };
  const rank = (words, name, text) => { let sum = 0; for (const w of words) { const n = 4 * at(name.toLowerCase(), w) || at(text.toLowerCase(), w); if (!n) return 0; sum += n; } return sum; };
  const allItems = () => [...CH.map(c => item('ch' + c.n)), ...Object.keys(CAT.guides).map(item)];
  const track = id => { const t = own(CAT.tracks, id); return t && { id, icon: t[0], title: t[1], who: t[2], items: t[3].map(item).filter(Boolean) }; };
  const setTrack = id => store.set('track', id || null);
  // "next in track" block for the bottom of a lab or guide
  function trackNav(curId) {
    const tr = track(store.get('track', null)); if (!tr) return '';
    const i = tr.items.findIndex(x => x.id === curId); if (i < 0) return '';
    const nx = tr.items[i + 1], done = tr.items.filter(x => itemDone(x.id)).length;
    return `<div class="track-next"><div><span class="mono">${icon(tr.icon)} TRACK · ${tr.title.toUpperCase()} · STEP ${i + 1} OF ${tr.items.length}</span><div class="meter"><i style="width:${done / tr.items.length * 100}%"></i></div></div>
      <div class="row">${nx ? `<a class="btn btn--primary" href="${nx.href}">Next: ${nx.title} →</a><a class="btn btn--ghost btn--sm" href="${base}tracks.html?t=${tr.id}">Track overview</a>` : `<a class="btn btn--primary" href="${base}tracks.html?t=${tr.id}">${done === tr.items.length ? 'Track complete ✓' : `Last step: see what is left →`}</a>`}</div></div>`;
  }

  // ---------- spaced recall ----------
  const BOXES = [1, 3, 7, 21];
  const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5); };
  const loads = {};
  const load = src => loads[src] || (loads[src] = new Promise((ok, no) => { const s = document.createElement('script'); s.src = base + src; s.onload = ok; s.onerror = () => { delete loads[src]; no(new Error('Could not load ' + src)); }; document.head.appendChild(s); }));
  const shuffled = a => { for (let k = a.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [a[k], a[j]] = [a[j], a[k]]; } return a; };
  async function bank() {
    await Promise.all(['kb/recall-guides.js', 'kb/recall-labs.js'].map(load));
    return (window.DCC_RECALL || []).filter(r => item(r[0])).map(([id, q, opts, why]) => {
      const it = item(id);
      return { id, q: t(pick(q)), opts: shuffled(pick(opts).map((o, i) => ({ t: t(o), ok: i === 0 }))), why: t(pick(why)), title: it.title, href: it.href, domain: it.domain };
    });
  }
  // further off than the longest gap means the device clock was wrong when it was saved: treat it as due
  const waiting = (e, day) => !!e && e[1] > day && e[1] <= day + BOXES[3];
  async function due() {
    const day = today(), pool = (await bank()).filter(x => itemDone(x.id) && !waiting(own(memory, x.id), day));
    pool.sort((a, b) => (own(memory, a.id)?.[1] ?? 1e6) - (own(memory, b.id)?.[1] ?? 1e6));
    const out = [], used = {};
    while (out.length < 5 && pool.length) { // oldest first, spread across subjects
      const least = Math.min(...pool.map(x => used[x.domain] || 0)), k = pool.findIndex(x => (used[x.domain] || 0) === least), [x] = pool.splice(k, 1);
      used[x.domain] = least + 1; out.push(x);
    }
    return out;
  }
  function answer(id, ok) {
    if (!isId(id)) return null;
    const day = today(), prev = own(memory, id);
    // a right answer before the due day changes nothing, so a box cannot be farmed
    if (!(ok && waiting(prev, day))) { const box = ok ? Math.min((prev ? prev[0] : 0) + 1, 3) : 0; memory = { ...memory, [id]: [box, day + BOXES[box]] }; store.set('recall', memory); }
    return { box: memory[id][0], days: memory[id][1] - day };
  }
  const stats = () => { const all = Object.values(memory), day = today(), later = all.filter(e => waiting(e, day)).map(e => e[1] - day); return { asked: all.length, kept: all.filter(e => e[0] >= 2).length, boxes: BOXES.map((_, i) => all.filter(e => e[0] === i).length), nextDays: later.length ? Math.min(...later) : null }; };
  const recall = { bank, due, answer, stats };

  // ---------- export / import / reset ----------
  const KEYS = Object.keys(VALID), PROGRESS = ['done', 'read', 'seen', 'recall', 'track', 'switches', 'pledge', 'audit', 'name', 'receipt', 'lastPass'];
  function reload() { [[doneSet, 'done'], [readSet, 'read'], [seenSet, 'seen']].forEach(([set, k]) => { set.clear(); store.get(k, []).forEach(x => set.add(x)); }); memory = store.get('recall', {}); }
  // another tab, or a page kept alive by the back button, must not write old progress over new
  const sync = () => { reload(); dispatchEvent(new Event('dccsync')); };
  addEventListener('storage', e => { if (!e.key || PROGRESS.includes(e.key.slice(4))) sync(); });
  addEventListener('pageshow', e => { if (!e.persisted) return; if (store.get('region', rid) !== rid) location.reload(); else sync(); });
  function exportProgress() {
    const data = {};
    KEYS.forEach(k => { const v = store.get(k); if (v !== undefined) data[k] = v; });
    const file = { app: 'decoding-credit-cards', v: 1, data }, a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(file)], { type: 'application/json' }));
    a.download = 'decoding-cards-progress.json'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    return file;
  }
  // replaces progress with the file's; rejects the whole file if anything in it is malformed
  async function importProgress(file) {
    const bad = () => { throw new Error('That file is not a progress export from this site.'); };
    if (!file || file.size > 2e5) bad();
    let o; try { o = JSON.parse(await file.text()); } catch { bad(); }
    if (!plain(o) || o.app !== 'decoding-credit-cards' || o.v !== 1 || !plain(o.data)) bad();
    const clean = Object.entries(o.data).map(([k, v]) => { const c = own(VALID, k) && VALID[k](v); if (!own(VALID, k) || c === undefined) bad(); return [k, c]; });
    resetProgress(); clean.forEach(([k, v]) => store.set(k, v)); reload();
  }
  function resetProgress() { try { PROGRESS.forEach(k => localStorage.removeItem('dcc.' + k)); } catch { /* private mode */ } reload(); }

  // ---------- payoff: one month-by-month calculation for lab 06, home and toolbox ----------
  // mode 'min' | 'fixed' | 'full'; opts { apr, fixed, minPct, minFloor, tax, fresh }
  // fresh: a first bill of new purchases, so no interest has been charged yet. cap: still owing after 60 years
  function payoff(balance, mode = 'min', { apr = R.apr, fixed = 0, minPct = R.minPct, minFloor = R.minFloor, tax = R.feeTax, fresh = false } = {}) {
    if (mode === 'full') return { months: 1, interest: 0, first: balance, total: balance, series: [balance, 0] };
    const r = apr / 1200; let bal = balance, interest = 0, months = 0, first = 0; const series = [balance];
    while (bal > .5 && months < 720) {
      const i = fresh && !months ? 0 : bal * r * (1 + tax);
      const pay = mode === 'min' ? Math.min(bal + i, Math.max(minFloor, rid === 'au' ? bal * minPct / 100 : bal * minPct / 100 + i)) : Math.min(fixed, bal + i);
      if (!months) first = pay;
      if (pay <= i + .01) return { never: true, months: Infinity, interest: i, first: pay, series: [] };
      interest += i; bal += i - pay; months++; series.push(Math.max(bal, 0));
    }
    return { months, interest, first, total: balance + interest, series, cap: bal > .5 };
  }

  // ---------- sound + haptics ----------
  let muted = store.get('mute', false), actx;
  function tone(freqs, vol, len) {
    if (muted) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      freqs.forEach((f, i) => {
        const o = actx.createOscillator(), g = actx.createGain(), at = actx.currentTime + i * .08;
        o.connect(g); g.connect(actx.destination); o.frequency.value = f;
        g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + .015); g.gain.exponentialRampToValueAtTime(.001, at + len);
        o.start(at); o.stop(at + len + .05);
      });
    } catch { /* no audio */ }
  }
  const buzz = p => { if (!muted && navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) try { navigator.vibrate(p); } catch { /* ignore */ } };
  const playClick = () => { tone([620], .035, .07); buzz(8); };
  const playSuccess = () => { tone([523, 659, 784], .05, .25); buzz([12, 40, 18]); };
  const playError = () => { tone([220, 180], .04, .16); buzz(30); };

  // ---------- effects ----------
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function burstConfetti(x = innerWidth / 2, y = innerHeight / 2, count = 26) {
    if (calm) return;
    const colors = ['#2563EB', '#EA580C', '#16A34A', '#A34A07', '#C81E1E'];
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'confetti'; p.style.cssText = `left:${x}px;top:${y}px;background:${colors[i % 5]}`;
      document.body.appendChild(p);
      const a = (Math.PI * 2 * i) / count + Math.random() * .5, v = 90 + Math.random() * 220;
      p.animate([{ transform: 'translate(0,0) rotate(0)', opacity: 1 },
        { transform: `translate(${Math.cos(a) * v}px,${Math.sin(a) * v + 180}px) rotate(${Math.random() > .5 ? 720 : -720}deg)`, opacity: 0 }],
        { duration: 1100 + Math.random() * 700, easing: 'cubic-bezier(.25,.46,.45,.94)' }).onfinish = () => p.remove();
    }
  }
  const counting = new WeakMap(); // the newest count wins, and text set by the page is never overwritten
  function animateNumber(el, to, { from = 0, dur = 900, fmt = v => num(Math.round(v)) } = {}) {
    const id = {}; counting.set(el, id);
    if (calm) { el.textContent = fmt(to); return; }
    const s = performance.now(); let wrote = null;
    (function tick(now) {
      if (counting.get(el) !== id || (wrote !== null && el.textContent !== wrote)) return;
      const p = Math.max(0, Math.min((now - s) / dur, 1)), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(from + (to - from) * e); wrote = el.textContent;
      if (p < 1) requestAnimationFrame(tick);
    })(s);
  }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } }), { threshold: 0, rootMargin: '0px 0px -10% 0px' });
  const observe = (root = document) => $$('.reveal:not(.visible)', root).forEach(el => io.observe(el));
  // slider fill + card tilt, delegated so injected markup works too
  const fill = el => el.style.setProperty('--fill', ((el.value - el.min) / (el.max - el.min) * 100) + '%');
  document.addEventListener('input', e => { if (e.target.type === 'range') fill(e.target); });
  const fillAll = (root = document) => $$('input[type=range]', root).forEach(fill);
  if (matchMedia('(hover: hover)').matches && !calm) {
    document.addEventListener('pointermove', e => {
      const c = e.target.closest && e.target.closest('.cc[data-tilt]'); if (!c) return;
      const b = c.getBoundingClientRect(), px = (e.clientX - b.left) / b.width, py = (e.clientY - b.top) / b.height;
      c.style.setProperty('--ry', (px - .5) * 16 + 'deg'); c.style.setProperty('--rx', (.5 - py) * 12 + 'deg');
      c.style.setProperty('--mx', px * 100 + '%'); c.style.setProperty('--my', py * 100 + '%');
    });
    document.addEventListener('pointerout', e => { const c = e.target.closest && e.target.closest('.cc[data-tilt]'); if (c && !c.contains(e.relatedTarget)) { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); } });
  }

  // ---------- chrome ----------
  let picker, drawer, lastFocus;
  // native dialog: focus trap and Escape come free; focus goes back to the opener on close
  function sheet(cls, title, body) {
    const s = document.createElement('dialog');
    s.className = 'sheet ' + cls; s.setAttribute('aria-label', title);
    s.innerHTML = `<div class="sheet-head"><b>${title}</b><button class="nav-btn" data-close aria-label="Close">✕</button></div>${body}`;
    s.addEventListener('close', () => { if (lastFocus && !$('dialog[open]')) { lastFocus.focus({ preventScroll: true }); lastFocus = null; } });
    document.body.appendChild(s); return s;
  }
  const closeSheets = () => $$('dialog.sheet[open]').forEach(s => s.close());
  function openSheet(s) { const from = lastFocus || document.activeElement; closeSheets(); lastFocus = from; s.showModal(); }
  const openRegions = () => openSheet(picker), openChapters = () => openSheet(drawer);
  const tocHtml = () => `<nav class="toc" aria-label="All labs">${CH.map(c => `${c.n === 1 || CH[c.n - 2].part !== c.part ? `<div class="toc-part">${PARTS[c.part]}</div>` : ''}<a href="${href(c)}" data-n="${c.n}" class="${c.n === chN ? 'here' : ''} ${state('ch' + c.n) === 'new' ? '' : isDone(c.n) ? 'done' : 'seen'}"><span class="n">${c.roman}</span><span class="t">${c.title}</span><span class="s">✓</span></a>`).join('')}</nav>`;

  function toast(html, ms = 7000) {
    const el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); el.innerHTML = html;
    document.body.appendChild(el); requestAnimationFrame(() => el.classList.add('show'));
    const kill = () => { el.classList.remove('show'); setTimeout(() => el.remove(), 500); };
    setTimeout(kill, ms); el.addEventListener('click', kill); return el;
  }

  const soundHtml = () => `${icon(muted ? 'mute' : 'sound')}<span>Sound ${muted ? 'off' : 'on'}</span>`;
  const LINKS = [['index.html', 'card', 'Home'], ['library.html', 'book', 'Library'], ['map.html', 'map', 'Map'], ['toolbox.html', 'tools', 'Toolbox'], ['letters.html', 'letter', 'Letters'], ['tracks.html', 'rails', 'Tracks'], ['glossary.html', 'search', 'Glossary']];

  function buildChrome() {
    const main = $('main');
    if (main) { main.id = main.id || 'main'; main.tabIndex = -1; }
    const nav = document.createElement('header');
    nav.className = 'nav';
    nav.innerHTML = `<a class="nav-brand" href="${base}index.html" aria-label="Decoding Credit Cards, home">Decoding<i> · Credit Cards</i> <span>※</span></a>
      <div class="nav-actions">
        <button class="nav-btn region" data-open="regions" aria-label="Region: ${R.name}. Change">${icon('globe')}<span>${R.label}</span></button>
        ${[['library.html', 'book', 'Library'], ['map.html', 'map', 'Map'], ['toolbox.html', 'tools', 'Toolbox']].map(([u, i, l]) => `<a class="nav-btn nav-wide" href="${base}${u}">${icon(i)}<span>${l}</span></a>`).join('')}
        <button class="nav-btn" data-open="chapters" aria-label="Menu">${icon('menu')}<span class="lbl">Menu</span></button>
      </div>`;
    document.body.prepend(nav);
    const line = document.createElement('div'); line.className = 'progress-line'; document.body.prepend(line);
    if (main) document.body.insertAdjacentHTML('afterbegin', `<a class="skip" href="#${main.id}">Skip to content</a>`);
    addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', scrollY > 24);
      const max = document.documentElement.scrollHeight - innerHeight;
      line.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    }, { passive: true });

    picker = sheet('picker', 'Choose your edition', `<div class="region-grid">${Object.values(REG).map(r =>
      `<button class="region-opt ${r.id === rid ? 'on' : ''}" data-region="${r.id}" aria-pressed="${r.id === rid}"><b>${r.name}</b><small>${r.sub}</small></button>`).join('')}</div>
      <p class="small muted sheet-note">Every example, amount, law and regulator on the site switches to the edition you pick.</p>`);
    drawer = sheet('drawer', 'Menu', `<nav class="menu-links" aria-label="Tools">${LINKS.map(([u, i, l]) => `<a href="${base}${u}">${icon(i)}<span>${l}</span></a>`).join('')}<button data-mute aria-pressed="${muted}">${soundHtml()}</button></nav>` + tocHtml());
    drawer.addEventListener('click', e => { if (e.target.closest('a')) drawer.close(); });

    document.addEventListener('click', e => {
      if (e.target.matches('dialog.sheet')) return e.target.close(); // the backdrop
      const b = e.target.closest('[data-open],[data-close],button[data-region],[data-mute],[data-share]');
      if (!b) return;
      if (b.dataset.open === 'regions') openRegions();
      else if (b.dataset.open === 'chapters') openChapters();
      else if ('close' in b.dataset) closeSheets();
      else if ('share' in b.dataset) share();
      else if (b.dataset.region) setRegion(b.dataset.region);
      else if ('mute' in b.dataset) { muted = !muted; store.set('mute', muted); $$('[data-mute]').forEach(x => { x.innerHTML = soundHtml(); x.setAttribute('aria-pressed', muted); }); if (!muted) playClick(); }
    });

    const foot = document.createElement('footer');
    foot.className = 'footer';
    foot.innerHTML = `<div class="footer-brand">Decoding · Credit Cards <span>※</span></div>
      <p>No tracking · No ads · No card recommendations · Free forever</p>
      <p>${R.name} edition · figures checked ${R.asOf}. General education, not financial advice: rules and rates change, so confirm with your issuer.</p>
      <div class="hand">Built with love, coffee (and Claude) by <a href="https://parth8.github.io/portfolio/" target="_blank" rel="noopener">Parth</a></div>
      <div class="footer-links"><button data-share>Share this page ↗</button><a href="https://linkedin.com/in/aggarwalparth" target="_blank" rel="noopener">LinkedIn ↗</a><a href="https://parth8.github.io/portfolio/" target="_blank" rel="noopener">Portfolio ↗</a><a href="https://parthaggarwal8.medium.com/" target="_blank" rel="noopener">Medium ↗</a></div>`;
    document.body.appendChild(foot);

    // .on is how every page marks a chosen toggle; mirror it for screen readers
    const press = () => $$('.seg button, button.tile, .filters button').forEach(b => {
      if (b.hasAttribute('aria-expanded') || !(b.hasAttribute('aria-pressed') || b.parentElement.querySelector(':scope > .on'))) return;
      const v = String(b.classList.contains('on'));
      if (b.getAttribute('aria-pressed') !== v) b.setAttribute('aria-pressed', v);
    });
    new MutationObserver(press).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });

    const link = document.createElement('link'); link.rel = 'manifest'; link.href = base + 'manifest.webmanifest'; document.head.appendChild(link);
    if (location.protocol === 'https:' && navigator.serviceWorker) navigator.serviceWorker.register(base + 'sw.js').catch(() => { /* offline copy is optional */ });

    if (chN) buildChapter();
    if (guessed) { store.set('region', rid); setTimeout(() => toast(`Showing the ${R.name} edition <button data-open="regions">Change</button>`), 900); }
  }

  // ---------- earning a lab: reach the checkpoint AND do the work ----------
  let cp, worked = false, reached = false, onScreen = false, stamped = false, outcome = '';
  function markDone(n = chN) {
    if (!n) return;
    if (n !== chN || !cp) return pass(n);
    worked = true;
    if (!doneSet.has(n)) { pass(n); cp.dataset.fresh = ''; } // saved at once, even if the checkpoint is never reached
    settle();
  }
  function result(s) { outcome = String(s); if (chN) receipt.add('ch' + chN, outcome); const el = $('.cp-result'); if (el) el.textContent = outcome; }
  function settle() {
    if (!reached) return;
    const had = doneSet.has(chN);
    if (worked && !had) { pass(chN); if (onScreen) stamp(true); else cp.dataset.fresh = ''; }
    else if (had) { if (!stamped && onScreen) stamp('fresh' in cp.dataset); }
    else if (!$('.cp-todo', cp)) $('.row', cp).insertAdjacentHTML('beforebegin', '<div class="cp-todo"><p><b>You’ve read it. Do the lab to earn it.</b></p><button class="btn btn--outline" data-cp-back>Back to the lab</button></div>');
  }
  function stampSvg(roman, label) {
    const a = 'M 22 80 A 58 58 0 0 1 138 80', b = 'M 14 80 A 66 66 0 0 0 146 80', seed = Math.ceil(Math.random() * 90);
    return `<svg class="stamp" viewBox="0 0 160 160" role="img" aria-label="${label}" style="--rot:${(Math.random() * 16 - 8).toFixed(1)}deg">
      <defs><filter id="ink" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="${seed}"/><feDisplacementMap in="SourceGraphic" scale="2.6"/></filter><path id="st-a" d="${a}"/><path id="st-b" d="${b}"/></defs>
      <g filter="url(#ink)" fill="currentColor"><g fill="none" stroke="currentColor"><circle cx="80" cy="80" r="76" stroke-width="3.5"/><circle cx="80" cy="80" r="71" stroke-width="1"/><circle cx="80" cy="80" r="46" stroke-width="1.5"/></g>
      <text class="stamp-ring"><textPath href="#st-a" startOffset="50%" text-anchor="middle">DECODING CARDS</textPath></text><text class="stamp-ring"><textPath href="#st-b" startOffset="50%" text-anchor="middle">★ PASSED ★</textPath></text>
      <text class="stamp-num" x="80" y="${roman.length > 4 ? 88 : 92}" text-anchor="middle" style="font-size:${roman.length > 4 ? 24 : 36}px">${roman}</text></g></svg>`;
  }
  function thud() {
    if (muted) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const o = actx.createOscillator(), g = actx.createGain(), at = actx.currentTime + .16;
      o.frequency.setValueAtTime(130, at); o.frequency.exponentialRampToValueAtTime(45, at + .16);
      g.gain.setValueAtTime(.22, at); g.gain.exponentialRampToValueAtTime(.001, at + .22);
      o.connect(g); g.connect(actx.destination); o.start(at); o.stop(at + .24);
      setTimeout(() => buzz(28), 160);
    } catch { /* no audio */ }
  }
  function stamp(fresh) {
    stamped = true;
    const c = CH[chN - 1];
    $('.cp-todo', cp)?.remove(); $('.cp-slot', cp)?.remove();
    cp.classList.add('earned'); if (fresh) cp.classList.add('press');
    cp.insertAdjacentHTML('afterbegin', `<div class="cp-moment">${stampSvg(c.roman, `Stamped: lab ${c.roman} passed`)}<p class="cp-result" aria-live="polite"></p></div>`);
    $('.cp-result', cp).textContent = outcome || (fresh ? `You did it. ${c.title} is yours.` : 'Already stamped. This one is yours.');
    if (fresh) { thud(); askRecall('ch' + chN); }
  }
  async function askRecall(id) {
    let q; try { q = (await bank()).find(x => x.id === id); } catch { return; }
    if (!q) return;
    $('.row', cp).insertAdjacentHTML('beforebegin', `<div class="cp-recall"><h4>One to remember</h4><p>${q.q}</p>${q.opts.map((o, k) => `<button class="opt" data-k="${k}"><b>${'ABC'[k]}</b><span>${o.t}</span></button>`).join('')}<div class="cp-why" aria-live="polite"></div></div>`);
    $('.cp-recall', cp).addEventListener('click', e => {
      const b = e.target.closest('.opt'); if (!b || b.classList.contains('locked')) return;
      const o = q.opts[+b.dataset.k], res = answer(id, o.ok);
      $$('.cp-recall .opt', cp).forEach((x, j) => { x.classList.add('locked', q.opts[j].ok ? 'right' : x === b ? 'wrong' : 'dim'); x.setAttribute('aria-disabled', 'true'); });
      o.ok ? playSuccess() : playError();
      $('.cp-why', cp).innerHTML = `<div class="fb ${o.ok ? 'good' : 'bad'}"><p>${q.why}</p><p class="mono">Comes back ${res.days === 1 ? 'tomorrow' : `in ${res.days} days`}.</p></div>`;
    });
  }
  // five different controls, used for real, also count as doing the lab
  function watchWork() {
    const touched = new Set(), goal = +document.body.dataset.goal || 5;
    const note = e => {
      if (!e.isTrusted || worked) return;
      const el = e.target.closest?.('button,input,select,textarea,summary,[role=button],[tabindex="0"]');
      if (!el || !el.closest('main') || el.closest('.checkpoint,.ch-nav,.track-next,[data-quiz]')) return;
      touched.add(el.id || `${el.className}|${el.getAttribute('aria-label') || el.textContent.slice(0, 40) || [...el.parentElement.children].indexOf(el)}`);
      if (touched.size >= goal) { if (reached) markDone(); else worked = true; }
    };
    document.addEventListener('click', note, true); document.addEventListener('input', note, true);
    document.addEventListener('flowend', () => markDone(), true);
  }

  function buildChapter() {
    const c = CH[chN - 1], prev = CH[chN - 2], next = CH[chN];
    const head = $('.ch-head');
    head && head.insertAdjacentHTML('afterbegin', `<div class="ch-meta"><b>Chapter ${c.roman}</b><span>${c.n} of ${CH.length} · ~${c.mins} min · ${R.label}</span></div>`);
    cp = $('.checkpoint');
    const wrap = $('main .wrap') || $('main');
    if (cp) {
      const tr = track(store.get('track', null)), i = tr ? tr.items.findIndex(x => x.id === 'ch' + chN) : -1, nx = i >= 0 && tr.items[i + 1];
      const [to, label] = nx ? [nx.href, `Next: ${nx.title}`] : next ? [`${next.slug}.html`, `Chapter ${next.roman}: ${next.title}`] : [`${base}map.html`, 'See your map'];
      cp.classList.add('reveal');
      cp.insertAdjacentHTML('afterbegin', `<div class="cp-slot" aria-hidden="true">${icon('stamp')}</div>`);
      cp.insertAdjacentHTML('beforeend', `<div class="row"><a class="btn btn--primary btn--lg" href="${to}">${label} →</a><a class="btn btn--ghost" href="${base}library.html?k=lab">All labs</a><button class="btn btn--ghost" data-share>Share</button></div>`);
      cp.addEventListener('click', e => { if (e.target.closest('[data-cp-back]')) ($('main .stage') || wrap).scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); });
      new IntersectionObserver(es => es.forEach(e => {
        onScreen = e.isIntersecting;
        if (onScreen) { reached = true; markSeen('ch' + chN); settle(); }
      }), { threshold: .2 }).observe(cp);
      watchWork();
    }
    wrap.insertAdjacentHTML('beforeend', trackNav('ch' + chN));
    wrap.insertAdjacentHTML('beforeend', `<nav class="ch-nav" aria-label="Chapter navigation">
      <a href="${prev ? prev.slug + '.html' : base + 'index.html'}"><small>← ${prev ? 'Previous' : 'Back'}</small><b>${prev ? prev.title : 'Home'}</b></a>
      ${next ? `<a href="${next.slug}.html"><small>Next →</small><b>${next.title}</b></a>` : ''}</nav>`);
    document.body.classList.add('has-bar');
    document.body.insertAdjacentHTML('beforeend', `<nav class="thumb-bar" aria-label="Previous and next lab">
      <a href="${prev ? prev.slug + '.html' : base + 'index.html'}">‹ ${prev ? 'Prev' : 'Home'}</a>
      <button data-open="chapters">${c.roman} · ${c.n}/${CH.length}</button>
      ${next ? `<a href="${next.slug}.html">Next ›</a>` : `<a href="${base}index.html">Home ›</a>`}</nav>`);
  }

  // after a tap: bring what it changed into view, moving the page only as far as needed
  const reveal = el => { if (el && el.isConnected) el.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' }); };

  // <div data-peek="Label" data-of="#value"> on a result panel: on a phone the value shows in a bar above
  // the thumb bar for as long as its section is on screen and the value itself is not
  function peek() {
    const panels = $$('[data-peek]'); if (!panels.length) return;
    const bar = document.createElement('button'); bar.className = 'peek'; bar.hidden = true; document.body.append(bar);
    let on = null, last = '', queued = false;
    const draw = () => {
      queued = false; const mid = innerHeight / 2, foot = innerHeight - 66; let up = false;
      on = panels.find(p => {
        const v = $(p.dataset.of), s = p.closest('.sec')?.getBoundingClientRect(), q = v?.getBoundingClientRect();
        if (!s || !q || !q.height || s.top > mid || s.bottom < mid) return false;
        up = q.bottom < 60; return up || q.top > foot;
      }) || null;
      bar.hidden = !on; if (!on) { last = ''; return; }
      const val = $(on.dataset.of).textContent.trim();
      if (val === last) { bar.lastChild.textContent = up ? '↑' : '↓'; return; }
      bar.innerHTML = '<span></span><b></b><span aria-hidden="true"></span>';
      bar.children[0].textContent = on.dataset.peek; bar.children[1].textContent = val; bar.children[2].textContent = up ? '↑' : '↓';
      if (last) { bar.classList.remove('tick'); void bar.offsetWidth; bar.classList.add('tick'); }
      last = val;
    };
    const later = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
    addEventListener('scroll', later, { passive: true }); addEventListener('resize', later);
    const mo = new MutationObserver(later); panels.forEach(p => mo.observe(p, { subtree: true, childList: true, characterData: true }));
    bar.addEventListener('click', () => { if (on) on.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }); });
    later();
  }

  // a second flow or quiz on the same element replaces the first: its listener and timer go
  const owners = new WeakMap();
  const own1 = el => { owners.get(el)?.abort(); const c = new AbortController(); owners.set(el, c); return c.signal; };

  // ---------- animated message flow ----------
  // nodes: [[icon, name, role]]; steps: [{ from, to, tag, kind, title, body, lit }]  kind: req | res | money | fail
  function flow(el, { nodes, steps, onStep, loop }) {
    let i = -1, timer = null; const signal = own1(el);
    const n = nodes.length, pos = k => (k + .5) / n * 100 + '%';
    el.classList.add('flow');
    el.innerHTML = `<div class="flow-track" style="--n:${n}"><div class="flow-line"></div><div class="flow-seg"></div><div class="flow-pkt"></div>
      ${nodes.map(([ic, nm, role]) => `<div class="flow-node"><i>${icon.of(ic)}</i><b>${nm}</b><small>${role || ''}</small></div>`).join('')}</div>
      <div class="flow-say panel" aria-live="polite"><span class="hand">press play ▶</span></div>
      <div class="row row--between flow-ctl"><span class="dots">${steps.map(() => '<i></i>').join('')}</span>
      <div class="row"><button class="btn btn--ghost btn--sm" data-f="back" disabled>← back</button><button class="btn btn--outline btn--sm" data-f="play">▶ play</button><button class="btn btn--primary btn--sm" data-f="next">next →</button></div></div>`;
    const pkt = $('.flow-pkt', el), seg = $('.flow-seg', el), nodesEl = $$('.flow-node', el);
    // positions are custom properties so CSS can run the track across (wide) or down (phone)
    const place = (e, k, v) => e.style.setProperty(k, v);
    const go = k => {
      if (k < 0 || k >= steps.length) return; i = k; const st = steps[k];
      place(seg, '--a', pos(Math.min(st.from, st.to))); place(seg, '--b', pos(Math.max(st.from, st.to))); seg.dataset.kind = st.kind || 'req';
      pkt.dataset.kind = st.kind || 'req'; pkt.textContent = st.tag || '';
      pkt.style.transition = 'none'; place(pkt, '--p', pos(st.from)); pkt.style.opacity = 1;
      requestAnimationFrame(() => requestAnimationFrame(() => { if (i !== k) return; pkt.style.transition = ''; place(pkt, '--p', pos(st.to)); }));
      nodesEl.forEach((x, j) => { x.classList.toggle('lit', (st.lit || [st.from, st.to]).includes(j)); x.classList.toggle('bad', st.kind === 'fail' && j === st.to); });
      $('.flow-say', el).innerHTML = `<div class="row" style="margin-bottom:6px"><span class="chip is-accent">${k + 1} / ${steps.length}</span><b class="h4">${st.title}</b></div><p class="small">${t(st.body)}</p>`;
      $$('.dots i', el).forEach((d, j) => d.className = j < k ? 'done' : j === k ? 'on' : '');
      $('[data-f=back]', el).disabled = k === 0; $('[data-f=next]', el).disabled = k === steps.length - 1 && !loop;
      st.kind === 'fail' ? playError() : st.kind === 'money' || k === steps.length - 1 ? playSuccess() : playClick();
      onStep && onStep(st, k); if (k === steps.length - 1) { stop(); el.dispatchEvent(new CustomEvent('flowend')); }
    };
    const stop = () => { clearInterval(timer); timer = null; $('[data-f=play]', el).textContent = '▶ play'; };
    el.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b) return; const f = b.dataset.f;
      if (f === 'next') { stop(); go(i + 1 >= steps.length ? 0 : i + 1); } else if (f === 'back') { stop(); go(i - 1); }
      // it waits while nobody can see it: another browser tab, or a hidden panel
      else if (timer) stop(); else { if (i >= steps.length - 1) i = -1; go(i + 1); if (i < steps.length - 1) { b.textContent = '❚❚ pause'; timer = setInterval(() => { if (!document.hidden && el.getClientRects().length) go(i + 1); }, calm ? 1200 : 2600); } } }, { signal });
    signal.addEventListener('abort', () => clearInterval(timer));
    return { go, reset() { stop(); i = -1; pkt.style.opacity = 0; place(seg, '--a', pos(0)); place(seg, '--b', pos(0)); nodesEl.forEach(x => x.classList.remove('lit', 'bad')); $$('.dots i', el).forEach(d => d.className = ''); $('.flow-say', el).innerHTML = '<span class="hand">press play ▶</span>'; $('[data-f=back]', el).disabled = true; $('[data-f=next]', el).disabled = false; } };
  }

  // a re-render that removes the focused button must not drop focus to the top of the page
  document.addEventListener('click', e => {
    const b = e.target.closest('main button'); if (!b) return;
    const up = []; for (let n = b.parentElement; n && n.tagName !== 'MAIN'; n = n.parentElement) up.push(n);
    const k = b.dataset.k || b.dataset.i;
    setTimeout(() => {
      if (document.activeElement !== document.body) return;
      const box = up.find(n => n.isConnected && n.getClientRects().length); if (!box) return;
      const s = k && [...box.querySelectorAll('button')].find(x => (x.dataset.k || x.dataset.i) === k);
      if (!s) box.tabIndex = -1;
      (s || box).focus({ preventScroll: true });
    }, 60);
  }, true);

  // ---------- shared quiz runner ----------
  // items: [{ kicker, title, body, opts:[{t, ok, why}], explain }]
  function quiz(el, { items, label = 'Round', nextLabel = 'Next →', endLabel = 'See result →', onEnd, onAnswer, shuffle }) {
    let i = 0, score = 0, first = true; const marks = [], signal = own1(el);
    el.dataset.quiz = '';
    const mix = () => shuffle && items.forEach(q => { for (let k = q.opts.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [q.opts[k], q.opts[j]] = [q.opts[j], q.opts[k]]; } });
    mix();
    const show = () => {
      if (i >= items.length) { if (chN && el.closest('main')) markDone(); return onEnd(score, items.length, () => { i = 0; score = 0; marks.length = 0; mix(); show(); }), reveal(el); }
      const q = items[i];
      el.innerHTML = `<div class="row row--between" style="margin-bottom:18px"><span class="mono faint">${label} ${i + 1} of ${items.length}</span>
          <span class="dots">${items.map((_, k) => `<i class="${k === i ? 'on' : marks[k] === true ? 'done' : marks[k] === false ? 'bad' : ''}"></i>`).join('')}</span></div>
        ${q.kicker ? `<div class="eyebrow c-accent">${q.kicker}</div>` : ''}<h3 class="h3">${q.title}</h3>${q.body ? `<div class="quiz-body">${q.body}</div>` : ''}
        <div class="quiz-opts" style="margin-top:20px" role="group" aria-label="Answers">${q.opts.map((o, k) => `<button class="opt" data-k="${k}"><b>${'ABCDEF'[k]}</b><span>${o.t}</span></button>`).join('')}</div>
        <div aria-live="polite" class="quiz-fb"></div>`;
      if (!first) el.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' });
      first = false;
    };
    el.addEventListener('click', e => {
      const b = e.target.closest('.opt'); const nx = e.target.closest('[data-next]');
      if (nx) { i++; show(); return; }
      if (!b || b.classList.contains('locked') || e.detail > 1) return; // a double tap on Next must not answer the next question
      const q = items[i], k = +b.dataset.k, o = q.opts[k];
      $$('.opt', el).forEach((x, j) => { x.classList.add('locked', q.opts[j].ok ? 'right' : j === k ? 'wrong' : 'dim'); x.setAttribute('aria-disabled', 'true'); });
      marks[i] = !!o.ok; if (o.ok) { score++; playSuccess(); } else playError();
      onAnswer && onAnswer(q, o, i);
      $('.quiz-fb', el).innerHTML = `<div class="fb ${o.ok ? 'good' : 'bad'}"><div class="fb-title">${o.ok ? '✓ ' + (q.yes || 'Right.') : '✗ ' + (q.no || 'Not quite.')}</div>
        ${o.why ? `<p>${o.why}</p>` : ''}${q.explain ? `<div class="quiz-explain">${q.explain}</div>` : ''}
        <div class="row"><button class="btn btn--primary" data-next>${i < items.length - 1 ? nextLabel : endLabel}</button></div></div>`;
      $('[data-next]', el).focus({ preventScroll: true }); reveal($('.quiz-fb', el));
    }, { signal });
    show();
  }
  const grade = (s, n) => { const p = s / n; return p === 1 ? 'A+' : p >= .8 ? 'A' : p >= .6 ? 'B' : p >= .4 ? 'C' : 'D'; };

  // ---------- boot ----------
  window.DCC = { $, $$, R, rid, regions: REG, chapters: CH, money, num, t, pick, setRegion, openRegions, openChapters, localize, observe, fillAll,
    isDone, markDone, markSeen, markRead, state, result, receipt, recall, payoff, icon, exportProgress, importProgress, resetProgress,
    catalog: CAT, item, allItems, rank, itemDone, track, setTrack, trackNav, base, playClick, playSuccess, playError, burstConfetti, animateNumber, reveal, quiz, flow, parts: PARTS, grade, toast, store, href, calm };
  // the item that last newly passed; the map animates it, then sets null
  Object.defineProperty(window.DCC, 'lastPass', { get: () => store.get('lastPass', null), set: v => { try { v ? store.set('lastPass', v) : localStorage.removeItem('dcc.lastPass'); } catch { /* private mode */ } } });
  localize();
  buildChrome();
  fillAll(); observe();
  // run after the page's own script so injected content is caught too
  addEventListener('DOMContentLoaded', () => { fillAll(); observe(); peek(); document.body.classList.add('ready'); });
})();
