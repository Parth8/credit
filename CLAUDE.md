# Decoding Credit Cards: working memory

Free, interactive guide to credit cards. Live at https://parth8.github.io/credit/ (GitHub Pages, `main`, repo root).
Author: Parth. Principle: **learning by doing**: every chapter is an interaction, not an article.
Promise on the landing page: no affiliate links, no card recommendations, no tracking, free forever. Keep it true:
name institutions (issuers, networks, regulators, merchants) but **do not recommend card products**: use archetypes
("a 5% marketplace co-brand card").

## Stack and constraints

- Pure static HTML/CSS/JS. No build step, no framework, no dependencies, **no third-party requests** (fonts are self-hosted in `fonts/`, declared in `css/fonts.css`; a CSP meta on every page enforces it).
- Must keep working from GitHub Pages under `/credit/`: relative paths only.
- Checks: `node tools/qa.js` (every page x 4 regions x 3 widths, guides, links, hostile input, monkey clicks; `--quick`, `--only=substr`,
  run several `--only` shards in parallel). After adding a page, guide or track run `node tools/heads.js` (CSP, canonicals, `sitemap.xml`). ₹ comes from the tiny `fonts/*-rupee.woff2` subsets (pyftsubset of the latin-ext files).
- State is `localStorage` only, keys prefixed `dcc.`: `region`, `done` (lab numbers), `read` (guide ids), `seen`, `recall`, `track`,
  `mute`, `switches`, `audit`, `pledge`, `name`. Nothing leaves the device.
- `store.get` returns the default when the stored type differs; look ids from the URL up with own-property checks. Never put URL or stored text in `innerHTML`.

## Information architecture (Dec 2026)

The site is an open, gamified encyclopedia of cards and payments. Three content types, one catalog:

- **Labs** (`chapters/NN-slug.html`, 37 in three parts): interactive chapters. Things you *do*. Registered in `CH` in `js/global.js`.
- **Guides** (`read.html?e=<id>`, 90): plain-language reading with a brief, sections, optional animated flow, quick
  reference, regional note, common mistakes and a 2-question check. Things you *read*. Bodies in `kb/<domain>.js`.
- **Glossary** (`glossary.html`, ~200 terms in `kb/glossary.js`), each term linked to its lab or guide.

