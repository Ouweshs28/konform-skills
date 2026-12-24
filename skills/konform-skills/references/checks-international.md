# International checks (outside the EU)

Run only the sections that `scoping.md` marked as applicable: jump to the heading, you do not need the whole file. EU checks: `checks-eu.md`. Mauritius checks always come first. **Law reviewed: 24 December 2026.** Items marked *(unverified)* come from secondary sources; say so in the report. Use FAIL when a requirement is absent or contradicted and PARTIAL when a mechanism exists but is incomplete. A site that is merely reachable from a country is not enough unless the check says so.

**Contents:** United Kingdom (UK-*), Switzerland (CH-*), United States (US-*), South Africa (ZA-*), India (IN-*), Australia (AU-*), United Arab Emirates (AE-*), China (CN-*), Canada (CA-*), Kenya (KE-*), Singapore (SG-*), other regimes, age and breach tables.

## United Kingdom

### UK-01: UK GDPR, Data (Use and Access) Act 2025 and PECR cookies

- **Applies** like the EU GDPR (targeting or monitoring people in the UK). A **UK representative** is required on the same terms (UK GDPR Art. 27).
- **Since 5 February 2026** most Data (Use and Access) Act 2025 changes are in force (SI 2026/82): recognised legitimate interests, rules on access requests and automated decisions, and new cookie rules. A duty to handle data-protection complaints applies since 19 June 2026 (offer an electronic complaints route; acknowledge within 30 days). **Since 30 September 2026 the ICO is the "Information Commission"**: update notices that name the ICO.
- **Cookies** (PECR reg. 6 and Schedule A1): consent is required (it may be given through browser settings) except for transmission, strictly necessary uses (security, fraud prevention, login, remembering choices), **statistics about your own site** (not shared except with service providers, no fingerprinting), and remembering appearance or functionality preferences. The last two both need clear information **and** a simple, free way to object. Advertising and retargeting still need consent. PECR is now enforced with UK GDPR-level fines.
- **Children:** consent age 13; the Children's Code applies to services likely to be used by UK children.
- **Repo evidence:** B, E, F, G.
- **Severity:** High for trackers without consent; Medium for notice gaps.

### UK-02: UK consumer law

- Consumer Contracts Regulations 2013: pre-contract information (Sched. 2), order button "order with an obligation to pay" (reg. 14(3)), confirmation on a durable medium (reg. 16), 14-day cancellation (regs 29-31), refund within 14 days (reg. 34), no pre-ticked extra payments (reg. 40). The EU withdrawal button does not apply in the UK.
- DMCC Act 2024 (unfair practices in force 6 April 2025): mandatory fees in the headline price (drip pricing, s.230); fake or concealed incentivised reviews banned (Sched. 20); the CMA can fine up to 10% of global turnover.
- **Subscriptions, from 1 January 2027** (DMCC Act Part 4 Ch. 2; SI 2026/1275): for consumer contracts made on or after that date, key pre-contract information, reminder notices, a 14-day cooling-off period at the start and at some renewals (after a trial, for example), and an **online exit** that is straightforward and easy to find (s.260). Traders outside the UK selling to UK consumers are covered. Excluded, among others: package travel.
- **Parcels:** for consignments up to GBP 135 sold directly to customers in Great Britain, UK VAT is due at the point of sale, so the seller must register (MANUAL).
- **Severity:** High for drip pricing, fake reviews, or a UK subscription with no online exit (from 2027); Medium otherwise.

### UK-03: Online Safety Act 2023

- **Applies** to user-to-user and search services with links to the UK (significant number of UK users, UK target market, or material risk of significant harm). Services whose only user content is comments or reviews on their own content are exempt (Sched. 1 para 4). Illegal-content duties enforceable since 17 March 2025; children's safety duties since July 2025; highly effective age assurance where pornography or other primary priority harmful content is allowed.
- *(Pending: a draft, not law, in December 2026)* the draft Online Safety (Restriction on Access to Services by Children Under 16) Regulations 2027 would require highly effective age checks to keep under-16s from holding accounts, from 26 May 2027, on services with user-generated content as a main function that have an infinite feed, engagement counts, a recommendation algorithm or time-limited content (reg. 4). Services whose primary function is selling goods or services, reviews, messaging, games, education or health are exempt (reg. 5). Both Houses must approve it.
- **Severity:** High for in-scope platforms.

### UK-04: Package travel

