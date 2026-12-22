// Guides: acquiring and merchants. Schema: see CLAUDE.md ("Guide schema").
(() => {
const { R, pick } = DCC;
Object.assign(window.DCC_KB = window.DCC_KB || {}, {
'terminals': {
  brief: ['A payment terminal reads the card, runs the EMV conversation, collects a PIN if needed and sends the request to the acquirer.', 'Terminals range from countertop devices to ordinary phones that accept taps.', 'Every terminal’s software must be certified for every network it supports.'],
  sec: [
    ['Kinds of terminal', '<p><strong>Countertop</strong> devices wired to a till. <strong>Portable</strong> ones for restaurants and deliveries. <strong>Integrated</strong> PIN pads driven by a retailer’s own point-of-sale software. <strong>Unattended</strong> readers in kiosks, fuel pumps, vending machines, car parks and EV chargers. <strong>Soft POS</strong>: an app that turns an ordinary phone into a contactless terminal, with PIN entry on the screen.</p>'],
    ['What is inside', '<p>Card readers for chip, contactless and stripe; a secure PIN pad that encrypts the PIN the instant it is typed; EMV kernels for each network; keys for encrypting card data (point-to-point encryption, so the merchant’s own systems never see it); and a connection to the acquirer or gateway.</p>'],
    ['Certification', '<p>Terminals pass three levels of testing: Level 1 for the hardware reader, Level 2 for the EMV kernel software, and Level 3 for the complete set-up with a specific acquirer and network. Any change in software can mean recertifying, which is why terminal fleets update slowly.</p>'],
    ['Managing a fleet', '<p>A large retailer runs thousands of terminals. Remote management pushes software and key updates, monitors failures, and swaps faulty units. Key injection, the loading of encryption keys, is done in secure facilities.</p>'],
    ['Beyond cards', `<p>${pick({ in: 'In India the most common acceptance device is not a terminal but a printed QR code and a small speaker, the “soundbox”, that announces each UPI payment aloud. Card terminals increasingly accept UPI QR as well.', us: 'In the US, terminals also handle EBT benefits, gift cards and loyalty, and increasingly display QR codes for pay-by-bank or wallet payments.', uk: 'In the UK most terminals accept contactless cards up to £100 by default (card providers may set their own limit since March 2026) and phone payments without that limit; Soft POS is common among small traders.', au: 'Australian terminals route co-badged debit cards to eftpos or the international network under least-cost routing.' })}</p>`]
  ],
  facts: [['Certification', 'L1 hardware, L2 kernel, L3 end to end'], ['PIN security', 'Encrypted in the PIN pad, never in clear'], ['Card data', 'Point-to-point encryption to the processor'], ['Soft POS', 'Phones as terminals, contactless only']],
  quiz: [['Why do terminal software updates roll out slowly?', ['Every change may need recertification for each network', 'Merchants refuse updates', 'Networks forbid updates'], ''], ['What does point-to-point encryption protect?', ['Card data between the terminal and the processor, so the merchant’s systems never see it', 'The receipt', 'The PIN only'], '']],
  see: ['emv', 'ch27', 'pci-dss', 'payment-methods']
},
'gateways': {
  brief: ['A payment gateway is the online equivalent of a terminal: it captures card details at checkout and sends them to a processor.', 'Large merchants add an orchestration layer that chooses, payment by payment, which processor to use.', 'Smart routing and retries can lift approval rates by several points.'],
  sec: [
    ['What a gateway does', '<p>It hosts or embeds the card form, tokenises the card, runs fraud checks and 3-D Secure, formats the request for the processor, and returns the result to the checkout. It also handles refunds, captures and voids, and stores cards for repeat customers as tokens.</p>'],
    ['Orchestration', '<p>A merchant connected to several processors can route each payment by cost, by country (local acquiring), by card type, or by which processor is currently approving most. If a payment is declined for a soft reason, it can retry on another route. The merchant keeps its stored cards in a vault it controls, so it can switch processors without asking customers to re-enter details.</p>'],
    ['Retries, and their limits', '<p>Retrying soft declines works; retrying hard declines does not and annoys the networks. Both Visa and Mastercard charge for excessive retries on the same card. Good retry logic reads the response code, waits, and tries a different route or a token instead of the card number.</p>'],
    ['Measuring it', '<p>The figures that matter: <strong>authorisation rate</strong> (approved ÷ attempted), <strong>checkout conversion</strong>, the <strong>cost per successful payment</strong>, and <strong>false declines</strong>, good customers turned away. A one-point rise in approval rate on a large online business is worth more than most fee negotiations.</p>']
  ],
  facts: [['Gateway', 'Captures, tokenises, routes, returns result'], ['Orchestration', 'Routing across several processors'], ['Main metric', 'Authorisation rate'], ['Retry rule', 'Soft declines only']],
  quiz: [['Why would a merchant keep its own card vault?', ['To switch or add processors without asking customers for their cards again', 'Because the law requires it', 'To avoid PCI DSS completely'], 'Holding card data brings PCI scope, so many use a third-party vault they control.'], ['Which declines are worth retrying?', ['Soft declines such as insufficient funds or issuer unavailable', 'Lost or stolen card', 'Invalid card number'], '']],
  see: ['ch27', 'ch23', 'cross-border', 'stored-credentials']
},
'mcc': {
  brief: ['A merchant category code is a four-digit number that says what kind of business a merchant is.', 'It decides the merchant’s interchange rate, your reward category, and many fraud and compliance rules.', 'The acquirer assigns it when the merchant signs up.'],
  sec: [
    ['Examples', '<p>5411 supermarkets. 5812 restaurants. 5814 fast food. 5541 fuel stations. 4111 commuter transport. 4511 airlines. 7011 hotels. 5732 electronics. 6011 ATM cash. 6051 quasi-cash, including some crypto purchases. 7995 gambling. 8398 charities. The list is based on an ISO standard and extended by each network.</p>'],
    ['What it controls', '<p><strong>Pricing</strong>: supermarkets, fuel and charities often get lower interchange. <strong>Rewards</strong>: “5% on dining” means 5% on dining MCCs, whatever the shop calls itself. <strong>Restrictions</strong>: some cards block gambling or cash-like MCCs; corporate purchasing cards are limited to approved categories. <strong>Risk</strong>: some MCCs are classed high-risk, with stricter monitoring.</p>'],
    ['When it surprises you', '<p>A café inside a bookshop codes as a bookshop, so no dining bonus. A wholesale club may not code as a supermarket. A hotel restaurant codes as a hotel. Your rewards follow the code, not the reality.</p>'],
    ['Miscoding', '<p>Deliberately using the wrong MCC, for example to disguise gambling or to qualify for lower interchange, breaches network rules and is a form of transaction laundering. Acquirers must review MCCs at onboarding and when a merchant’s business changes.</p>']
  ],
  facts: [['Length', '4 digits'], ['Assigned by', 'The acquirer'], ['Controls', 'Interchange, rewards, restrictions, risk rules'], ['Where it travels', 'ISO 8583 field 18']],
  quiz: [['Your “5% on dining” card earns 1% at a hotel restaurant. Why?', ['The merchant codes as a hotel, not a restaurant', 'The bank made an error', 'Dining excludes dinner'], ''], ['Who assigns a merchant’s MCC?', ['The acquirer', 'The cardholder', 'The government'], '']],
  see: ['ch9', 'ch26', 'ch23', 'scheme-rules']
},
'stored-credentials': {
  brief: ['When a merchant saves your card to charge later, network rules call it a stored credential.', 'Payments you start are customer-initiated; payments the merchant starts on its own (subscriptions, top-ups, delayed charges) are merchant-initiated.', 'Account updater services and network tokens keep stored cards working after a card is reissued.'],
  sec: [
    ['Two kinds of payment', '<p>A <strong>customer-initiated transaction</strong> (CIT) is one you start: checking out with a saved card. A <strong>merchant-initiated transaction</strong> (MIT) is one the merchant starts under an agreement you made earlier: a monthly subscription, an instalment, a hotel no-show charge, an automatic top-up. The first payment of an agreement must be a CIT, and later MITs carry a reference to it.</p>'],
    ['Why the labels matter', '<p>Issuers score the two differently and authentication rules treat them differently: MITs are generally outside strong-authentication requirements because you are not present. Mislabelling either way leads to declines or to disputes the merchant cannot win.</p>'],
    ['Keeping cards alive', '<p>Cards are reissued for expiry, loss and fraud. <strong>Account updater</strong> services let merchants fetch new card details from the network. <strong>Network tokens</strong> go further: the token stays the same and the network maps it to the new card automatically. Both cut involuntary churn, subscriptions failing for no reason the customer chose.</p>'],
    ['Free trials and cancellations', '<p>Network rules require merchants offering free trials that convert to paid subscriptions to remind customers before the first charge and make cancellation easy, and several countries’ laws add “click to cancel” requirements. A charge after a valid cancellation is a strong basis for a dispute.</p>']
  ],
  reg: { in: 'Indian rules require authentication when a recurring card mandate is set up, a notification at least 24 hours before each debit, and an easy way to cancel. Debits up to ₹15,000 can run without fresh authentication, and up to ₹1 lakh for insurance, mutual funds and card bill payments. Since 2022 merchants cannot store card numbers, only tokens.', us: 'Subscriptions are governed by network rules and state auto-renewal laws; the federal “click to cancel” rule was struck down in 2025, but many states require simple online cancellation.', uk: 'You can cancel a continuous payment authority directly with your card issuer, and the issuer must stop the payments. Merchant-initiated payments are outside strong customer authentication.', au: 'You can ask your bank to cancel a recurring card payment, and it must do so promptly; PayTo offers a bank-account alternative with mandates you control in your app.' },
  quiz: [['Your gym charges your saved card monthly. What kind of transaction is that?', ['Merchant-initiated', 'Customer-initiated', 'Card-present'], ''], ['Why do some subscriptions keep working after your card is replaced?', ['Account updater or network tokens supplied the new details', 'The old card still works', 'The merchant guessed'], '']],
  see: ['direct-debit', 'ch28', 'ch12', 'gateways']
},
'reconciliation': {
  brief: ['Reconciliation is proving that every sale became money in the bank, less exactly the fees you agreed.', 'It matches three records: the sale, the processor’s settlement report and the bank credit.', 'Most payment operations work is explaining the differences.'],
  sec: [
    ['The three-way match', '<p><strong>Sales</strong> from the till or order system. The acquirer’s <strong>settlement report</strong>, listing each transaction, its fees and the payout it belongs to. The <strong>bank statement</strong> credit. One payout usually covers many transactions across several days, net of refunds, chargebacks and fees, so the match is many-to-one.</p>'],
    ['Why they differ', '<p>Timing (a sale on Sunday paid on Tuesday). Fees deducted at source. Refunds and chargebacks netted from payouts. Reserves held back. Currency conversion. Authorisations never captured. Captures for a different amount than authorised (tips, partial shipments). Each needs its own explanation.</p>'],
    ['Fees under the microscope', '<p>On interchange-plus pricing, every transaction’s interchange category is visible. Transactions that “downgrade” to a more expensive category because of missing data or late settlement are a common, recoverable leak.</p>'],
    ['On the issuer side', '<p>Issuers reconcile too: authorisations against clearing records, clearing against network settlement, and the card ledger against the bank’s general ledger. Unmatched items go to suspense accounts and are worked daily.</p>'],
    ['Why it matters', '<p>Unreconciled money is money you cannot account for, to an auditor, a regulator or yourself. Fintechs that failed to reconcile customer balances with the funds actually held at their bank have ended up unable to say who owned what.</p>']
  ],
  facts: [['Three records', 'Sale, settlement report, bank credit'], ['Common differences', 'Timing, fees, refunds, chargebacks, reserves, FX'], ['Leak to check', 'Interchange downgrades'], ['Unmatched items', 'Suspense accounts']],
  quiz: [['Why can’t one sale usually be matched to one bank credit?', ['Payouts are net batches of many transactions, fees, refunds and chargebacks', 'Banks round amounts', 'Sales are paid twice'], ''], ['What is an interchange downgrade?', ['A transaction priced at a more expensive category, often for missing data', 'A refund', 'A lower fee'], '']],
  see: ['ch25', 'ledgers', 'ch26', 'baas']
},
'payment-methods': {
  brief: ['Cards are one option at the checkout. Wallets, bank payments, pay-later and local methods compete with them.', 'Which methods win varies enormously by country.', 'Offering the methods customers expect is one of the easiest ways to raise sales.'],
  sec: [
    ['Wallets that wrap cards', '<p>Apple Pay, Google Pay and Samsung Pay store tokenised cards. To the merchant’s acquirer they are card payments with better data and authentication.</p>'],
    ['Wallets that hold money', '<p>PayPal, Alipay, WeChat Pay and Paytm can hold a balance or pull from a bank account. They act as the merchant’s counterparty, with their own fees and buyer protection.</p>'],
    ['Bank payments', `<p>Account-to-account payments: UPI in India, Pix in Brazil, iDEAL and Wero in Europe, Pay by Bank through open banking in the UK, PayTo in Australia, and pay-by-bank in the US over ACH or instant rails. They cost merchants less and confirm instantly, but offer weaker buyer protection. ${pick({ in: 'In India UPI is the default for most online and in-store payments.', us: 'In the US cards still dominate online.', uk: 'In the UK Pay by Bank is growing for bills and larger payments.', au: 'In Australia PayTo is replacing direct debits for recurring payments.' })}</p>`],
    ['Local favourites', '<p>Cash vouchers paid at a shop (Boleto in Brazil, OXXO in Mexico), cash on delivery (still significant in India and parts of Asia), domestic card schemes, and instalment cards in Latin America. A checkout built only for international cards loses these customers.</p>'],
    ['Choosing what to offer', '<p>Look at where customers are, the average basket, the risk of fraud and refunds, and settlement speed. Each method also brings its own disputes process and reconciliation work.</p>']
  ],
  quiz: [['To the acquirer, an Apple Pay payment is…', ['A tokenised card payment', 'A bank transfer', 'A wallet balance transfer'], ''], ['What do bank payments give up compared with cards?', ['Chargeback-style buyer protection', 'Speed', 'Low cost'], '']],
  see: ['ch17', 'instant-payments', 'open-banking', 'bnpl']
}
});
})();