`js/catalog.js` (`window.DCC_CATALOG`) is the single source for the IA:
`domains` (10 library shelves: cards, disputes, networks, issuing, acquiring, rails, risk, banking, industry, future), `labDomain` (chapter to shelf), `guides` (id to title, domain, minutes, summary) and
`tracks` (id to icon, title, audience, ordered item ids; labs are `ch<N>`). Pages:
`index.html` (one payment's story in five scenes with a receipt, then three doors) · `tracks.html` · `library.html` (`?d=`, `?q=`, `?k=lab`) ·
`map.html` (transit map of the 10 subjects, `?l=<domain>`, and the daily five) · `toolbox.html` (tools by moment) ·
`letters.html` (dispute letters, `?s=unauthorised|goods|scam|rejected|report`) · `read.html?e=<id>` · `glossary.html?q=`.
Starting a track stores `dcc.track`; labs and guides then show a "next in track" bar (`DCC.trackNav`).
Balance rule: every track mixes labs (games) and guides (reading); keep roughly one lab to one or two guides.

### Progress is earned

`DCC.state(id)`: new, seen (scrolled), passed (did the work), kept (recalled later, box 2+). A lab passes at the checkpoint after `DCC.markDone()`,
a finished `DCC.quiz` or `flowend`, or 5 distinct interactions (`<body data-goal="3">` overrides). `DCC.result('...')` gives the learner's own outcome
for the completion stamp. Recall: one scenario question per item in `kb/recall-labs.js` and `kb/recall-guides.js`, spaced 1, 3, 7, 21 days.
Every new lab or guide needs a recall entry. No streaks, ranks or guilt.
`DCC.receipt` (`get`, `add(key, text, amount)`, stored in `dcc.receipt`) is the running till roll: home choices plus each lab's `DCC.result()`, shown and printable on
`map.html`. `DCC.lastPass` is the item just passed; the map animates it once, then clears it. Bump `V` in `sw.js` when cached assets change shape.

### Letters

`letters.html` cites law only where a source was checked. UK credit cards: Consumer Credit Act ss.83-84 (not PSR reg 76/77); Section 75 only for credit,
over £100 up to £30,000; India branches on 1 January 2027. Where only a network rule applies, cite nothing.

### Guide schema (kb/<domain>.js)

```js
Object.assign(window.DCC_KB = window.DCC_KB || {}, { 'guide-id': {
  brief: ['three one-line takeaways'],
  sec: [['Heading', '<p>html</p>'], ...],            // required; {tokens} work, DCC is available at load
  flow: { nodes: [[icon, name, role]], steps: [[from, to, tag, kind, title, body]] },  // optional, DCC.flow
  facts: [['label', 'value']],                       // optional quick reference
  reg: 'text' | { in, us, uk, au },                  // optional regional callout
  myth: [['the myth', 'the truth']],                 // optional
  quiz: [['question', ['correct first', 'wrong', ...], 'explanation']],  // options are shuffled
  see: ['ids of labs (chN) or guides']               // "keep going" links
}});
```
Wrap a file in `(() => { const { R, pick, money } = DCC; ... })();` when it computes regional values.
Adding a guide means a catalog entry plus a body in the domain file; then run the link check below.

## Layout

```
index.html              landing: hero + edition picker, why, chapter list (rendered from the registry), manifesto
css/global.css          design system v3: tokens, layout utilities, shared components, chapter shell, motion
js/regions.js           window.DCC_REGIONS: every fact, name and amount that differs by geography
js/global.js            engine, window.DCC: region lens, progress, catalog helpers, page chrome, effects, quiz, flow
js/icons.js             window.DCC_ICONS (44 drawn icons, `DCC.icon(name)`), emoji to icon map used by DCC.flow
js/catalog.js           window.DCC_CATALOG: domains, guide index cards, learning tracks
kb/<domain>.js          guide bodies, one file per shelf (later additions are appended as extra blocks) + glossary.js
read.html, library.html, tracks.html, glossary.html   reading and navigation pages
chapters/NN-slug.html   37 labs in three parts: shared <head>, a small <style> for unique visuals, markup, one inline <script>
tools/                  qa.js, heads.js
sw.js, manifest         offline fallback, network first
og-image.png / .svg     social card
google0c9c1963fa8a4277.html   Google Search Console ownership file: never delete or edit
```

### How a chapter is put together

```html
<body data-ch="5">
<main class="ch"><div class="wrap">
  <header class="ch-head"><h1>The <em>Billing Cycle</em></h1><p>intro…</p></header>
  <section class="sec">…</section>
  <aside class="checkpoint" data-icon="※"><h3>…</h3><p>…</p></aside>
</div></main>
<script src="../js/regions.js"></script><script src="../js/global.js"></script>
<script>{ const { $, R, money, t, pick } = DCC; … }</script>
```

`global.js` injects everything else from `data-ch`: nav (region chip, sound toggle, chapter drawer), the
"Chapter V · 5 of 37" line, checkpoint icon and next-chapter button, prev/next footer, the phone thumb bar and
the site footer. Never hand-write those. Chapter titles, blurbs and minutes live in the `CH` registry in `global.js`
- adding or renaming a chapter means editing that list (and `<title>`), nothing else.

Chapter scripts are wrapped in `{ }` on purpose: they are classic scripts, and top-level `const top`, `name`, etc.
collide with window globals.

### Region API (the thing to know)

- `DCC.R`: current region object; `DCC.rid`: `'in' | 'us' | 'uk' | 'au'`.
- `{token}` in static HTML is replaced at load: `{issuer}`, `{network}`, `{merchant}`, `{apr}`… any key of `R`;
  `{$key}` formats an amount from `R.a` (`{$debt}`, `{$meal}`, `{$phone}`).
- `DCC.t(str)` does the same for strings built in JS. `DCC.money(n, withDecimals)` formats in the region's locale.
- `DCC.pick({ in, us, uk, au })` returns the current region's value. Missing key: UK/AU fall back to `us`, then `in`.
- `data-r="in"` on an element keeps it only in those regions (space-separated list).
- Region resolution: `?r=` → saved choice → timezone guess (with a one-time "change" toast).
- Do not put `data-region` on anything except the picker buttons: the click handler keys off it.

### Shared components (css/global.css)

Layout `.wrap .sec .split(--l/--r) .grid(--min) .row .stack .sticky` · type `.eyebrow .h2 .h3 .h4 .lede .mono .hand`
· surfaces `.stage .panel .callout(.is-danger/.is-success/.is-warm) .chip` · controls `.btn(--primary/--outline/--ghost/--lg/--sm)
.tile(.on/.done) .seg>button.on .field .val input[type=range] .opt` · data `.stat .kv .dots .meter ul.ticks ul.crosses`
· `details.fold` for expandables · `.cc` card visual (add `data-tilt`) · `.reveal` scroll-in.
Breakpoints are mobile-first: base = phone, `min-width: 700px` tablet, `900px` two-column splits, `1040px` laptop.

### Engine helpers

`DCC.quiz(el, { items, shuffle, onAnswer, onEnd })` drives chapters 4, 9, 10, 15, 17, 18, 22.
`DCC.flow(el, { nodes, steps })` is the animated message-flow component (nodes on a track, a labelled packet
that travels between them, narration, play / back / next). `steps[i] = { from, to, tag, kind, title, body, lit }`,
`kind` = `req | res | money | fail`. Fires a `flowend` event on the element. Used in 1-style flows in 23, 25, 27, 28, 30.
The `CH` registry carries `part` (1 or 2); the index and drawer print a part heading before chapters 1 and 23.
`DCC.markDone()` records completion (also fires when the checkpoint scrolls into view).
`DCC.playClick/playSuccess/playError` (sound + haptics, respect mute), `burstConfetti`, `animateNumber`,
`reveal(el)` after a tap whose result may be off screen (quizzes do it themselves). `data-peek="Label" data-of="#value"` on a result panel shows the live value in a phone bar
while the panel is off screen (labs 13, 26, 29, 31): use it whenever controls and result cannot share a phone screen. `observe()` after injecting `.reveal` nodes, `fillAll()` after injecting range inputs.

## Design language (keep)

"Warm editorial zine": cream paper `#F7F3ED`, ink `#1A1A18`, ONE accent electric blue `#2563EB`;
`--electric-ink` for accent-coloured small text on paper or tints; danger red / success green / warm orange / gold as semantic colours only.
Fonts: Fraunces (display; italic-light `<em>` in accent colour is the signature move), Instrument Sans (body),
Caveat (hand annotations), Space Mono (data, labels). Symbol `※` is the brand mark.
Italic blue `<em>` on h1 only; h2/h3 `<em>` is ink italic. No emoji in chrome, tracks, tools or home: use `DCC.icon()`. Text 12px or larger, AA contrast.
Interaction rule: the learner does something before any explanation appears; every result is visible within
the same screen on a phone (sticky readouts, results ordered above controls where needed).
Honours `prefers-reduced-motion`; all controls are real buttons with focus rings.

## Chapter inventory (what the learner does)

| # | File | Interaction | Regional data |
|---|------|-------------|---------------|
| 1 | 01-the-handshake | tap card → 5-step authorisation; cast of five; auth/clearing/settlement; fee-split slider; surcharge scene | split rates, surcharge law per region |
| 2 | 02-getting-a-card | live application → approve / refer / decline with reasons | score scale, income basis, age rules, "behind the scenes" |
| 3 | 03-the-anatomy | flip card, 12 hotspots, progress pips | contactless limits, networks, helplines |
| 4 | 04-types-of-cards | match 6 people to a card type | starter card differs (FD-secured / deposit / credit-builder / low-limit) |
| 5 | 05-the-billing-cycle | tap a day → interest-free days; pay full / minimum / late | grace days, late rules |
| 6 | 06-the-trap | payoff simulator with chart; real declining minimum | APR, minimum formula, GST, exits |
| 7 | 07-fees | trigger 8 fees, running cost counter | 5 shared fees + 3 region-specific |
| 8 | 08-the-score | gauge + 5 factors + personas + myths | bureau scale, bands, weights (US only), local rules |
| 9 | 09-rewards | pick best of 5 archetype cards; net-value calculator | reward rates, small print |
| 10 | 10-fraud | 6 current scams with mockups | scam #4 fully local; reporting steps |
| 11 | 11-fraud-defense | 5 attacks vs 6 layers; personal switches checklist | 2FA regime |
| 12 | 12-disputes | 4 dispute flows | rights panel, deadlines |
| 13 | 13-international | currency-choice terminal; trip simulator | home currency, fees, tips |
| 14 | 14-management | 6-month decision sim | amounts, liability rules |
| 15 | 15-protections | covered-or-not quiz; benefits; own-card audit | whole list is per region |
| 16 | 16-customer-service | 6 branching calls incl. hardship and complaint | escalation ladder |
| 17 | 17-alternatives | match situation to payment tool; 5-tool comparison | rail names, regulation |
| 18 | 18-taxes | true/false; India-only LRS/TCS calculator | entirely per region |
| 19 | 19-students | route picker; 5 steps; saved commitments | routes in |
| 20 | 20-relationship | statement anchoring experiment; 6 biases | free help lines |
| 21 | 21-future | AI-agent guardrails toy; timeline | 3 local + 4 shared items |
| 22 | 22-graduation | 12-question exam, named printable diploma | questions tokenised |

**Part II · Inside the machine** (industry track; mechanics are global, names/rates/rules regional)

| # | File | Interaction | Regional data |
|---|------|-------------|---------------|
| 23 | 23-the-message | animated auth round trip; tap 15 ISO 8583 fields; play the issuer and choose response codes; decline decoder | currency code, routing notes |
| 24 | 24-transaction-lifecycle | 4 situations (hotel, pump/EV, split shipment, reversal vs refund) moving 3 ledgers | hold sizes, refund and reversal rules |
| 25 | 25-clearing-settlement | end-of-day flow; netting machine (gross vs net between 4 banks); float slider | bank names, settlement timing |
| 26 | 26-interchange | pricing machine (card × channel × merchant type × amount); blended vs interchange++ | whole rate table and caps per region |
| 27 | 27-acquiring | pick a setup for 3 businesses; PCI scope by integration type; onboarding flow; glossary | provider names, licensing |
| 28 | 28-tokens-3ds | 3 flows (wallet provisioning, phone tap, 3-D Secure); breach simulator; liability shift | authentication regime |
| 29 | 29-fraud-engine | threshold + rules + step-up on 400 seeded payments, minimise total cost | decline reasons |
| 30 | 30-chargeback-machine | dispute flow; play the merchant through alert → chargeback → pre-arb → arbitration | fees, legal overlay |
| 31 | 31-issuer-economics | per-account P&L with 5 customer presets; days-past-due slider; issuer stack | interchange, cost of funds, collections timeline |

**Part III · Money beyond cards** (added Nov 2026)

| # | File | Interaction | Regional data |
|---|------|-------------|---------------|
| 32 | 32-send-money | race one payment down card, instant, batch, wire and SWIFT; weekday vs Saturday night; trade-off table; rail quiz | rail names, timings, fees, scam protection |
| 33 | 33-correspondent-chain | SHA vs OUR vs specialist provider; FX margin slider; fees deducted per hop | home and destination currency |
| 34 | 34-build-a-ledger | post six events by tapping debit then credit; trial balance; retry without idempotency, reconciliation break | unit amounts |
| 35 | 35-assemble-a-bank | pick two BIAN service domains per journey step; map of domains used | none (BIAN names, Fraud Evaluation not Fraud Detection) |
| 36 | 36-dispute-desk | bank dispute pipeline flow; regulatory clocks; six cases as the dispute analyst | clocks and scam answers per region |
| 37 | 37-money-back | protection finder: 9 payment methods × 6 problems, first steps, evidence, deadlines; protection grid | levels, deadlines, Section 75, scam rules |

The chapter sources for 32-37 were assembled with a scratch build script (`build.py`, not in the repo) that
refuses to emit an em dash. Treat the built `chapters/*.html` files as the source of truth.

## History: what the May 2026 original got wrong (do not reintroduce)

- UI: single 768px breakpoint, nav hidden on phones, fixed pixel widths, `overflow-x:hidden` breaking sticky,
  shell CSS duplicated in 22 files, no progress memory, clickable divs, no mute, custom cursor hiding the real one.
- India tax: said international credit card spend above ₹7L triggers 20% TCS. Credit cards are outside LRS/TCS;
  the LRS threshold is ₹10L. Reporting is SFT (₹10L+/year of card payments), not "any transaction over ₹2L".
- India late fees: RBI's 2022 directions allow a fee and bureau report only when more than 3 days past due.
- Minimum-payment chapter: headline numbers contradicted its own calculator. Numbers now come from one function.
  Indian minimum due is ~5% of balance **plus** that month's interest, fees and GST.
- Score chapter showed FICO bands and weights as CIBIL.
- Simulators must be tuned so the lesson is reachable: check best/worst paths by script (the fraud game shipped
  first with rules that could never beat the plain threshold).
- Named card products with wrong or stale details. No product names: archetypes only.
- "Storing CVV is illegal under PCI DSS": it is an industry standard, not law. BINs are 6–8 digits.
- Apple Pay India launched 30 Sep 2026 (Axis credit cards first), not 2025. Agentic checkout is live, not "10+ years".

## Regions (dynamic tailoring)

Four lenses; the learner picks one and the whole site re-renders in it:
`in` India · `us` United States · `uk` UK & Europe (EMEA lens, UK primary, EU notes) · `au` Australia & NZ.

Facts that differ by region and must never be shared copy:

| | India | USA | UK / EU | Australia / NZ |
|---|---|---|---|---|
| Regulator | RBI | CFPB, Fed (Reg Z, CARD Act, FCBA) | FCA; PSR; EU PSD2 | ASIC, RBA; ePayments Code |
| Bureaus / score | CIBIL 300–900 (+Experian, Equifax, CRIF) | FICO / VantageScore 300–850 | Experian 0–1250 (was 0–999), Equifax 0–1000, TransUnion 0–710; no single score | Equifax 0–1200, Experian 0–1000 |
| Typical purchase APR | 36–45% (+18% GST on interest and fees) | ~21–24% | ~25–35% representative | ~20–21% |
| Minimum payment | ~5% of balance | ~1% + interest and fees | ~1% + interest and fees | ~2–3% |
| Late fee | tiered ₹500–1,300 (₹1,100 on ₹50,000), only after 3 days | up to ~$30 first / $41 repeat ($8 cap vacated Apr 2025) | £12 | ~A$20–30 |
| Unauthorised-use rule | RBI: from 1 Jan 2027 zero liability if reported in 5 calendar days (3 working days before) | FCBA $50 cap, networks zero | PSRs £35 cap; Section 75 for £100–£30k purchases | ePayments Code; AFCA |
| Online 2FA | mandatory (AFA); new risk-based directions from Apr 2026 | not mandated | SCA mandatory | 3DS risk-based |
| Contactless no-PIN | ₹5,000 | no legal cap | £100 by default (banks may set own since 19 Mar 2026); EU €50 | A$100–200 |
| Interchange | ~1–2% credit; UPI zero MDR (0.4% above ₹2,000 announced, deferred) | ~1.5–2.5%, uncapped credit | capped 0.3% credit | cap cut to 0.3% + surcharging banned from 1 Oct 2026 |
| Instant rail | UPI | Zelle, FedNow, RTP | Faster Payments / open banking; EU SEPA Instant, Wero | NPP / PayID |
| BNPL | shrinking; credit lines on UPI | lightly regulated | FCA-regulated since 15 Jul 2026 | regulated credit since 10 Jun 2025 |
| Ombudsman | RBI Integrated Ombudsman (CMS) after 30 days | CFPB complaint portal | Financial Ombudsman Service after 8 weeks | AFCA after 30 days |
| Card tax hook | LRS/TCS (not credit cards), SFT reporting, 18% GST on fees | rewards = rebate; bonus without spend is income | cashback not taxable | GST 10% in fees; ATO view on points |
| Debt help | RBI ombudsman, bank restructuring | NFCC non-profit counselling | StepChange, MoneyHelper, Breathing Space | National Debt Helpline 1800 007 007 |

Amounts are never FX-converted. Each region has its own realistic figures for the recurring scenarios
(meal, big purchase, limit, debt, income) so a US learner sees a $5,000 limit, not ₹50,000 ÷ 85.

Rules, rates and thresholds change. Anything dated belongs in region data, not buried in prose,
and the site should say "as of" where a figure is time-sensitive.

## Working agreements

- Branch for this work: `claude/gifted-brown-c28xk1`, fast-forwarded into `main` after each verified batch. No PR unless asked.
- Order agreed with Parth: (1) redesign and responsive behaviour, (2) content accuracy + regions, (3) code optimisation last.
- Site copy uses British spelling in shared text (authorisation, utilisation); keep it consistent.
- **No em dashes** in site copy (Parth's rule, Nov 2026). Use commas, colons or full stops; en dashes only for ranges.
- Parth has authorised pushing and fast-forwarding `main` directly for this work (Nov 2026).
- Dec 2026 audit: about 240 sourced corrections. Rechecked 22 Dec 2026: US late-fee safe harbour stays $30/$41 (89 FR 19128; the annual notices
  for 2026 and 2027 do not touch it; the CFPB reg page still prints an old $27/$38); Mastercard 1.5% and 100 a month (JPMorgan and PayPal guides); RBI's 2027 fraud
  directions went to seven kinds of bank (rbi.org.in Ids 13543-13549), none found for non-bank card issuers. Still open: UPI 0.4% merchant fee start date (deferred, no date notified),
  exact network 120-day rules.
- 22 Dec 2026 play audit: all 37 labs were played and recomputed in 4 regions, about 100 bugs fixed. When touching a lab, recheck what automated QA cannot see:
  double taps and timers that outlive a restart, slider ends, parts that must sum to the total, the right answer not always being first or in the middle, copy that quotes a number
  the simulator does not produce, and `pick()` falling back to US text for UK and AU. First minimum on new purchases has no interest (`payoff(..., { fresh: true })`).
  Use `in {inName}`, never `in {name}`. `{tokens}` are not replaced inside `<head>`.
- 24 Dec 2026: UPI 0.4% merchant fee still deferred with no date (press reports up to 22 Dec); Form 168 confirmed on incometaxindia.gov.in. Library search covers titles, glossary
  and guide bodies (loaded on the first search). Guide pages set their own description at runtime. axe-core: no serious or critical issues on any page type; keep it that way.
- Time-sensitive facts carry `asOf` in `regions.js` and the footer shows it. Re-verify figures before bumping the date.
