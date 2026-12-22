04 | co-brand answer quoted 3–5% vs 1% in UK and AU, contradicting lab 09 (1.5% vs 0.25%/0.5%) and capped interchange | fixed | computed
04 | India: 'reports to CIBIL every month' contradicted lab 08 (four times a month since July 2026) | fixed | expert
08 | UK and AU showed FICO weights ('35% impact') via pick() fallback | fixed: biggest/big/medium/small | played
08 | US: best possible profile and the 'autopay, 12 years' persona stopped at 775, 'Exceptional' (800+) unreachable | fixed: now 802 | played
08 | AU: student persona scored 1 out of 1200 and worst profile clamped at 0 | fixed: 67 and 16 | played
08 | copy said nothing comes close to a missed payment, but a full card cost 110 and one miss 60 | fixed: miss 90, full card 80 | computed
08 | 30% mark sat at the 50% point of the slider | fixed | played
08 | applications buttons had no choice for 1 or 4 | fixed: 1–3, 4 or more | read
08 | AU: gauge called an Equifax score yet moved on balances the page says bureaus never see; closing-card myth and checkpoint also used utilisation | fixed copy | expert
08 | UK: told to close old accounts in one panel and keep them open in another | fixed | read
09 | paying in full with a fee above rewards said 'Interest and fees outweigh… until the balance is cleared every month' though nothing was carried | fixed: own message | played
09 | US default with 1 carried month read 'roughly 1 months of rewards' | fixed | played
09 | spend slider snapped to odd values ($1,740, £890, $2,080) | fixed: min on the step grid | played
09 | net total could differ by 1 from its rows | fixed: rows rounded first | computed
11 | the words 'stops it / helps / bypassed' never appeared on any layer in any attack (labels drawn without data), only colour changed | fixed | played
11 | AU: 3-D Secure shown as stopping every online fraud, though the layer itself says only riskier payments are challenged | fixed: helps, 'Mostly stopped' | expert
11 | shop breach: PCI DSS shown as stopping the attack, 'You' as useless | fixed: both help; checkout skimming noted | expert
11 | India: 'low-value or trusted merchant' exemptions are UK/EU rules | fixed: overseas sites | expert
11 | India and AU: 'issuers force a PIN after a few taps in a row' is a UK/EU rule | fixed | expert
14 | annual fee counted twice: getting it waived added +₹1,500 (as income), paying it took −₹1,500, cancelling saved nothing | fixed: waived 0, paid −fee, cancelled 0; readout now 'Money lost' | computed
14 | India: fees left out 18% GST (₹1,500 instead of ₹1,770, which lab 18 quotes) | fixed | computed
14 | AU: three months and one tip said the bureau sees your balance and that a bigger limit helps, contradicting labs 08 and 19 | fixed: AU choices, scores and text | expert
14 | emailing the merchant, and waiting in US/UK, cost 20–30% of the fraud with no reason given, against the liability rule printed beside it | fixed: 0, with reason; India and AU state the amount | expert
14 | limit increase gave score +3 while its text said it does nothing this month | fixed: 0 | played
18 | ₹10L threshold label sat at ₹15L on the slider | fixed | played
18 | at exactly ₹10L the note read 'Under the threshold ₹0 of headroom left' | fixed | played
18 | US: deduction for card interest 'not since the 1980s'; the phase-out ran to 1991 | fixed | expert
19 | in the 90-day game the first button was the right answer in all three months | fixed: order shuffled, stable while playing | played
20 | minimum due already contained a month’s interest (₹4,565) while the panel says paying in full costs zero interest, so nothing was carried | fixed: ₹2,500, $60, £30, A$150 | computed
20 | honest design: pressing 'Pay minimum' said 'You took the anchor' and paying in full said 'You resisted it', though the anchor there is the full balance | fixed | played
20 | swapping the design left the old verdict on screen beside the new statement | fixed | played
20 | 'Most people do not resist' overclaims the research | softened | expert
14 | paying the minimum lowered the score with no reason, against lab 08 ('reported exactly as well') | fixed: text names utilisation; AU keeps the on-time points | played
09 | AU result: $57.76 against $23.50 shown as a gap of $34.27 | fixed: each reward rounded to the cent first | played