- **Applies** to organisers outside the UK that sell packages there or direct their sales there (Package Travel and Linked Travel Arrangements Regulations 2018, SI 2018/634, reg. 19(4)). Definition, requirements, repo evidence and fix: as EU-TRAVEL-01, with UK insolvency protection.
- **Severity:** High for tour operators and hotel bundles marketed to the UK.
- **Coming:** from 6 April 2027 linked travel arrangements are abolished and some become packages (SI 2026/455).

## Switzerland

### CH-01: Federal Act on Data Protection

- **Applies** to processing that has an effect in Switzerland, even if started abroad (Art. 3).
- **Requirement:** a notice with the controller's identity and contacts, purposes, recipients, and **each country** the data goes to with the safeguard used (Art. 19). A Swiss representative, published by name and address, is needed only when processing is large-scale, regular **and** high-risk (Art. 14): most small sites do not need one. Wilful breaches: fines up to CHF 250,000 on the responsible individuals (Arts 60-61).
- **Repo evidence:** A (CHF prices, `de-CH`/`fr-CH`), B (a notice with no list of countries).
- **Severity:** Medium.

## United States

### US-01: California CCPA/CPRA and other state privacy laws

- **Applies** to for-profit businesses doing business in California that have annual gross revenue above **USD 28,488,750** (from 1 January 2027; USD 26,625,000 until then) **or** buy/sell/share personal information of 100,000+ consumers or households, **or** earn 50%+ of revenue from selling/sharing it.
- **Requirement:** privacy policy updated every 12 months; notice at collection; **"Do Not Sell or Share My Personal Information"** and **"Limit the Use of My Sensitive Personal Information"** links (or one "Your Privacy Choices" link); honour **Global Privacy Control** (`Sec-GPC: 1`) without friction; two request methods (for online-only businesses, from 1 January 2027, an online form or portal: an e-mail address alone no longer suffices); answers within 45 days; opt-in before selling data of known under-16s. New regulations effective 1 January 2026; from 1 January 2027, notice, opt-out and access for automated decision-making technology used in significant decisions (employment, housing, education, financial services, healthcare).
- About 20 other state laws are in force in 2026 (e.g. VA, CO, CT, TX, OR, NJ, MD, MN, IN, KY, RI) with their own thresholds; several require honouring opt-out preference signals. Oklahoma starts on 1 January 2027, as does Louisiana *(Louisiana unverified)*, and Alabama on 1 May 2027 (HB351, s.12); Delaware's threshold falls to 10,000 consumers on 1 January 2027.
- **Expect more signals:** from 1 January 2027 browsers must offer Californians an opt-out preference signal (AB 566).
- **Repo evidence:** B, F (ad pixels = "sharing"), G (GPC handling).
- **Severity:** High if thresholds are met; otherwise note as N/A.

### US-02: CalOPPA

- **Applies** to any commercial website collecting personal information from California residents, with **no size threshold**.
- **Requirement:** a conspicuously linked privacy policy listing categories collected and third parties shared with, how the site responds to **Do Not Track** signals, whether third parties track across sites, how users can review/correct data, and an effective date.
- **Severity:** Medium.

### US-03: COPPA

- **Applies** to sites directed to children under 13 in the US, or with actual knowledge of collecting their data (foreign sites included). The amended COPPA Rule is mandatory **since 22 April 2026**: separate verifiable parental consent before disclosing children's data to third parties (e.g. ads), written retention and security programmes, biometric identifiers covered. Civil penalties up to USD 53,088 per violation. App-store age laws: MOB-20.
- **Severity:** Critical for child-directed services.

### US-04: Email marketing and subscriptions

- CAN-SPAM: accurate headers and subject lines, ads identified, a valid postal address, an opt-out honoured within 10 business days.
- Subscriptions: ROSCA (clear disclosure, express consent, simple cancellation) and state auto-renewal laws such as California's. The FTC's 2024 "click-to-cancel" amendments were vacated (8th Circuit, July 2025) ; the older, narrower rule was restored in February 2026, and no new rule has been proposed as of December 2026.
- **Severity:** Medium.

### US-05: Web accessibility (ADA)

- No federal web regulation for private businesses; courts and settlements use **WCAG 2.1/2.2 AA**. More than 5,000 web accessibility lawsuits were filed in 2025, many against businesses without a US presence in New York courts. The DOJ Title II rule (state and local governments) has deadlines of 26 April 2027 and 26 April 2028.
- **Severity:** Medium (High for US-facing e-commerce).

