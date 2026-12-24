# Mauritius checks: business and content

Run the sections that `scoping.md` marked as applicable: e-commerce and tax when the site sells or shows prices, cybersecurity and intellectual property for every site, accessibility for every site. Data protection checks are in `checks-mauritius.md`; licensed and regulated activities (finance, tourism, food, jobs, health, education...) are in `checks-mauritius-sectors.md`. **Law reviewed: 24 December 2026.** Legal background and sources: `mauritius-law-digest.md`. Letters A-N refer to the inventory in `repo-scan-playbook.md`.

Each check gives the **requirement** and its legal basis, what to **look for**, when it **fails**, the default **severity** and the **fix**. Use FAIL when the requirement is absent or contradicted, PARTIAL when a mechanism exists but is incomplete. Items marked *(pending)* are not in force: report them as "upcoming", not as breaches.

## E-commerce, consumer protection and tax (MU-ECOM)

Applies to sites that sell goods or services to consumers in Mauritius (shops, bookings, subscriptions, paid services). The Consumer Protection (Price and Supplies Control) Act 1998 is cited as "CPPSCA".

### MU-ECOM-01: Business identification

- **Requirement:** trade only under the registered business name (Business Registration Act 2002 s.10); "use and indicate on any document, whether electronically or otherwise" the **Business Registration Number (BRN)** in every transaction (BRA s.14(1); fine up to Rs 100,000); a company's name must be clearly stated in every written communication and every document creating a legal obligation (Companies Act 2001 s.38(1)); limited companies end in "Limited", "Ltd", "Limitée" or "Ltée" (s.32). Order confirmations, invoices and receipts are such documents. Displaying the legal name, BRN and contact details on the website itself is strongly recommended (whether a website is a "place of business" for the registration-card display rule in BRA s.8(11) is unsettled).
- **Look for:** A, B - footer, legal-information page, terms, order-confirmation e-mail templates, invoice templates. BRN formats: `C` + 8 digits (companies), `I` + 8 (individuals), `P` + 8 (partnerships/sociétés), `F` + 8, `LLP` + 6-8 digits, `LP` + 8.
- **Fails if:** order confirmations or invoices lack the legal name or BRN; a trading name is used with no legal name shown anywhere. When the site sells but the repo holds no confirmation, invoice or receipt template: report **PARTIAL** if the site itself does not identify the operator, and add the transaction documents to the MANUAL list.
- **Severity:** Medium (High for shops whose transaction documents omit the BRN).
- **Fix:** add legal name, BRN, address and contact to the footer or a legal-information page (`assets/legal-notice-template.md`) and to transactional templates.

### MU-ECOM-02: Price display

- **Requirement** (CPPSCA, which since 2024-2025 expressly covers "an online or any other electronic transaction", s.2 and s.7(2A)):
  - the **selling price** shown must include compulsory transport costs, taxes and other costs (s.2);
  - state whether **VAT is included, zero (zero-rated) or nil (exempt)**; for services, the price and VAT status must be available before supply (s.7);
  - **advertised or promoted goods** show the price with VAT and the words **"VAT INCLUSIVE"**, or "VAT NIL" (Consumer Protection (Product Advertisement and Promotion) Regulations 2012, GN 140 of 2012, reg 3);
  - prices in **Mauritian rupees** and Arabic numerals; if foreign currency is accepted, show the foreign price or the conversion rate and any commission, and that card payments are converted at the card scheme's rate (s.7B);
  - never charge more than the displayed price; if several prices are shown the lowest applies (ss.8, 8A); no misleading price indications "by any means whatever" (s.9); obvious errors may be corrected only with reasonable steps to inform buyers (s.9A);
  - only VAT-registered persons may show an amount as VAT (VAT Act s.20(5)).
  - Penalties: up to **Rs 500,000 and 7 years** for not showing the price or VAT status (s.7(3)); otherwise up to Rs 100,000 and 3 years (s.31); fixed-penalty notices, and repayment orders (s.32). The Price Label Regulations 2026 (GN 60 of 2026) set label formats for shops; whether they apply to web pages is unclear.