// ---- added Nov 2026: marketplaces, QR payments ----
(() => {
const { R, pick } = DCC;
Object.assign(window.DCC_KB, {
'marketplaces': {
  brief: ['A marketplace takes payment from buyers on behalf of thousands of sellers, then pays each seller its share.', 'Who is the merchant of record decides who is liable for refunds, disputes and tax.', 'Holding other people’s money between payment and payout is regulated almost everywhere.'],
  sec: [
    ['Merchant of record', '<p>On some platforms the marketplace itself is the seller in law: its name is on your statement and it handles refunds and chargebacks. On others each seller is the merchant and the platform is a facilitator. The answer decides whom you dispute with and which consumer rights apply.</p>'],
    ['Split payments', '<p>One customer payment is divided: most to the seller, a commission to the platform, perhaps a share to a delivery partner, with tax withheld where required. Payment providers offer this as a product, holding funds and paying each party on a schedule.</p>'],
    ['Holding the money', `<p>Funds held between the buyer paying and the seller being paid are customer money. ${pick({ in: 'In India, payment aggregators must keep it in an escrow account with a bank and settle merchants within set timelines; marketplaces themselves usually work through a licensed aggregator.', us: 'In the US, a platform holding funds for others may need money transmitter licences in each state unless it is structured as an agent of the payee.', uk: 'In the UK and EU, holding funds for others normally requires authorisation as a payment institution or reliance on a narrow commercial-agent exemption.', au: 'In Australia, holding funds for others can require a financial services licence; payments licensing is being reformed.' })}</p>`],
    ['Buyer guarantees', '<p>Many marketplaces offer their own guarantee on top of card protection, such as refunding when an item does not arrive. Use the platform’s process first, keep everything inside the platform’s messages, and never pay a seller outside the platform: that is where most marketplace scams happen.</p>']
  ],
  quiz: [['Why does it matter who the merchant of record is?', ['It decides who is liable for refunds, disputes and tax', 'It sets the price', 'It decides delivery speed'], ''], ['A seller asks you to pay them directly by bank transfer to “avoid fees”. What do you lose?', ['The platform’s guarantee and card protection', 'Nothing', 'Only the fee'], '']],
  see: ['payouts', 'ch27', 'rights-by-method', 'licences']
},
'qr-payments': {
  brief: ['A QR code is just a way of passing payment details to a phone: who to pay, sometimes how much.', 'Static codes are printed once; dynamic codes are generated per transaction with the amount built in.', 'QR payments run on whatever rail sits behind them: UPI, Pix, PayNow, a wallet, or a card network.'],
  sec: [
    ['Static and dynamic', '<p>A <strong>static</strong> code is printed on a counter and identifies the merchant; you type the amount. A <strong>dynamic</strong> code is shown on a screen for one transaction, with the amount and an order reference, so the payment reconciles automatically.</p>'],
    ['Standards', '<p>EMVCo publishes a QR specification so that one code can carry payment details for several schemes. National systems use it or their own: UPI QR and Bharat QR in India, SGQR in Singapore, Pix in Brazil. Interoperable codes mean any app can pay any shop.</p>'],
    ['Why it took off', `<p>A printed code costs nothing, needs no terminal and works with any smartphone. Where instant payments are free to merchants, QR beats card terminals on cost. ${pick({ in: 'In India most retail payments by count are UPI QR payments, confirmed aloud by a small speaker beside the code.', us: 'In the US QR payments are growing slowly, mostly through wallets and pay-by-bank checkouts.', uk: 'In the UK QR is used for parking, restaurants and pay-by-bank checkouts more than at tills.', au: 'In Australia QR codes are mostly used for ordering and bill payment; PayTo and PayID can sit behind them.' })}</p>`],
    ['QR scams', '<p>A fraudulent sticker placed over a real code. A buyer asking you to scan a code to “receive” money (scanning and entering a PIN always <em>sends</em> money). Parking-meter codes leading to fake payment pages. Check the payee name your app shows before confirming.</p>']
  ],
  quiz: [['A buyer asks you to scan their QR code and enter your PIN to receive payment. What happens if you do?', ['You send them money', 'You receive money', 'Nothing'], ''], ['What does a dynamic QR code carry that a static one usually does not?', ['The amount and an order reference', 'Your bank PIN', 'A discount'], '']],
  see: ['upi', 'ch10', 'payment-methods', 'terminals']
}
});
})();