## South Africa

### ZA-01: POPIA

- **Applies** to responsible parties domiciled in South Africa or using automated or non-automated means in South Africa, other than only to forward information through it (s.3(1)(b)).
- **Requirement:** notice at collection (s.18, incl. the right to complain to the Information Regulator); consent for electronic direct marketing except to existing customers for similar products, with an opt-out in every message (s.69); transfers abroad only with adequate protection, consent or necessity (s.72); a registered information officer (ss.55-56); breach notice as soon as reasonably possible (s.22); a guardian's consent for children under 18 (s.35). Direct marketers must also register with the National Opt-Out Registry launched in October 2026 (consumer blocks work from May 2027); whether this binds marketers outside South Africa was not found. Administrative fines up to ZAR 10 million.
- **Severity:** High when applicable.

### ZA-02: ECTA consumer protections

- **Applies** to electronic transactions with South African consumers regardless of the law chosen in the contract (ECTA s.47); terms excluding these rights are void (s.48).
- **Requirement** (s.43): show identity, address and contacts, full price with taxes and fees, payment, delivery and return policies, privacy and security policies, and let the consumer review and correct the order before placing it; otherwise the consumer can cancel within 14 days. 7-day cooling-off (s.44), opt-out for unsolicited marketing (s.45), delivery within 30 days or refund (s.46).
- **Severity:** Medium.

## India

### IN-01: Digital Personal Data Protection Act 2023 and DPDP Rules 2025

- **Applies** to processing outside India connected with offering goods or services to people in India (s.3(b)).
- **Timeline:** Rules notified 13-14 November 2025; consent-manager registration (Rule 4) in force since 13-14 November 2026; **notice, security, breach, children's and rights duties from about 13-14 May 2027**.
- **Requirement:** standalone, itemised notice with specific purposes and links to withdraw consent, exercise rights and complain to the Data Protection Board (Rule 3); free, specific, informed, unconditional and unambiguous consent (s.6); **verifiable parental consent under 18** and no tracking, behavioural monitoring or targeted ads aimed at children (s.9); breach notice without delay and a detailed report to the Board within 72 hours (Rule 7); publish how to make rights requests and a grievance-response period of at most 90 days (Rule 14). Penalties up to INR 250 crore.
- **Severity:** Medium now (plan for May 2027); High after commencement.

## Australia

### AU-01: Privacy Act 1988

- **Applies when** a foreign company **carries on business in Australia** (s.5B(3)): for example the site offers goods or services to countries including Australia, or lists it in a country menu. A site merely reachable from Australia is generally not enough. **Exempt:** businesses with worldwide turnover of AUD 3 million or less, unless they provide health services, trade in personal information or fall in another listed category. Most small Mauritian sites are exempt.
- **Requirement:** a clear, free privacy policy (APP 1); since 10 December 2026, disclosure of computer programs that make, or substantially help make, decisions significantly affecting people (APP 1.7-1.9). From 10 December 2027 the Children's Online Privacy Code applies to services likely to be accessed by under-18s (parental consent under 15).
- **Repo evidence:** A (AUD, Australian shipping zone, `en-AU`), B, K, age fields.
- **Severity:** Medium when in scope; N/A when exempt (record the turnover answer).

### AU-02: Spam Act 2003

- **Applies** to commercial e-mail or SMS opened in Australia. No turnover exemption was found.
- **Requirement:** consent the sender can prove (s.16); accurate sender name and contacts, valid for 30 days (s.17); a clear unsubscribe that works for 30 days (s.18), is free and needs no login (Spam Regulations 2021, s.7), and takes effect within 5 business days (Sch. 2 cl. 6).
- **Repo evidence:** C, J - pre-ticked boxes, templates without sender details, an unsubscribe route behind a login.
- **Severity:** Medium.

### AU-03: Australian Consumer Law

- **Applies** outside Australia to companies carrying on business in Australia (Competition and Consumer Act 2010, s.5(1)). Whether a few sales are enough depends on the facts (MANUAL).
- **Requirement** (Australian Consumer Law, Sch. 2): a single total price including taxes and unavoidable fees, at least as prominent as any part price; delivery may be separate, but show the minimum charge if known (s.48). No "no refunds" wording that denies the consumer guarantees (ss.29(1)(m), 64). From **1 July 2027** new rules ban manipulative design (s.28B), require transaction charges to be shown with the base price (s.48A) and require an easy subscription exit, online for contracts made online (s.48F).
- **Repo evidence:** N, L, B. **Severity:** Medium.

