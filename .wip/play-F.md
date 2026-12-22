# F: shared engine and pages
engine | region change on any #hash URL (all toolbox links) did nothing, only scrolled | fixed
engine | ?r= stayed in the address, so Back undid a later region change | fixed
engine | back button (bfcache) or a second tab wrote old progress over new: labs passed elsewhere were lost | fixed (dccsync)
engine | two counts on one element fought each other; text reset mid count was overwritten; count could start below its start value | fixed
engine | DCC.flow ran on (and could pass the lab) in a hidden tab or panel; play from the last but one step left "pause" stuck; reset left buttons, dots and text of the old run; a second flow/quiz on one element doubled the handlers | fixed
engine | quiz: double tap on Next answered the next question; Again kept the same option order | fixed
engine | money(-0.4) showed "−₹0" | fixed
engine | recall: a device clock set ahead once hid a question for as long | fixed
engine | trackNav said "Track complete ✓" at the last step with other steps not done | fixed
engine | payoff: minimum that never clears (AU, APR 30+) returned 720 months and astronomic interest; now never, plus cap flag after 60 years | fixed
home | first minimum included interest never charged (IN 4,565, US 175); now 2,500 / 60 / 30 / 150, with length, interest, receipt, finale | fixed
home | premium/basic buttons and replay left the slider fill at the old end | fixed
toolbox | AU 30%+ APR gave absurd interest; very long payoffs now "Over 60 years, X+" | fixed
map | "back on" date built from hours, one day off across a clock change | fixed
letters | p=sc preset "It never arrived"; now "The seller tricked me" | fixed
letters | "about credit card payment I did not make", "about something else" | fixed
sw | guide opened offline with a different query was an error page | fixed
library, glossary | "ach", "bin", "emi", "sca" listed mid-word hits (each, combine, remittance) in shelf order; now whole words and names first | fixed
letters | p=sc in IN/AU told a tricked buyer to try the seller first; now "the same day" | fixed
read | "In United States" callout; now inName | fixed
lab 10 | meta description holds a raw {inName}: head text is never localised | needs lab 10 owner
