# Play audit E: labs 29, 31, 32, 33, 34, 35
29 | At threshold 67 with no rules (the page's own "best with the score alone") the coach said "Too loose, tighten the threshold". Coach now compares with the computed best threshold for the rules switched on | fixed | computed, 96 x 16 settings x 4 regions
29 | "lost sales now cost more than the fraud would have" was false for most strict settings (threshold 50, India: lost sales ₹1.22L against ₹4.12L of fraud) | fixed | computed
29 | The cost of a wrong decline (25% of the sale) was never disclosed, and the fold said the costs lean "in the other direction" to the simulator | fixed, stated above the plot | computed
29 | Success text claimed fewer good customers declined even when more were; "1 frauds are"; fraud rate 3.75% shown as if normal | fixed | computed
29 | "Visa and Mastercard see every card at every merchant" (each sees only its own) | fixed | expert
31 | India "stretched borrower" (30% default risk, 46% APR) showed +₹9,532 and "Interest pays for everything", the opposite of the lesson and of the other 3 regions. Interest was counted even on money never repaid. Now counts only the repaid share: −₹6,158 | fixed | recomputed, 4 regions
31 | "At the limit" customer carried 1.2 × the limit | fixed, balance = limit | computed
31 | P&L lines did not add to the shown profit (each rounded alone); zero lines read "+₹0" | fixed | 1,500 random settings per region, 0 mismatches
31 | "Profitable without any interest" could show when interest was what made the profit | fixed, new "Interest makes the difference" note | same script
31 | Premium preset asked for a $550/£450 fee and showed $546/£451; default risk 0.2% showed 0%, 0.3% showed 0.5%; AU rewards 0.4%/0.6% both showed 0.5% | fixed | played
31 | Note on fee-paying card ignored the fee ("interchange does not cover...") ; hidden 1.2 late fees a year | fixed, now one late fee and disclosed | played
31 | "1 days"; AU repayment-history mark lit at day 14, rule is more than 14 days late | fixed, day 15 | played / expert
31 | US forgiven debt: $600 is the lender's reporting threshold, not the tax threshold | fixed | expert
31 | Comma splice "every point issued, for some airlines" | fixed
32 | Saturday race used round guesses that contradict real opening hours: Bacs 4.0 days (is 3.3: in Monday, paid Wednesday morning), ACH and BECS 3 days (2.4), Fedwire/CHAPS/RITS 2 days (1.4, Monday 9 a.m.) | fixed | computed from rail opening hours (expert)
32 | US and AU batch showed "1 days" | fixed | played
32 | Changing scenario mid-race let old timers write times into the new board, also over "n/a" lanes | fixed, run token | played, 4 regions
32 | Card "won" the race at 3 sec as if the money had arrived; now "approved in 3 sec" | fixed | played
32 | UK CHAPS said protection "None"; Bank of England reimburses CHAPS scams up to £85,000 (and kb/rails, kb/risk say so) | fixed | psr.org.uk PS24/7 via search
32 | US ACH credit said "Final"; errors can be reversed within 5 banking days | fixed | nacha.org/rules/reversals-and-enforcement
32 | "Send on all five": 1 to 4 rails ever ran; "not available here" on rent lane while the note says rent by card exists | fixed | played
32 | India rent by card "now costs about 1%" ignored that most apps stopped in 2025 (lab 7 says so) | fixed | consistency with ch07
33 | Exchange rates stale: GBP/INR 125 (market 118.1 on 21 Dec 2026), USD/INR 93 (92.4), USD/PHP 62 (64.3), AUD/PHP 41 (41.7). Now 118, 92, 64, 42 | fixed | api.frankfurter.dev, 21 Dec 2026
33 | Exchange margin charged on the full amount, though fees are deducted first and never converted | fixed | recomputed, 27 settings x 4 regions
33 | Receipt jumped from home currency cuts to foreign currency cuts with no conversion line, so it could not be added up | fixed, "Leaves your bank, converted" line; sums exactly | same script
33 | Specialist route drew the provider nowhere ("skipped" hops, your bank straight to their bank) | fixed, provider's account at home and abroad | played
33 | OUR said "so the full amount arrives" while the receipt still deducted the receiving bank's fee | fixed | played
33 | Text said the margin is usually the largest cost; at the default US amount it was $36 against $45 fee plus $50 deductions | fixed, grows with the amount | computed
33 | Double tap or route change mid-animation left old timers playing | fixed | played
31 | re-run after India late fee became ₹1,100: revolver +₹12,684, stretched −₹6,008, verdicts unchanged | checked | recomputed
34 | After duplicates had posted, a keyed retry still said "Asha is charged once" while she had been debited 2 or 3 times | fixed | played, 4 regions
34 | Reconciliation said the analyst "will" reverse and also refund (double credit), nothing changed and the lab could never return to balance. Now posts Dr clearing / Cr Asha and clears the break | fixed | own ledger check
34 | No way to undo a mis-tapped debit, it counted as a wrong posting; tap again now undoes it | fixed | played
34 | Correct accounts reversed got a vague hint; "Dr Asha’s / Cr Ben’s" and "Outgoing" journal names cut; AU total "$2,013.00" from a rounding artefact | fixed | played
34 | "Trial balance" labelled gross posting totals (a trial balance lists closing balances) | relabelled "Do the books balance? Debits posted / Credits posted" | expert
35 | Step 1 could offer Customer Offer (its own text: "such as a card application") and step 2 Party Lifecycle Management or Credit Card (limit) as "wrong" answers | fixed, never decoys there, step text sharpened | 48 plays, option sets listed
35 | Map groups read as BIAN's own areas | fixed, says grouped simply | expert
35 | All 25 domain names exist exactly in BIAN Service Landscape 10.0 | right | bian.org/servicelandscape-10-0-0/views/view_51974.html