### AU-04: Social media minimum age

- **Applies** only to services with a significant purpose of social interaction between users who can post (Online Safety Act 2021, s.63C) and that have a recommender feature, or an endless feed, engagement counts or time-limited posts behind an account (2025 Rules, s.4A). Messaging, games, product reviews, professional networking, education and health services are excluded (Rules, s.5). Shops and hotels normally fail the purpose test.
- **Requirement:** since 10 December 2025, reasonable steps to stop under-16s holding accounts. **Severity:** High in scope; otherwise N/A.

## United Arab Emirates

### AE-01: Data protection (Federal Decree-Law 45 of 2021)

- **Applies** to controllers outside the UAE that process data of people inside it (Art. 2). Free zones with their own law, such as the DIFC, are separate.
- **Status:** in force since 2 January 2022, but the executive regulations, which start a six-month compliance period, had not been issued in December 2026 *(unverified)*.
- **Requirement:** consent that is clear, provable and easy to withdraw, or another basis (Arts 4, 6); information on purposes, recipients and cross-border safeguards before processing (Art. 13); a right to object to direct marketing (Art. 17); breach reporting (Art. 9).
- **Repo evidence:** A (AED, `ar-AE`), B, G. **Severity:** Low now: plan for it.

### AE-02: E-commerce and children online

- **Requirement:** Federal Decree-Law 14 of 2023 covers online trade inside the UAE and goods received from outside (Art. 2): publish prices, delivery and payment fees (Art. 5(5)); licence, address and contacts (Art. 6(9)); a complaints channel (Art. 6(7)); a choice to refuse marketing (Art. 6(4)); a detailed digital invoice (Art. 5(8)). Federal Decree-Law 26 of 2025, for platforms operating in the UAE or directed at users there, in force 1 January 2026 with one year to comply, extendable *(reach and dates unverified)*: parental consent under 13. Minimum age 15 for social media (Cabinet Decision 106 of 2026).
- **Severity:** Low to Medium; High for in-scope child platforms.

## China

### CN-01: Personal Information Protection Law (PIPL)

- **Applies when** a site outside China processes data of people **in** China to provide them products or services or to analyse their behaviour (Art. 3).
- **Requirement:** a dedicated body or **representative in China**, reported to the authorities (Art. 53); a prominent, plain notice (Art. 17); **separate consent** to share with another controller (Art. 23) and for sensitive data (Art. 29); parental consent under 14 (Art. 31); non-personalised marketing or an easy refusal (Art. 24).
- **Repo evidence:** A (`zh-CN`, CNY, Alipay or WeChat Pay), B, F.
- **Severity:** High when China is actively targeted (Chinese-language booking or payment); otherwise N/A. Penalties reach CNY 50 million or 5% of turnover (Art. 66).
- **Fix:** take Chinese legal advice before launch; no small-business exemption was found.

## Canada

### CA-01: PIPEDA and Quebec's private-sector act

- **Applies when** there is a "real and substantial connection" to Canada; physical presence is not needed (Privacy Commissioner, KLM, PIPEDA 2011-002). Quebec's reach over a site with no presence there is uncertain.
- **Requirement:** a named accountable person, stated purposes, consent, openness and access (PIPEDA). Quebec: a plain-language policy on the site, notice of transfers outside Quebec, and functions that **identify, locate or profile switched off** until the user turns them on.
- **Repo evidence:** A (CAD, `en-CA`, `fr-CA`), B, F. **Severity:** Medium (High if Quebec is targeted and profiling runs by default). Federal Bill C-36 is at second reading: not law.

### CA-02: Anti-spam law (CASL)

- **Applies** when a computer system in Canada is used to send **or access** the message (s.12): newsletters opened in Canada are caught, with no size threshold.
- **Requirement:** express or implied consent (s.6) that the sender can prove (s.13); sender identification and contacts valid for 60 days (s.6); a free unsubscribe that works for 60 days and is honoured within 10 business days (s.11). Penalties reach CAD 10 million (s.20(4)). **Repo evidence:** C, J. **Severity:** Medium.

## Kenya

### KE-01: Data Protection Act 2019