- **Look for:** N, L - product and cart components, currency formatting, VAT labels, delivery fees shown only at the last step, currency switchers.
- **Fails if:** prices without VAT status; mandatory fees added only at checkout; foreign-currency prices without the required disclosure; checkout total above the displayed price.
- **A charge only some buyers owe** (such as the tourist fee, MU-SECT-04) passes when it is shown beside the price with who pays, how much and when; recommend a total for each type of guest.
- **Severity:** High when a mandatory charge first appears at checkout or payment, or is never shown; Medium when it is announced on the product or shop page but left out of the displayed price; Medium otherwise.
- **Fix:** show all-in MUR prices with "VAT inclusive" (or zero/nil), delivery costs before checkout, and currency disclosures.

### MU-ECOM-03: Terms and conditions

- **Requirement:** consumers must get adequate information on their rights and obligations, and terms must not be "so adverse ... as to be detrimental" (Fair Trading Act 1979 s.4). **Since 25 September 2026**, where terms are negotiated by electronic communications, each party must provide the other with them "in a clear and accessible manner" and bears the consequences of not doing so (ETA s.14D, added by Act No. 5 of 2026).
- **Look for:** B, L - a terms page linked before purchase; content: seller identity, prices and VAT, delivery, payment, cancellation and returns, warranty, complaints, governing law and courts; whether terms are e-mailed or downloadable.
- **Fails if:** an online shop or booking site has no terms reachable before checkout.
- **Severity:** High for shops and booking sites; Low for brochure sites.
- **Fix:** `assets/terms-of-sale-template.md`; link before the order button; send them with the confirmation.

### MU-ECOM-04: Returns, refunds, warranty and complaints

- **Requirement:** Mauritius has **no general cooling-off right** for online purchases (the only statutory one found is the 72-hour right to withdraw from a token purchase, VAITOS s.33). The **legal guarantee against hidden defects** applies regardless of the seller's policy (Code Civil Mauricien arts 1641-1649; claims within a "bref délai"). Withholding information on consumers' rights or misleading them about it is an unfair practice (Fair Trading Act s.4).
- **Look for:** B - returns or refund policy, warranty wording, complaint contact.
- **Fails if:** no returns/refund/warranty information for a shop; wording such as "no refunds under any circumstances" that implies the legal guarantee does not exist.
- **Severity:** Medium.
- **Fix:** publish a clear returns, refunds and warranty policy that preserves the legal guarantee; add a complaints contact. EU/UK consumers have extra rights (EU-CONS-03, UK-02).

### MU-ECOM-05: Online contract formation

- **Requirement:** electronic contracts and records are valid (Electronic Transactions Act 2000 ss.5-14; wills and prescribed documents excluded, s.4(2)); rules on acknowledging receipt apply when a party asked for it or both agreed (s.13). **Since 25 September 2026** (Act No. 5 of 2026, Proclamation No. 16 of 2026): a product listing is an invitation to treat unless it clearly intends to bind (s.14A); contracts formed by automated systems such as chatbots are valid (s.14B); if the system gives a person **no opportunity to correct an input error**, they may withdraw the affected part, provided they notify promptly and have had no material benefit from it (s.14C). The section does not order a review step and creates no offence: without one, orders are exposed to withdrawal.
- **Look for:** L - a review step before the order button with the ability to edit quantities and details; an order acknowledgement e-mail or page; chatbot ordering flows.
- **Status:** never FAIL under Mauritian law. **PARTIAL** ("legal exposure, not a breach") when an order can be placed with no chance to correct it. No order acknowledgement: good practice. If the checkout is not in the repository: MANUAL. EU and UK buyers: EU-CONS-02, UK-02.
- **Severity:** Medium for no correction step; Low for no acknowledgement.
- **Fix:** add an order summary with edit links before payment; send an immediate acknowledgement.

### MU-ECOM-06: VAT invoices and MRA e-invoicing

