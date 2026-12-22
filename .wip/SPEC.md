# Redesign spec v4 (read fully; CLAUDE.md has the base rules and region API)
Rules: static HTML/CSS/JS, no deps, relative paths, no em dash (U+2014) anywhere, British spelling, no card product names, curly ’ in copy.
Only edit the files you own. Never state a fact you cannot find in the repo or your brief. Mobile first: 360px, no overflow, targets >=44px, text >=12px, focus visible, real buttons with aria-pressed for toggles, prefers-reduced-motion = static end state. Do not commit. Keep code compact; no comments that restate code.
Look: cream zine, ink, ONE accent blue, Fraunces display. Italic blue accent on h1 ONLY; h2 em is plain italic ink. No emoji in chrome, tracks, tools, home: use DCC.icon(). Avoid the reflex "mono eyebrow + heading + white rounded box" for every section; vary scale, use full-bleed bands and asymmetry.
Tokens (contrast fixed by W1): --ink-faint #66665D, --success #12703A, --warm #B93F08. --ink-ghost decoration only.

## IA
index.html (one payment’s story, then three doors) · tracks.html · library.html (labs, guides; ?k=lab lists labs) · map.html (progress map + daily five) · toolbox.html (tools) · letters.html (letter builder) · glossary.html · read.html · chapters/*.
Nav: Library, Map, Toolbox, Menu (drawer has everything). Phone nav: brand, region, menu only.

## Engine API (W1 owns js/global.js, js/icons.js, css/global.css, read.html, tracks.html, library.html, glossary.html, sw.js, manifest)
- DCC.icon(name, cls?) -> inline <svg class="ico" aria-hidden="true"> (24 grid, stroke 1.75 currentColor, round caps, exactly one accent part with class="ac" coloured var(--electric)).
  names: card shop acquirer network issuer (the five parties, best drawn) bank person phone globe rails shield scales coins doc chart clock lock bell search menu sound mute map tools stamp book flask letter calendar plane percent tag robot ledger blocks warning check arrow star history briefcase layers receipt refresh
  DCC.icon.of(emoji) -> icon markup if the emoji is in a lookup table, else the emoji. DCC.flow nodes use it. Catalog domains/tracks icon fields become icon names (W1 edits js/catalog.js icons only; W7 edits its guides/tracks).
- Progress is earned. States: seen (dcc.seen, ids) < passed (existing dcc.done lab numbers, dcc.read guide ids) < kept (recalled later).
  Lab passes when the checkpoint has been reached AND the learner did the work: DCC.markDone() called by the lab, or a DCC.quiz ended, or a flowend fired, or >=5 distinct trusted interactions on controls in main outside the quiz (override: <body data-goal="3">). Otherwise the checkpoint says “You’ve read it. Do the lab to earn it” with a button back to the first .stage.
  Guide passes when its check is finished; scrolling to the end = seen.
  DCC.state(id) -> 'new'|'seen'|'passed'|'kept'. Existing saved progress stays valid. Validate every value read from localStorage.
- DCC.result(html-free string): a lab reports the learner’s own outcome, e.g. “You guessed 4 years. It was 18.1.” Completion moment at the checkpoint: ink stamp (SVG, lab roman numeral, slight random rotation) presses in with a soft thud, the learner’s result line, one recall question for that lab (from kb/recall.js, lazy loaded), one next step (next in track, else next lab). No confetti.
- DCC.recall: { bank():Promise<items>, due():Promise<items>, answer(qid, ok), stats() }. dcc.recall = { qid: [box, dueDay] }, boxes 1,3,7,21 days; correct moves up, wrong back to box 0 (tomorrow). due = questions of passed items that are due or never asked, max 5, mixed domains. “kept” = box >= 2.
- kb/recall-guides.js and kb/recall-labs.js (W7a, W7b): each does (window.DCC_RECALL = window.DCC_RECALL || []).push( ['itemId', 'scenario question', ['correct','wrong','wrong'], 'why, one sentence'], ... ); qid = itemId. Items may be region dependent: question/options/why may be {in,us,uk,au} objects (engine applies DCC.pick and DCC.t).
- quiz(): never scroll on first render, only after Next.
- Sheets: native <dialog> showModal; focus returns. Skip link to main (id="main"). Drawer lists: tools row, then parts.
- DCC.payoff({balance, apr, minPct, ...}) : W1 moves lab 06’s month-by-month function into the engine unchanged so home, lab 06 and toolbox share one calculation. Read lab 06 for the signature; expose DCC.payoff(balance, mode, opts) -> {months, interest, series}. W5 switches lab 06 to it.
- Export/import progress as a JSON file (map.html calls DCC.exportProgress(), DCC.importProgress(file)); strict validation on import.
- sw.js: network first, cache fallback, same origin only, versioned cache; registered only on https. manifest.webmanifest.

## W2 home (index.html, keep page CSS/JS inline)
h1: “One tap. <em>Where does the money go?</em>” The card is the call to action: a real button; tapping starts the story. Returning visitors (any progress) get a slim Continue bar above the h1. Edition picker under the card.
Persistent receipt: paper till receipt (mono, torn edge). Desktop: sticky right column. Phone: 56px strip above the bottom edge showing the latest line, tap to expand. Each scene prints lines; every amount from region data, computed, never typed.
5 scenes, native scroll, at most 1.5 screens pinned each, “Skip the story” link; each scene needs one act by the visitor and shows a huge time stamp:
 1 “0.0 to 1.4 seconds”: message passes card, shop, acquirer, network, issuer and back (rail drawn in SVG, scroll driven, vertical on phone). Act: tap the card. Receipt: amount, approved.
 2 “Tonight”: ~200 dots (payments) fly into 4 banks, then collapse into 4 net arrows. Act: press “Net them”. Point: thousands of payments, a few transfers. Say money has not reached the shop until now.
 3 “The next day”: the split of the sale as one long bar drawn to scale plus a 40x magnified slice for the fees. Act: drag card type basic/premium. Use lab 01’s regional split data only.
 4 “The bill”: a statement for {$debt}. Act: pay in full, or pay the minimum. Ending changes: years and interest from DCC.payoff, drawn as calendar pages tearing off.
 5 “When it goes wrong”: the shop charged twice. Act: do nothing, or dispute today. Consequence text only from lab 12/37 data. Link to Get Your Money Back and the letter builder.
 Finale: the receipt totals the learner’s own path, then three doors (unequal sizes, not a 3-card row): “I have a card” -> tracks.html?t=cardholder; “Something went wrong” -> chapters/37-money-back.html, letters.html, disputes track; “I work in payments” -> cardstack, issuing, acquiring, rails, architect tracks. Then a one-line library search, a short “why this exists” (keep Parth’s own words: months looking for one good source; no affiliate links, sells nothing) and stop. Whole page <= 9 phone screens excluding pinned scroll.

## W3 map.html + daily five
Transit map: 10 subject lines, generated from the catalog, not hand placed per item. Overview: SVG, 10 coloured lines (AA against cream) in 45/90 degree bends with named interchanges where a track crosses subjects; line thickness fills by share passed. Tap a line -> that line as a vertical station list: outline = seen, filled = passed, ringed = kept, empty = new; labs are squares, guides circles, both named. Phone: overview is the 10 lines as a tappable vertical list with mini progress, same station view. Line in URL ?l=rails, back works.
Below: “Daily five”: DCC.recall.due(); explains why spaced recall works in one sentence; result shows what comes back when; empty state points to one next lab. No streaks, ranks or guilt. Export / import / reset progress (reset confirms).

## W4 toolbox.html, letters.html
Toolbox: practical tools grouped by moment (“Before you pay”, “When the bill comes”, “When it goes wrong”, “Going abroad”), each deep-linking to the stage inside the lab, plus two small tools inline: minimum payment check (DCC.payoff) and “is this fee on foreign spend worth it” using R.fx.
Letters: choose situation + fill a few fields -> region-correct letter live on paper, with who to send to, deadline, evidence checklist, escalation step; copy, print (print CSS prints only the letter), nothing stored or sent. Facts ONLY from .wip/letters.md; “do not cite” means cite nothing. Every field value inserted with textContent. Note: general information, not legal advice; figures as of R.asOf.

## Labs: W5 = 03 05 06 07; W6 = 12 19 34 35 37
03: tasks instead of a hotspot hunt (“The site wants proof you hold the card: tap it”), 12 prompts in random order, wrong taps teach.
05: compact number + bar, then calendar at once; the “quiet trick” appears only after 3 days tried; days get full-date aria-label, aria-pressed.
06: open with “Guess how long {$debt} takes at the minimum” slider, then reveal over the guess; legend shows only drawn lines; DCC.payoff; DCC.result.
07: predict each fee before triggering it, then find it on the statement line.
12: learner chooses each step; the clock and the odds react; wrong order costs days.
19: simulate the first 90 days from their choices (score direction and cost, no invented point values: use arrows/bands).
34: hint fades after event 2; event 6 is a broken ledger to repair; h2 not h3 after h1.
35: hide option descriptions until answered; 3 of 5 options are decoys; wrong wiring shows its consequence.
37: phone: sticky 56px verdict strip above the thumb bar after both picks, chosen steps collapse to one line; legend ● ◐ ○ ✕ with text; th >= 12px; link to letters.html?s=...
Every one calls DCC.result(...) and DCC.markDone() when the core task is finished. Guard with DCC.result && in case the engine is older.

## W7 content
kb/recall.js for all labs and guides (scenario based, answerable from that item, one clearly correct option), and the new guides listed in PROGRESS.md (catalog entries + track placement).

## Engine as built (W1 done)
payoff(balance, mode, {apr,fixed,minPct,minFloor,tax}) -> {months,interest,series,first,total} or {never:true} · recall item {id,q,opts:[{t,ok}] shuffled,why,title,href,domain}; recall.answer(id,ok)->{box,days}; recall.stats()->{asked,kept,boxes,nextDays} sync · exportProgress() downloads; importProgress(file) rejects with Error · resetProgress() (caller confirms) · markSeen(id) · state(id) · icon(name)
