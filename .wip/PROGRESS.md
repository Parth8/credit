# Resume file (branch only; delete .wip/ before merging to main)
Request (22 Dec 2026): mega update of content, design, animation, IA, story, progress, accuracy; code bugs/cleanup/security;
judge panel (Opus high) + writers (Sonnet medium); zero waste; push to main.
## State
- [running] 6 Opus panels: credit, cards, fraud, bank (write p-*.jsonl patches, letters.md), design (reply only), code (edits repo directly, tools/qa.js, CSP, fonts, sitemap, 404)
- Apply patches: python3 .wip/apply.py --dry .wip/p-X.jsonl, then without --dry
- Baseline = e2e95ce (main and branch identical)
## Plan
1 apply factual patches  2 redesign spec -> .wip/SPEC.md  3 Sonnet builds: home story, rails map, passport + daily five, toolbox + letters, SVG icons, lab completion moment
4 judge pass + fixes  5 tools/qa.js clean  6 update CLAUDE.md/README, remove .wip, push main
## Findings
- trackNav linked to missing track.html (should be tracks.html)
- [done] bank panel: p-bank.jsonl APPLIED (42). RBI small-fraud compensation starts 1 Jan 2027: kb/disputes.js, ch36, ch37 must say so (check p-fraud). New guides wanted (verified briefs):
  A replacing old rails: AU dropped June 2030 BECS end date Dec 2025, no new date (auspaynet.com.au/node/723); UK RPIB consulted Jun-Sep 2026, responses 4 Nov (bankofengland.co.uk/paper/2026/cp/response-to-the-rpib-consultation); Same Day ACH $1m to $10m on 17 Sep 2027 (nacha.org/rules/increasing-same-day-ach-dollar-limit-10-million-0)
  B digital euro: provisional deal 10 Dec 2026, holding limits/privacy/cash; formal approval pending; ECB possible first issuance 2029 (thenextweb.com/news/eu-digital-euro-legal-framework-agreement)
  C central bank access: Fed proposed payment account May 2026, comments closed 27 Jul; Kraken 12-month limited pilot Mar 2026 (everycrsreport IN12722)
  Unverified: FedNow count, CFPB 1033, UK Basel 3.1 date, PSR abolition law, Fed payment account final rule
- [done] design panel: scores design 6.5, UX 5, teaching 6.5, story 4, a11y 4.5. All fixes folded into SPEC.md. Re-judge against these.
- SPEC.md written. Writers W1..W7 (Sonnet medium) start after code + credit + cards + fraud panels finish (they edit the same files).
- [07:42 UTC] limit hit and reset; code, credit, cards, fraud panels resumed; patches so far saved, unapplied. Whole tree now committed as wip on branch: squash before main.
- [done] credit panel: p-credit.jsonl APPLIED (53). Key: Experian UK now 0-1250; India from 1 Jan 2027 fraud report window 5 calendar days (rbi.org.in notificationuser Id=13543), old wording left in ch10,12,15,36,37,kb/disputes (fraud panel told); AU backdated interest banned 2019.
  Unverified: US 2026 late fee ($30/$41 vs CFPB page $27/$38), India 10 lakh SFT under 2026 rules, RBI prepaid final rules, UK MTD threshold, RBI recovery agents.
  New guide D: India fraud rules from 1 Jan 2027 (5 calendar days, shadow reversal of reported credit card fraud within 5 days, negligent: bear losses until report, up to 50,000 loss -> 85% of net capped 25,000 once in lifetime if also 1930/cybercrime portal in 5 days; complaints 45 days domestic, 60 cross-border)
  CLAUDE.md facts table still says Experian 0-999 and 3 working days: update at the end.
- [done] cards panel (51) and fraud panel (64) APPLIED. letters.md saved. AU Scams Framework start = 1 July 2027 (moved 21 Dec 2026).
  New guide E: surcharges by country (UK ban consumer cards incl Amex/PayPal not business; AU ended 1 Oct 2026 via network rules; business.gov.au/news/card-payment-surcharge-changes, gov.uk/government/news/card-surcharge-ban-means-no-more-nasty-surprises-for-shoppers)
  New guide F: merchant monitoring (Visa ratio = CNP fraud reports + disputes / settled; 2.2% to 1.5% on 1 Apr 2026 US/CA/EU/APAC, min 1,500 cases a month; pre-dispute resolutions excluded; corporate.visa.com VAMP fact sheet 2025)
  New guide G: fixing a credit report error (US 30 up to 45 days 15 USC 1681i; UK 28 days, 200-word notice CCA s159; IN 30 days then Rs100/day RBI Id=12554; AU 30 days OAIC)