- **Requirement:** VAT-registered sellers issue VAT invoices with the words "VAT INVOICE", supplier name, address, VAT number and BRN, serial number and date, description, value, VAT amount and rate (VAT Act 1998 s.20(2)); only registered persons may show VAT (s.20(5)). **E-invoicing** (s.20A; VAT (E-invoicing) Regulations 2023, GN 132 of 2023): fiscal invoices must be registered on the MRA platform and carry its QR code and invoice registration number. Phases: large taxpayers (turnover over Rs 100 million) since 15 May 2024; other taxpayers over Rs 100 million since 1 August 2025, over Rs 80 million since 30 June 2026, over **Rs 40 million since 1 September 2026**; anyone the MRA notifies. From 1 October 2026 the penalty is Rs 5,000 per day (capped at Rs 1 million per 12 months). VAT numbers are 8 digits; VAT registration threshold Rs 3 million (from 1 October 2025).
- **Look for:** L - invoice/receipt generation, e-invoicing integration (MRA API calls, QR codes, invoice registration numbers), VAT number shown.
- **Fails if:** an invoice template in the repo misses a mandatory field, or shows VAT when the seller is not registered. Otherwise MANUAL (turnover and VAT status are business facts).
- **Severity:** Medium (High if in an e-invoicing phase and invoices are not fiscalised).
- **Fix:** complete invoice templates; integrate MRA e-invoicing (https://www.mra.mu/index.php/e-invoicing).

### MU-ECOM-07: Promotions, coupons and giveaways

- **Requirement:**
  - A price reduction must show the **prior price = lowest price of the previous 30 days** (CPPSCA s.7C; perishables and products on sale for less than 30 days excepted).
  - **Coupons and gift vouchers** (Consumer Protection (Price and Supplies Control) (Coupons and Gift Vouchers) Regulations 2025, GN 64 of 2025): electronic codes included; terms, expiry and restrictions stated clearly; gift vouchers valid at least 6 months, honoured 3 months after expiry, holder notified 1 month before expiry; no bait advertising.
  - **Online giveaways, contests and "spin the wheel" draws** through the internet or social media are **lotteries** under the Gambling Regulatory Authority Act 2007 (s.2 definition, para (ba)) and need a licence (s.90), unless an exception applies (e.g. charitable or educational draws approved by the Police).
- **Look for:** N - sale badges and "was" prices, countdowns, coupon and gift-card features, contest or giveaway pages, spin-to-win widgets.
- **Fails if:** "was" prices known not to be the 30-day lowest price; voucher terms missing; a prize draw run without a licence. A "was" price with **no price history in the repo** is MANUAL (ask how it was set); say so if the perishables exception may apply.
- **Severity:** Medium (High for unlicensed lotteries).
- **Fix:** compute and store the 30-day lowest price; publish voucher terms; get GRA advice before running draws.

### MU-ECOM-08: Unfair practices and terms

- **Requirement:** the Fair Trading Act 1979 s.4 prohibits consumer trade practices that mislead, withhold adequate information on rights and obligations, apply undue pressure, or impose terms so adverse as to be detrimental. Misleading price indications are also an offence (CPPSCA s.9).
- **Look for:** B, N, L - fake scarcity or countdown timers, pre-selected paid add-ons, hard-to-cancel subscriptions, one-sided clauses ("we may change prices after your order", "we are not liable for anything"), fake or undisclosed incentivised reviews.
- **Fails if:** the code or content shows a claim that cannot be true for every visitor (a hard-coded stock count, a countdown that restarts on reload), a paid extra selected by default, a subscription with no online way to cancel, or a clause that removes the buyer's rights.
- **Severity:** High for false scarcity or urgency, fake reviews and other systematic dark patterns; Medium otherwise.
- **Fix:** remove the practice; rewrite the clauses in balanced terms.

### MU-ECOM-09: Payments

- **Requirement:** payment service providers need a Bank of Mauritius licence (National Payment Systems Act 2018 s.9); **fees must be shown where the customer initiates payment**, charged separately rather than deducted (s.13), with clear terms (s.14). **Payment aggregators** need a licence or approval, and this includes **marketplaces that collect payments for their sellers**; merchants "shall not retain any payment card data" after the transaction (Bank of Mauritius Guideline for Payment Aggregators, effective 31 August 2026, paras 1.1.1, 1.2.2, 2.4.5.3). Card data handling: SEC-13.
- **Look for:** L - provider SDKs, wallets or stored-value features you operate yourself, surcharges for card or mobile payments.
- **Fails if:** you hold customer funds, run a wallet or collect money for other sellers with no licence or licensed partner; card data is stored after payment; surcharges are hidden until after payment.
- **Severity:** High for unlicensed payment services (stored card data: Critical, SEC-13); Medium for undisclosed fees.
- **Fix:** use a licensed provider (for a marketplace, one that pays sellers directly); show fees before payment.

### MU-ECOM-10: Foreign suppliers of digital services

- **Requirement:** non-resident suppliers of digital or electronic services (apps, software, streaming, e-books, online ads, hosting, online-marketplace commissions...) to customers in Mauritius must register for and charge Mauritian VAT (VAT Act Part IIIA, s.14A; in force 1 January 2026). From **1 October 2026** only business-to-consumer supplies count and only above **Rs 3 million** a year. A customer is in Mauritius when two of: billing address, bank location, IP/geolocation, phone country code or other information point there (s.14A(4)).
- **Applies when:** the operator is outside Mauritius and sells digital services to Mauritian consumers.
- **Status:** MANUAL (registration is a business fact); flag when the code shows MUR pricing or Mauritius targeting by a foreign SaaS or app.
- **Severity:** Medium.

### MU-ECOM-11: Product safety and restricted products

- **Requirement:** goods must meet general safety requirements and safety regulations, and goods under a prohibition notice must not be supplied (Consumer Protection Act 1991 ss.3-5; Consumer Protection (Safety Requirements) Regulations 2019, GN 142 of 2019). Restricted products: see MU-SECT-05 and MU-SECT-08.
- **Status:** MANUAL for the product range; flag listings of obviously restricted goods.
- **Severity:** Medium.

### MU-ECOM-12: Goods banned or limited for sale

- **Requirement:** no sale or supply of listed non-biodegradable **single-use plastic** items: cutlery, plates, cups, bowls, trays, straws, stirrers, takeaway containers and lids (Environment (Control of Single Use Plastic Products) Regulations 2020, GN 156 of 2020, reg 4; plastic redefined by GN 97 of 2025; not Rodrigues; until 14 January 2027 the Ministry of Environment exempts local food manufacturers holding its authorisation, only for cups and bowls for dairy, dessert, margarine and hot-filled products and for modified-atmosphere trays). Certain **dog breeds** and their crosses, including pit bull types, Boerboel, Dogo Argentino, Fila Brasileiro and Japanese Tosa, may not be sold or advertised (Animal Welfare Act 2013 s.36(1), in force since 30 October 2013; up to Rs 500,000 and 10 years). Tobacco and vapes: MU-SECT-08. Medicines: MU-SECT-05.
- **Look for:** N, L - catalogue items, cutlery add-ons at checkout, classifieds categories and breed lists.
- **Fails if:** a listed plastic item is sold with no sign that it is biodegradable or reusable; a listed breed is offered or can be posted.
- **Severity:** Medium for plastics (the material itself is MANUAL); High for a listed breed.
- **Fix:** remove the item, or state the compliant material and keep proof.

## Cybersecurity and online content (MU-CYB)

### MU-CYB-01: Cybersecurity obligations and critical infrastructure

- **Requirement:** the Cybersecurity and Cybercrime Act 2021 (Act No. 16 of 2021) criminalises attacks on systems and data, and gives the police preservation (s.26) and production orders (s.27, including for any service provider offering services in Mauritius). Owners of **critical information infrastructure** (designated sectors: financial services, public service, ICT and broadcasting, energy and water, transport; Critical Information Infrastructure Designation Regulations 2026, GN 113 of 2026, in force 1 June 2026) must follow directions (s.34), **report incidents** affecting national security, public safety or the public interest (s.35), and commission an **annual independent IT security audit** (s.37).
- **Look for:** A (sector), H (security posture), I (incident procedure).
- **Status:** MANUAL for designation; for ordinary sites, report the SEC-* findings and recommend voluntary reporting to CERT-MU through **Cyber@86999** (call 86999), which replaced MAUCORS+ on 10 December 2026.
- **Severity:** High for designated CII without audit or incident reporting; otherwise covered by SEC-*.

### MU-CYB-02: Ability to answer preservation and production orders

- **Requirement:** service providers must be able to preserve traffic data for 90 days (extendable) and produce subscriber information when ordered (ss.26-27); tipping off the subject of an investigation is an offence (s.24).
- **Look for:** H, I - log retention, an internal contact for law-enforcement requests.
- **Status:** MANUAL. **Severity:** Low.

### MU-CYB-03: User-generated content and moderation

- **Requirement:** the administrator of an online account (including pages and groups on social networks and similar services) must **moderate and control "undesirable content"** brought to its attention by an investigatory authority such as the police (CCA 2021 s.23; up to Rs 1 million and 20 years; restated in a MITCI communiqué of August 2026). "Undesirable content" covers deceptive or inaccurate content posted to defame, threaten, abuse or mislead, content threatening public health, safety or national security, and content promoting racism. Related offences: harmful messages (ICT Act 2001 s.46(ga)), fake profiles, cyberbullying, revenge pornography (CCA ss.16-19), defamation (Criminal Code s.288), false news (s.299), racial hatred (s.282), identifying child victims, witnesses or offenders (Children's Act 2020 s.27). Network providers that merely provide access are protected (ETA s.9), but whether a host is protected is unclear.
- **Look for:** C, N - comments, reviews, forums, uploads, marketplaces, community pages; a report button, moderation queue, takedown contact.
- **Fails if:** user content is published with no way to report it and no takedown process.
- **Severity:** Medium (High for large communities or marketplaces).
- **Fix:** report/flag feature, moderation workflow, contact point for authorities, terms covering prohibited content.

## Intellectual property (MU-IP)

### MU-IP-01: Licensed content, fonts and software

- **Requirement:** publishing or communicating a protected work without the **written** authorisation of the owner or the collecting society is an offence (Copyright Act 2014 s.56, as amended in 2017; up to Rs 300,000 and 2 years, repeat offences up to Rs 500,000 and 8 years); online infringement is also an offence under CCA 2021 s.21. Copyright lasts life plus 70 years (2017 amendment).
- **Look for:** N - images, videos, music, fonts and icon packs without licence files or attribution; scraped content; open-source licences requiring notices.
- **Status:** MANUAL for licences; flag obvious third-party assets.
- **Severity:** Medium.
- **Fix:** keep licence records, attribute where required, replace unlicensed assets, add open-source notices.

### MU-IP-02: Names, trademarks and restricted words

- **Requirement:** registered marks are protected for 10 years, renewable (Industrial Property Act 2019 ss.97-98; knowing infringement up to Rs 250,000 and 5 years, s.139). Only banks may use the word "bank" (or derivatives, in any language) in business names, letterheads, notices or advertisements (Banking Act 2004 s.4); "insure", "assure", "reinsure" or "underwrite" in a business name needs FSC approval (Insurance Act 2005 s.120).
- **Look for:** N - use of ®, others' brands in domain names or ads, "bank" or "insurance" in names and copy.
- **Severity:** Medium (High for unauthorised "bank" use).

### MU-IP-03: National flag, coat of arms and seal

- **Requirement:** without the **Prime Minister's written authorisation**, no use of the Arms of Mauritius, or of the National Flag "or any image thereof", in business or advertising, and no sale of articles bearing them (National Flag, Arms of Mauritius, National Anthem and Other National Symbols of Mauritius Act 2022, Act No. 5 of 2022, s.15; up to Rs 100,000 and 2 years). Wrong colours are no defence (s.16(2)).
- **Look for:** N - `flag-mu`, `mu.svg`, the 🇲🇺 emoji, coat-of-arms images, souvenir products, a design that looks like a government site.
- **Fails if:** a commercial site uses the arms, or the flag as branding or on goods, with no authorisation on record.
- **Severity:** High for the arms or anything implying official status; Medium for the flag as branding or on goods; Low for a flag icon in a language or country selector (within the literal words, but whether it would be pursued is unknown: say so).
- **Fix:** remove it, use text ("Mauritius", "EN / FR"), or obtain the authorisation.

### MU-IP-04: Photos, videos and testimonials of people

- **Requirement:** everyone has the right to respect for private life (Code Civil Mauricien art. 22: courts can order urgent measures); a recognisable photo is personal data and needs a lawful basis and notice (DPA ss.23, 28); children below 16: parental consent (s.30).
- **Look for:** N - staff, customer, event or school photos; testimonials with names or faces; user photos reused from social media.
- **Status:** MANUAL for releases and consent. **Fails if:** the content shows that people were not asked, or identifies children with no sign of consent.
- **Severity:** Medium (High for children, patients or special-category data).
- **Fix:** keep written releases, remove on request, prefer photos without identifiable people.

## Accessibility (MU-A11Y)

### MU-A11Y-01: Equal access for persons with disabilities

- **Requirement:** anyone providing goods, services or facilities "for payment or otherwise" must not discriminate in refusing them or in their terms or manner of provision (Equal Opportunities Act 2008 s.18), including indirectly through unjustifiable conditions (s.6); "status" includes impairment. Complaints go to the Equal Opportunities Commission within 12 months. The Protection and Promotion of the Rights of Persons with Disabilities Act 2024 (Act No. 1 of 2024) will make disability discrimination an offence (s.5) once proclaimed; the Attorney-General's portal listed it as "Not into operation" on 24 December 2026. Mauritius ratified the UN CRPD on 8 January 2010 (Art. 9.2(g): access to ICT and the internet). There is **no binding web-accessibility standard** in Mauritius: WCAG 2.2 AA is the recommended benchmark to reduce discrimination risk.
- **Look for:** M - run the A11Y-* checks.
- **Severity:** inherit from A11Y-* (an inaccessible checkout or booking flow is High). This is a roll-up: cite the A11Y IDs here but do not count it again in the severity totals.

## Sources

- Electronic Transactions Act 2000: https://www.icta.mu/documents/2021/08/eta.pdf ; Electronic Transactions (Amendment) Act 2026: https://www.icta.mu/documents/2026/06/ETA_Act2026.pdf
- Consumer Protection (Price and Supplies Control) Act 1998 and regulations: https://commerce.govmu.org/Pages/Legislations/Acts-and-Regulations.aspx
- Business Registration Act 2002 (consolidated 31 Aug 2026): https://companies.govmu.org/cbrd/wp-content/uploads/2026/09/BusinessRegistrationAct2002-31-08-2026.pdf
- VAT Act 1998: https://www.mra.mu/download/VATAct.pdf ; MRA e-invoicing: https://www.mra.mu/index.php/e-invoicing
- Cybersecurity and Cybercrime Act 2021: https://www.icta.mu/documents/2021/12/cybersecurity_act_2021.pdf ; ICT Act 2001: https://www.icta.mu/documents/2026/03/ict_act.pdf
- Copyright Act 2014: https://www.icta.mu/documents/2021/08/copyright2014.pdf
- Payment aggregators: https://bom.mu/sites/default/files/guideline_for_payment_aggregators_0.pdf
- Product Advertisement and Promotion Regulations 2012: https://www.mcci.org/media/35764/consumer-protection-product-advertisement-and-promotion-regulations-2012.pdf ; single-use plastics: https://mra.mu/download/GN156of2020-EnvironmentProtectionRegulations2020.pdf and the communiqué of 18 December 2025 https://environment.govmu.org/Documents/communique/2025/Final%20Communiqu%C3%A9%20-%2014%20January%202027%20(3).pdf
- National symbols Act 2022: https://mauritiusassembly.govmu.org/mauritiusassembly/wp-content/uploads/2023/03/act0522.pdf ; Animal Welfare Act 2013: https://mauritiusassembly.govmu.org/mauritiusassembly/wp-content/uploads/2023/03/Act1913.pdf ; Code Civil Mauricien: https://attorneygeneral.govmu.org/Documents/Laws%20of%20Mauritius/A-Z%20Acts/C/Code%20Civil%20Mauricien.pdf
- Gambling Regulatory Authority Act 2007: https://www.mra.mu/download/GRAActConsolidated.pdf
- Protection and Promotion of the Rights of Persons with Disabilities Act 2024: https://mauritiusassembly.govmu.org/mauritiusassembly/wp-content/uploads/2024/04/act0124.pdf
- Other Acts and regulators: `mauritius-law-digest.md` section 2.