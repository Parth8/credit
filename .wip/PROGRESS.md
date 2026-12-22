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