- W7a/W7b (content) launched. 7 unapplied patches were duplicates of other panels: resolved.
- p-fraud-2 APPLIED. Never re-run any p-*.jsonl.
- [done] W7b kb/recall-labs.js judged OK (37).
- [done] W7a 7 guides + kb/recall-guides.js (90). New copy to be judged in final accuracy pass (git diff of kb + recall-guides.js).
- [done] js/icons.js (44).
- [done] code panel: tools/qa.js (688 loads, 0 failures), CSP, self-hosted fonts, sitemap, 404, hostile-input fixes. tools/heads.js rebuilds sitemap.
- release: bash .wip/release.sh "title" "body" squashes tree minus .wip onto main. Release 1 (accuracy + security) pushed first.
- Next: W1 engine, W5/W6 labs, W8 quiz explanations in parallel; then W2 home, W3 map, W4 toolbox/letters; then judges; then CLAUDE.md/README; release 2.
- [release 1 pushed 7d0096e]. Running: W1 engine, W5, W6, W8 (Sonnet).
- [done] W8 explanations (157); accuracy judge to check quiz-explanations.tsv
- [done] W1 engine. Running W2 home, W3 map, W4 toolbox+letters, W5, W6.
- [done] W6 labs 12 19 34 35 37. Accuracy judge must check new lines there; lab 12 '3 days' penalty must be labelled as game time.
- [done] W4 toolbox, letters. asOf now Dec 2026. At end: run tools/heads.js (sitemap), sw.js list.
- [done] W3 map (judged beautiful), W5 labs. Running: W2 home; accuracy judge on new copy -> p-new.jsonl. Then design/UX/teaching judge, then docs, qa, release 2.
- [done] accuracy judge p-new.jsonl APPLIED. To fix by hand: lab 08 AU balances not reported, lab 26 Diwali line, lab 12 block-merchant order, letters.md UK credit = CCA ss.83-84.
- [done] W2 home. Next: I judge home visually, design judge re-score, docs, release 2.
- [RELEASE 2 pushed]. Running: final design judge. Then fixes, CLAUDE.md + README, release 3, delete .wip. Keep QA sharded with parallel --only runs.
- final design judge round 2: design 7.5 UX 6.5 teaching 7.5 story 7 a11y 6. Fixes in ROUND2.md, writers A and B running.
- round 2 A done; B running
- [RELEASE 3 pushed]. All tasks done; only live check and final report left.
- round 3: small-phone reveal(), map print, RBI scope wording, facts rechecked (see CLAUDE.md). Then QA shards, release 4.
- PLAY AUDIT started: brief .wip/PLAY.md, 7 Opus auditors A-G edit their own labs directly; I judge git diff, then QA, release 5. Groups: A 01 02 03 05 06 07 13 | B 04 08 09 11 14 18 19 20 | C 10 12 15 16 17 21 22 36 37 | D 23 24 25 26 27 28 30 | E 29 31 32 33 34 35 | F engine, index, map, toolbox, letters, tracks/library | G guide quizzes, recall, flows, glossary
- [limit hit, reset 12:40 UTC] auditors A-G resumed via SendMessage: A ac61be058c27fc72b B a681610cba7c64746 C ab3922606330d6978 D a7e13b295209c92ea E ac5581e5be83958f5 F a7fc87e2c66b072bf G a4eac3a786c1dde3f
- Play audit: A and C DONE and reviewed (fixes in tree). regions.js: inName token added, India lateFee 950 -> 1100. TODO after B, D finish: "in {name}" -> "in {inName}" in labs 18 20 25, "for {name}" lab 26. Running: B D E F; then G.
- B, E DONE. G resumed. D, F running.
- D DONE. Remaining: F, G, then click-through pick() fallback test, full QA sharded, release 5.
- G DONE, reviewed. Only F running; then review F diff, sharded full QA, release 5, final lab-by-lab report (from play-*.md).
- [RELEASE 5 pushed] play audit complete.
- [RELEASE 6 pushed] 24 Dec: phone results/peek, a11y, fonts, library search.
- 26 Dec: guides/ pages, share button, 320px + 160% text, Defence spelling, reduced motion.