// ---- added Dec 2026 ----
Object.assign(window.DCC_KB = window.DCC_KB || {}, {
'surcharges': {
  brief: ['A surcharge is an extra fee for paying by card. Whether it is allowed depends on the country and the card.', 'The UK and EU ban it on consumer cards; Australia ended it on the main networks from 1 October 2026.', 'In the US it is legal in most states, with disclosure, a cap and never on debit.'],
  sec: [
    ['Why shops want to add one', '<p>Accepting a card costs the shop a merchant fee. A surcharge passes that cost to the person who chose the card. Without one, the cost is spread into everyone’s prices, including people who pay cash.</p>'],
    ['United Kingdom and EU', '<p>Since January 2018 surcharges on consumer debit and credit cards have been banned. In the UK the ban also covers American Express and PayPal. Business cards are outside it. A shop may still set a minimum card spend or refuse cards altogether, but not add a fee for paying by consumer card.</p>'],
    ['Australia', '<p>Regulation used to stop networks forbidding surcharges. The Reserve Bank’s review reversed that: since <strong>1 October 2026</strong> the networks’ no-surcharge rules apply again on eftpos, Visa and Mastercard, debit and credit. American Express has removed surcharging too. Renaming the charge as a service fee does not get round it if you pay it only because you used a card. Weekend and public holiday surcharges are still allowed.</p>'],
    ['United States', '<p>Surcharging credit cards is legal in most states, but it must be <strong>disclosed before you pay</strong>, cannot exceed the shop’s actual cost (Visa caps it at 3%) and may <strong>never</strong> apply to debit cards. A “cash discount” is the same idea turned around.</p>'],
    ['India', '<p>The merchant fee is a contract between the shop and its bank, and you are not a party to it. Card network rules and RBI guidance say merchants should not pass it on, though enforcement is thin. UPI from a bank account has carried no merchant fee since 2020; a fee on some larger payments was announced in 2026, then deferred with no new date.</p>'],
    ['What to do at the counter', '<p>Ask what the charge is for. Check the receipt and signage. Pay another way if the sum is not worth it, and report a charge that breaks the rules to the network, the shop’s provider or a consumer body. A surcharge can still be worth paying if the protection or reward is bigger than the fee.</p>']
  ],
  facts: [['UK and EU', 'Banned on consumer cards since 2018'], ['Australia', 'Ended on eftpos, Visa and Mastercard from 1 October 2026'], ['US', 'Credit in most states; never debit'], ['India', 'Should not be passed on']],
  reg: { in: 'If a shop adds a percentage for credit cards, ask it to remove it, or pay by UPI. Complain to your card issuer if it persists.', us: 'Check state law: a few states restrict surcharges. Debit cards can never be surcharged.', uk: 'A surcharge on a consumer card is not allowed. Trading Standards enforces the ban, via Citizens Advice.', au: 'Ask for a card surcharge to be removed. Report hidden or renamed fees as misleading pricing to the ACCC.' },
  quiz: [['A UK café adds 50p for paying with a personal credit card. Is that allowed?', ['No, consumer card surcharges are banned', 'Yes, if it is under £1', 'Yes, if there is a sign'], ''], ['Which US payment may never be surcharged?', ['A debit card payment', 'A rewards credit card payment', 'A contactless credit payment'], '']],
  see: ['ch1', 'ch26', 'ch7', 'scheme-rules']
},
'monitoring-programmes': {
  brief: ['Card networks count each merchant’s disputes and fraud reports against its sales.', 'From 1 April 2026 Visa’s merchant threshold fell from 2.2% to 1.5% in the US, Canada, the EU and Asia-Pacific.', 'Preventing disputes and resolving them before they are filed is far cheaper than fighting them afterwards.'],
  sec: [
    ['What is being measured', '<p>Visa’s programme, the <strong>Visa Acquirer Monitoring Program</strong>, combined its older programmes in 2025. For a merchant, the ratio is roughly: fraud reports and disputes on card-not-present sales, divided by settled transactions. A single bad payment can show up as a fraud report and also as a dispute.</p>'],
    ['The threshold', '<p>As of December 2026, the merchant threshold is <strong>1.5%</strong> in the US, Canada, the EU and Asia-Pacific, down from 2.2% before 1 April 2026. It applies only to merchants with at least <strong>1,500</strong> fraud reports and disputes a month. Other regions can differ. Mastercard runs its own excessive chargeback programme with its own figures.</p>'],
    ['Why acquirers care', '<p>The network’s rules are with the acquirer, which answers for its merchants. A merchant above the line faces fees per dispute and, if it stays there, can lose the ability to accept cards. An acquirer may act well before that: tighter controls, a reserve held from payouts or ending the contract.</p>'],
    ['Bringing the ratio down', '<p>Use a statement descriptor people recognise, with a contact number. Make refunds easy. Use <strong>alerts and pre-dispute resolution</strong> tools, which let you refund before a dispute is filed: cases resolved that way are left out of Visa’s ratio. Add strong authentication such as 3-D Secure and fraud screening to card-not-present sales.</p>'],
    ['A trap to avoid', '<p>Winning a chargeback does not usually remove it from the ratio. A merchant can win most of its cases and still be in trouble. Track the ratio every month, not only the money recovered, and watch it rise before the threshold.</p><p>Look at where disputes come from: one product, delivery partner or subscription plan is often behind a large share of them. Fixing that cause lowers the ratio more than arguing each case.</p>']
  ],
  facts: [['Visa merchant threshold', '1.5% from 1 April 2026 (was 2.2%)'], ['Regions', 'US, Canada, EU, Asia-Pacific'], ['Minimum', '1,500 fraud reports and disputes a month'], ['Excluded', 'Pre-dispute resolutions']],
  reg: { in: 'Ask your acquirer which Visa and Mastercard thresholds apply to your account in India.', us: 'The 1.5% threshold applies to US merchants that meet the monthly minimum.', uk: 'Ask your acquirer which regional figure applies to you; the 1.5% change was stated for the EU, among other regions.', au: 'Australia is in Asia-Pacific. Your acquirer may set tighter limits of its own.' },
  quiz: [['Which of these is left out of Visa’s merchant ratio?', ['A case resolved by a pre-dispute tool', 'A dispute the merchant won', 'A fraud report on an online sale'], ''], ['A merchant has 2% but only 200 fraud reports and disputes a month. Does the Visa threshold catch it?', ['No, it is below the monthly minimum of 1,500', 'Yes, any rate above 1.5% counts', 'Only in December'], '']],
  see: ['merchant-disputes', 'ch30', 'ch28', 'scheme-rules']
}
});
