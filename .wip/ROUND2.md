# Round 2 fixes (design panel). Owner A = engine, labs, library/tracks/glossary. Owner B = index, map, letters.
Shared API (A builds in global.js): DCC.receipt = { get(): [{k,t,a}], add(k,t,a) } stored in dcc.receipt, max 60 entries, one entry per k (replace), k = 'home:<name>' or 'chN', t and a plain strings (t <=90, a <=24 chars), validated on read, included in export/import/reset. DCC.result(str) also calls receipt.add('ch'+n, str, ''). A also exposes DCC.lastPass (dcc.lastPass = item id set when an item newly passes; map clears it).
A:
2 focus: add this to global.js:
 document.addEventListener('click',e=>{const b=e.target.closest('main button');if(!b)return;const up=[];for(let n=b.parentElement;n&&n.tagName!=='MAIN';n=n.parentElement)up.push(n);const k=b.dataset.k||b.dataset.i;setTimeout(()=>{if(document.activeElement!==document.body)return;const box=up.find(n=>n.isConnected&&n.getClientRects().length);if(!box)return;const s=k&&[...box.querySelectorAll('button')].find(x=>(x.dataset.k||x.dataset.i)===k);if(!s)box.tabIndex=-1;(s||box).focus({preventScroll:true})},60)},true)
3 markDone(): finishing the work must save at once even if the checkpoint is never reached: worked = true; if (!doneSet.has(n)) { pass(n); cp.dataset.fresh = ''; } settle(); (same for quiz end, flowend and the 5-interaction rule only after the checkpoint)
4 lab 35 step(): after Next: if (si) $('#journey').scrollIntoView({block:'start'})
5 global.css: @media(max-width:699px){html:has(body.has-bar){scroll-padding-bottom:76px}}
6b lab 06: if sessionStorage.sawMin (try/catch) then double d0 and the opening asks “Double the debt. How long now?”
8 lab 06: #lock disabled and “? years” until #guess fires input
14 lab 01 cast: DCC.icon('card'|'shop'|'acquirer'|'network'|'issuer'); 📦 -> blocks in icons.js
16 .opt.dim opacity .75; aria-disabled on locked options in quiz() and askRecall()
17 library phone: .meta below text under 700px; each shelf after 4 items inside <details>; tracks.html track titles are <h2>
18 glossary A-Z links min-height 44px, .8rem
B:
1 index tap(): in done(), after setting #out1: $('#out1').scrollIntoView({block:'nearest',behavior:calm?'auto':'smooth'}) and make sure the phone receipt strip does not cover it
6a [data-bill=min] sets sessionStorage.sawMin=1 (try/catch)
7 finale title “One coffee, one bill, one mistake.”; in lines(), before the payment row: add('due','The month’s bill',money(debt),'head')
9 letters phone (<900px): paper directly after the situation picker/form start: .desk>div flex column, #paper order -1 (check reading order still makes sense)
10 letters #copy with blanks: “N blanks left to fill” in #warn
11 letters: “passbook” only in India
12 map .stops li.next .dot border 3px solid var(--ink)
13 map L.risk: ['#C2185B','1030,210 960,210 900,150 530,150 470,210 80,210',1040,244,'end'] and check no new collisions
15 index .big.long margin-bottom .26em from 700px
B lifts:
L1 receipt: index saves each choice with DCC.receipt.add('home:<name>', ...). map.html gains a “Your receipt” till roll: all entries (home first, then labs in order), print button (print CSS prints only it), empty state one line.
L2 time machine on index scene 1: the visitor can drag (pointer and arrow keys, role=slider with aria-valuetext) the packet along #rail; at each stop a mono “message” panel underneath prints what is in the message there: amount, terminal, card token, expiry of nothing sensitive, response code, using only fields and codes shown in lab 23. At the issuer: Approve or Decline. Decline prints on the receipt, explains one common reason from lab 23, offers “tap again”. The auto tap must still work as the default path.
L3 train on map.html: if DCC.lastPass, animate a small ink train along that subject line to the newly inked stretch (getPointAtLength, 900ms), soft thud (DCC.playClick), then draw the stretch; calm = filled stretch only. Works on the phone list as a bar fill with the train.