- **Applies** to controllers outside Kenya that process data of people **located in Kenya** (s.4(b)(ii)). There is no targeting test: use targeting to set the severity.
- **Requirement:** **registration** with the Data Commissioner (s.18), unless turnover is under KES 5 million **and** there are fewer than 10 staff; that exemption is lost in listed sectors including **hospitality, transport and direct marketing**. Notice before collection (s.29); parental consent for children (s.33); express consent for commercial use (s.37) and an opt-out in every marketing message; proof of transfer safeguards (s.48); breach notice within 72 hours where there is a real risk of harm (s.43).
- **Repo evidence:** A (KES, M-Pesa, `sw`), B, J.
- **Severity:** Medium (High for hotels, transport and shops targeting Kenya without registration, MANUAL).

## Singapore

### SG-01: PDPA and Spam Control Act

- **Applies** to organisations "whether or not" formed or resident in Singapore (s.2); how far it reaches foreign sites is not fully settled.
- **Requirement:** publish the data protection officer's business contact (s.11(5)); policies and a complaints process (s.12); consent and notice of purposes (ss.13, 20); transfer safeguards (s.26); breach notice within 3 calendar days of assessing it as notifiable (s.26D). Unsolicited bulk e-mail or SMS opened in Singapore: Spam Control Act.
- **Repo evidence:** A (SGD, `en-SG`), B, J. **Severity:** Medium when targeted.

## Other regimes (quick reference)

| Market | Law | Key website points |
|---|---|---|
| Brazil | LGPD; ECA Digital (Law 15.211/2025, in force 17 March 2026) | LGPD applies to offers to people in Brazil; name a data protection officer. ECA Digital: services likely used by minors need reliable age verification (no self-declaration for adult content) and parental controls. |
| Nigeria | NDPA 2023 + GAID (in force 19 Sept 2025) | Covers data of people in Nigeria; registration for organisations of "major importance". Privacy and cookie notices on the home page; an accept/reject choice for non-essential cookies, visible without scrolling and **not at the bottom of the page** (GAID Art. 19): a standard bottom banner fails. Breach notice within 72 hours. |
| Seychelles | Data Protection Act 2023 (Act 24 of 2023) | Published 22 December 2023 and reported in force the same day *(start date unverified)*; 18-month transition (s.56). Parental consent under 18 (s.23); breach notice to the Information Commission within 72 hours (s.43); transfers abroad need comparable protection (s.47). The Act has no express rule on foreign sites (s.3); the Commission says foreign entities are covered "in certain circumstances". |
| Madagascar | Law 2014-038 | Applies to controllers established in Madagascar or using processing means located there (Art. 6): a site hosted elsewhere is probably outside. Prior declaration to the CMIL. A government page of May 2026 calls the CMIL operational; whether it handles declarations routinely is *(unverified)*. |
| Saudi Arabia | Personal Data Protection Law | Covers processing by parties outside the Kingdom of data of people residing there (Art. 2). Controllers in the Kingdom must register if they are public bodies, their main activity is based on processing personal data, or they process sensitive data (Register Rules, Art. 2). Registration reportedly opened to foreign organisations in October 2026 *(unverified)*. |
| Russia | Law 152-FZ | Collecting Russian citizens' data in databases outside Russia is prohibited since 1 July 2025, including when collected over the internet, with limited exceptions (Art. 18(5), as amended by Law 23-FZ of 2025). A site aimed at Russians needs local advice before it launches. |

## Cross-cutting tables

**Age below which parental consent is needed**

| Regime | Age |
|---|---|
| Mauritius DPA 2017 s.30 | under 16 (all processing, not only online services) |
| EU GDPR Art. 8 | 13-16 by member state (France 15) |
| UK GDPR | under 13 |
| US COPPA, UAE | under 13 |
| China PIPL | under 14 |
| US CCPA (sale/sharing) | under 16 |
| South Africa POPIA, India DPDP, Brazil ECA Digital, Seychelles (s.23) | under 18 |

**Breach notification deadlines**

| Regime | Deadline |
|---|---|
| Mauritius DPA 2017 s.25 | 72 hours to the Data Protection Commissioner, **every** breach |
| EU/UK GDPR Art. 33 | 72 hours, unless unlikely to result in a risk |
| India DPDP Rules | without delay, detailed report within 72 hours |
| Kenya, Nigeria, Seychelles (s.43) | 72 hours |
| Singapore | 3 calendar days after assessing the breach as notifiable |
| South Africa POPIA s.22 | as soon as reasonably possible |

## Sources

- UK draft under-16 regulations: https://www.legislation.gov.uk/ukdsi/2027/9780348289893
- UK DUAA commencement: https://www.gov.uk/guidance/data-use-and-access-act-2025-plans-for-commencement ; SI 2026/1015: https://www.legislation.gov.uk/uksi/2026/1015/made ; PECR Schedule A1: https://www.legislation.gov.uk/uksi/2003/2426/schedule/A1
- ICO storage and access technologies guidance: https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/
- DMCC Act 2024: https://www.legislation.gov.uk/ukpga/2024/13/contents ; Online Safety Act explainer: https://www.gov.uk/government/publications/online-safety-act-explainer/online-safety-act-explainer
- UK subscription contracts: https://www.legislation.gov.uk/uksi/2026/1275/made ; commencement: https://www.legislation.gov.uk/uksi/2026/1365/made ; package travel: https://www.legislation.gov.uk/uksi/2018/634/part/5 ; VAT on parcels: https://www.gov.uk/guidance/vat-and-overseas-goods-sold-directly-to-customers-in-the-uk
- Swiss Federal Act on Data Protection: https://www.fedlex.admin.ch/eli/cc/2022/491/en
- CCPA regulations and thresholds: https://cppa.ca.gov/regulations/ccpa_updates.html ; https://cppa.ca.gov/regulations/cpi_adjustment.html
- COPPA amended rule: https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule
- DOJ ADA Title II web rule: https://www.ada.gov/resources/2024-03-08-web-rule/
- POPIA: https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013popi.pdf ; ECTA: https://www.gov.za/sites/default/files/gcis_document/201409/a25-02.pdf
- India DPDP Rules 2025: https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf
- CalPrivacy, changes for 2027: https://privacy.ca.gov/wp-content/uploads/sites/357/2026/12/Whats-new-in-the-new-year_2027.pdf ; Delaware: https://delcode.delaware.gov/title6/c012d/index.html
- South Africa Opt-Out Registry: https://thencc.org.za/ncc-launches-the-national-opt-out-registry-to-curb-unwanted-direct-marketing/
- Australia: https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-b-key-concepts ; https://www.oaic.gov.au/privacy/privacy-registers/privacy-codes/childrens-online-privacy-code ; Spam Act: https://www.legislation.gov.au/C2004A01214/latest/text and Regulations https://www.legislation.gov.au/F2021L00285/latest/text ; consumer law: https://www.legislation.gov.au/C2004A00109/latest/text and the 2026 amendment https://www.legislation.gov.au/C2026A00064/latest/text ; social media age: https://www.legislation.gov.au/C2021A00076/latest/text and Rules https://www.legislation.gov.au/F2025L00889/latest/text
- UAE: https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws ; e-commerce (Decree-Law 14 of 2023, translation): http://faolex.fao.org/docs/pdf/uae233353E.pdf ; China PIPL: http://www.cac.gov.cn/2021-08/20/c_1631050028355286.htm
- Canada: https://www.priv.gc.ca/en/opc-actions-and-decisions/investigations/investigations-into-businesses/2011/pipeda-2011-002/ ; Quebec: https://cai.gouv.qc.ca/protection-renseignements-personnels/sujets-et-domaines-dinteret/principaux-changements-loi-25 ; CASL: https://github.com/justicecanada/laws-lois-xml/blob/main/eng/acts/E-1.6.xml
- Alabama HB351: https://alison.legislature.state.al.us/files/pdf/SearchableInstruments/2026RS/HB351-enr.pdf
- Kenya: https://www.odpc.go.ke/wp-content/uploads/2024/02/TheDataProtectionAct__No24of2019.pdf ; Singapore: https://sso.agc.gov.sg/Act/PDPA2012 ; Nigeria GAID: https://ndpc.gov.ng/wp-content/uploads/2025/07/NDP-ACT-GAID-2025-MARCH-20TH.pdf
- Seychelles: https://www.infocom.sc/wp-content/uploads/2024/01/Act-24-2023-Data-Protection-Act-2023.pdf ; Saudi Arabia: https://dgp.sdaia.gov.sa ; Russia: https://www.rg.ru/2025/03/05/dannie-dok.html
- Madagascar: https://www.afapdp.org/wp-content/uploads/2018/05/Madagascar-L-2014-038-du-09-01-15-sur-la-protection-des-donnees-a-caractere-personnel.pdf
