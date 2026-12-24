# EU checks

Run when `scoping.md` marks the EU pack as applicable. Mauritius checks always come first. **Law reviewed: 24 December 2026.** Items marked *(unverified)* come from secondary sources; say so in the report. Use FAIL when a requirement is absent or contradicted and PARTIAL when a mechanism exists but is incomplete. UK, US, Switzerland and other countries: `checks-international.md`.

**Which sections to run**

| The site | Checks |
|---|---|
| Any site with EU visitors it targets or tracks | EU-GDPR-*, EU-COOK-*, EU-EAA-01 (services to consumers) |
| Sells to EU consumers | EU-CONS-*, EU-FR-02 for France or Réunion |
| Ships goods to the EU | also EU-PROD-01, EU-TAX-01 |
| Tours, or hotel bundles with flights, cars or excursions | also EU-TRAVEL-01 |
| Calls people in France or collects leads for that | EU-FR-01 |
| User content or a marketplace | EU-DSA-01 |
| AI features | EU-AI-01, EU-GDPR-06 |
| SaaS or hosting / installed apps | EU-SAAS-01 / EU-APP-01 |

## European Union (incl. France, Réunion and Mayotte)

Réunion and Mayotte are EU outermost regions (TFEU Arts 349 and 355(1)): EU law applies there in full, so serving customers in Réunion means serving the EU.

### EU-GDPR-01: Does the GDPR apply, and is an EU representative named?

- **Applies when** (GDPR Art. 3(2)): the site **offers goods or services to people in the EU** or **monitors their behaviour** in the EU.
  - Targeting factors (EDPB Guidelines 3/2018): an EU country named; tourism activity aimed at EU residents; EU addresses/phone numbers (+33, +262) or `.fr/.re/.eu` domains; travel directions from the EU; EU customer testimonials; **a currency other than the one used in the trader's country** (EUR prices); delivery to the EU. Mere accessibility is not enough (Recital 23). French or English alone is a weak signal in Mauritius.
  - Monitoring: behavioural advertising, cookie or fingerprint tracking, profiling, location-based marketing.
- **Requirement:** a non-EU controller covered by Art. 3(2) must designate in writing a **representative in the EU** (Art. 27) unless processing is occasional, low-risk and involves no large-scale special-category data. Ongoing EU sales are not "occasional". Name the representative in the privacy notice (Art. 13(1)(a)).
- **Repo evidence:** A (EUR prices, shipping zones, locales `fr-FR`/`fr-RE`, hreflang), F (ad pixels, analytics), B (privacy notice text).
- **Severity if missing:** High (Art. 27 breaches can reach EUR 10 million or 2% of turnover).
- **Fix:** document the applicability analysis; appoint and name an EU representative; add GDPR sections to the notice (see `assets/privacy-notice-template.md`).

### EU-GDPR-02: Privacy notice content (Arts 12-14)

- **Requirement** on top of the Mauritian s.23(2) items: legal basis **for each purpose** and the legitimate interests relied on; the EU representative; recipients; **transfers and safeguards**; retention; rights including **data portability**; the right to complain to a **supervisory authority** (e.g. CNIL); automated decisions; source of data not collected from the person (Art. 14). Concise, intelligible, easily accessible (Art. 12).
- **Repo evidence:** B (read the notice), C (just-in-time notices at forms).
- **Severity:** Medium (High if no notice at all).
- **Fix:** add the missing items; keep one notice that satisfies both the DPA 2017 and the GDPR.

### EU-GDPR-03: Consent, children and rights handling

- **Consent** (Arts 4(11), 7): freely given, specific, informed, unambiguous; provable; as easy to withdraw as to give; not bundled with terms.
- **Children** (Art. 8), age below which parental consent is needed for information-society services: 13 (BE, EE, FI, LV, MT, PT, SE), 14 (AT, BG, CY, IT, LT, ES), 15 (CZ, DK, FR, GR, SI), 16 (HR, DE, HU, IE, LU, NL, PL, RO, SK). Mauritius itself uses 16 (DPA s.30), which also satisfies every EU threshold.
- **Rights** (Arts 12, 15-22): answer within one month (extendable by two); portability for data given on consent or contract.
- **Repo evidence:** C (checkboxes, age fields), G (consent logs), I (deletion/export features).
- **Severity:** High for invalid consent or children's data; Medium for missing rights tooling.

### EU-GDPR-04: Accountability duties

- Processor contracts (Art. 28), records of processing (Art. 30), security (Art. 32), breach notice to the authority within **72 hours** (Art. 33) and to individuals if high risk (Art. 34), DPIA for high-risk processing (Art. 35), DPO where core activities involve large-scale monitoring or special data (Art. 37).
- **Repo evidence:** I (incident docs, records), H (security). Mostly MANUAL.
- **Note:** the EU "Digital Omnibus" proposals (96-hour, high-risk-only breach notices; cookie rules moved into the GDPR as Arts 88a-88b) were **still not adopted** on 24 December 2026 (Parliament's committees have not voted). Audit against current law: 72 hours, and ePrivacy Art. 5(3) for cookies.

### EU-GDPR-05: International transfers

- Mauritius has **no EU adequacy decision**. Collecting data directly from EU users is not itself a transfer (EDPB Guidelines 05/2021), but a Mauritian processor working for an EU client (call centres, BPO, software houses) receives transfers that need **standard contractual clauses** or another Chapter V tool. Onward transfers to the US need the EU-US Data Privacy Framework or SCCs.
- **Repo evidence:** F (vendors), D (hosting regions). Mostly MANUAL (contracts).
- **Severity:** Medium (High for large-scale or sensitive data).

### EU-GDPR-06: Special categories and automated decisions

- **Special categories** (Art. 9): health, religion, ethnic origin, biometrics, sexual orientation, political opinions and trade union membership need an Art. 9(2) ground, for a website usually **explicit consent**. Criminal-offence data: Art. 10.
- **Automated decisions** (Art. 22): no decision based solely on automated processing with legal or similarly significant effects, unless necessary for a contract, authorised by law or based on explicit consent; then offer human intervention and a way to contest it (Art. 22(3)). The notice explains the logic and consequences (Art. 13(2)(f)).
- **Repo evidence:** C, D (health, dietary, religion fields), K (scoring, approvals, chatbots that decide).
- **Severity:** High. Same facts as MU-DPA-07 and MU-DPA-20: report the root cause once, under the Mauritian ID.
- **Fix:** as for MU-DPA-07 and MU-DPA-20.

### EU-COOK-01: Prior consent for non-essential cookies and trackers

- **Requirement** (ePrivacy Directive 2002/58/EC Art. 5(3)): storing or reading information on a device needs **prior consent** unless strictly necessary for a service the user asked for, or solely for transmission. It covers cookies, local storage, tracking pixels, URL tracking and fingerprinting even without personal data (EDPB Guidelines 2/2023). Authorities such as the CNIL act directly against non-EU sites.
- **Apps:** SDKs in mobile apps are covered too, and an operating-system permission does not replace consent (MOB-12).
- **Repo evidence:** E, F, G. A tracker loaded unconditionally in the global layout, or a cookie set on first render, is a failure.
- **Severity:** High.
- **Fix:** gate every non-essential script and cookie behind opt-in (see `remediation-patterns.md`).

### EU-COOK-02: Banner design

- No pre-ticked boxes (CJEU Planet49, C-673/17); **"Reject all" on the first layer**, as easy and visible as "Accept all"; no deceptive colours or wording; no "legitimate interest" for cookies; nothing wrongly labelled "essential"; information on purposes, vendors and durations (EDPB Cookie Banner Taskforce report, Jan 2023; CNIL recommendation).
- **Repo evidence:** G (CMP configuration or custom banner component).
- **Severity:** High for missing reject option or pre-ticked categories; Medium for other design issues.

### EU-COOK-03: Withdrawal and renewal of choices

- Consent must be as easy to withdraw as to give: a persistent "Cookie settings" link or icon. The CNIL recommends keeping both consent and refusal for **6 months** before asking again.
- **Severity:** Medium.

### EU-COOK-04: Google Consent Mode v2 and ad-tech frameworks

- Not law but a Google policy: for EEA, UK and Swiss users, Google's advertising features (Google Ads conversion tracking and remarketing, and Google Analytics 4 when linked to Google Ads or with Google signals or ads personalisation) require Consent Mode v2 signals (`ad_storage`, `analytics_storage`, `ad_user_data`, `ad_personalization`). A GA4-only site without ads features does not strictly need it, but it is still the simplest way to wire consent to Google tags. AdSense/Ad Manager require a Google-certified IAB TCF CMP. In "advanced" mode Google receives cookieless pings before consent, which regulators may treat as device access: prefer "basic" mode or document the analysis.
- **Repo evidence:** G (`gtag('consent', 'default', ...)` placed before Google tags, defaults `denied`).
- **Severity:** Medium.

### EU-COOK-05: Cookie inventory and lifetimes

- A cookie policy (or section) listing each cookie/tracker, purpose, provider and duration. The CNIL audience-measurement exemption requires first-party, non-shared statistics, cookies lasting at most **13 months** and data kept at most **25 months**.
- **Severity:** Medium (Low for lifetimes only).

### EU-COOK-06: Session replay

- **Applies when** a replay or heatmap tool records EU visitors (Hotjar, Clarity, FullStory, LogRocket, PostHog or Sentry replay).
- **Requirement** (CNIL recommendation of 8 October 2026, interpreting the consent rule of EU-COOK-01 and the GDPR; it covers publishers outside the EU that fall under GDPR Art. 3(2)): prior consent; session replay **named on the first layer** of the banner; each purpose stated; forms, text and account data masked by default; sampling and short retention.
- **Repo evidence:** F, G - replay started before consent, consent text that never mentions recording, `maskAllInputs: false`, `maskAllText: false`.
- **Severity:** High without consent or with unmasked forms; Medium when only the first-layer wording is missing.
- **Fix:** start replay from the consent callback, mask everything by default, name it in the banner.

### EU-COOK-07: Tracking pixels in e-mails

- **Requirement** (CNIL recommendation of April 2026): consent for open tracking, except pixels used only for authentication security or strictly limited deliverability (cleaning inactive addresses), and only in e-mails the person asked for.
- **Repo evidence:** J - 1x1 images in e-mail templates; `open_tracking`, `trackOpens` or similar settings in the mail provider's SDK calls; sign-up forms that do not mention it. Settings in the vendor's dashboard are MANUAL.
- **Severity:** Medium.
- **Fix:** turn open tracking off by default, or collect separate consent for it.

### EU-CONS-01: Pre-contractual information for online sales

- **Applies when** the trader directs its activities to EU consumers: their country's mandatory consumer law applies (Rome I Art. 6) and they can sue at home (Brussels Ia Arts 17-18; CJEU Pammer/Alpenhof).
- **Requirement** (Consumer Rights Directive 2011/83/EU Art. 6): trader identity, address and contacts; main characteristics; **total price including taxes and delivery**; payment, delivery and complaint arrangements; withdrawal information; legal guarantee; whether the price is personalised. Delivery restrictions and accepted payment methods shown at the start of checkout (Art. 8(3)).
- **Repo evidence:** N (prices, fees), B (terms), L (checkout flow).
- **Severity:** High for no price or no trader identity at all; Medium when they are incomplete (trading name only, total without delivery) and otherwise. Attach it to the matching Mauritian finding (MU-ECOM-01, 02, 03).

### EU-CONS-02: Order button and pre-ticked extras

- The final button must say **"order with obligation to pay"** or an unambiguous equivalent ("Buy now", "Pay now"); "Continue" or "Submit" fails (CRD Art. 8(2)). For hotels and tours, "Book now" or "Complete booking" is not enough unless the button itself makes the payment obligation clear (CJEU C-249/21, Fuhrmann-2). Additional paid options must not be pre-selected (Art. 22).
- **Repo evidence:** L (checkout components). If the final step is not in the repository (a "Continue" that leads elsewhere): MANUAL.
- **Severity:** High (the consumer is not bound if the button is wrong).

### EU-CONS-03: Right of withdrawal and the withdrawal button

- **14 days** to withdraw from distance contracts, extended by up to 12 months if the consumer was not informed; refund within 14 days; model withdrawal form (CRD Arts 9-16, Annex I).
- **Since 19 June 2026** (CRD Art. 11a, inserted by Directive (EU) 2023/2673): every online distance contract **that carries a right of withdrawal** needs a prominent **withdrawal function** labelled "withdraw from contract here" (French: « renoncer au contrat ici ») or equally clear, reachable without hurdles such as an app download, available throughout the withdrawal period, leading to a short form (name, contract, email) and a separate **"confirm withdrawal"** button (« confirmer la rétractation »), followed by a time-stamped acknowledgement on a durable medium.
- **Exceptions that matter for Mauritius** (Art. 16): no withdrawal right for accommodation (other than residential), car rental, catering and leisure services booked for a **specific date or period** (Art. 16(l)), goods made to the consumer's specifications or clearly personalised (16(c)), **goods liable to deteriorate or expire rapidly**, such as cakes and fresh food (16(d)), sealed hygiene goods once unsealed (16(e)), and digital **content** once supplied with consent (16(m)). Hotels, tours, car rentals and food sellers must still say that no withdrawal right applies.
- **Subscriptions:** the digital-content exception does not cover digital **services**. The CJEU held on 9 July 2026 that a streaming subscription whose offering is "of a dynamic nature" is a digital service, so the 14-day right stays (C-234/25, Sky Österreich). A checkbox such as "I agree to immediate access and lose my right of withdrawal" on a streaming subscription is a signal of non-compliance; treating SaaS and memberships the same way is the safe reading, not a ruling.
- **Repo evidence:** B (terms), L (account/order pages for the withdrawal function).
- **Severity:** High for shops selling goods/services to EU consumers.

### EU-CONS-04: Prices, promotions and reviews

- Price reductions must show the **lowest price of the previous 30 days** (Price Indication Directive Art. 6a, inserted by Directive (EU) 2019/2161; CJEU C-330/23); member states may set different rules for goods liable to deteriorate or expire rapidly (Art. 6a(3)). State whether and how reviews are verified; fake or undisclosed incentivised reviews are banned; no false countdowns or scarcity claims (Unfair Commercial Practices Directive, Annex I).
- **Repo evidence:** N (sale badges, "was" prices, review widgets, countdown components).
- **Severity:** Medium (High for fake reviews or fake urgency).

### EU-CONS-05: Reserved

Not used (merged into EU-CONS-04). Kept so that check IDs stay stable.

### EU-CONS-06: Outdated ODR link

- The EU Online Dispute Resolution platform **closed on 20 July 2025** (Regulation (EU) 2024/3228). Remove links to `ec.europa.eu/consumers/odr` and the related wording.
- **Severity:** Low.

### EU-CONS-07: Green claims

- **Applies** through national law from 27 September 2026 (Directive (EU) 2024/825). Transposition is uneven: name the target country and check its status (on 24 December 2026 France had not: its bill, no. 2518, was still at first reading in the National Assembly).
- **Requirement:** no generic claims ("eco-friendly", "green") without recognised excellent environmental performance; no sustainability label that is not based on a certification scheme or a public authority; no claim about the whole business when only part qualifies; **no "carbon neutral" product claim based on offsetting**. Claims about future performance need a detailed, independently verified plan.
- **Repo evidence:** B, N - "eco-friendly", "sustainable", "carbon neutral", "écologique", "respectueux de l'environnement", "neutre en carbone"; home-made leaf badges. Common on hotel, tour and craft sites.
- **Severity:** Medium (High for offset-based neutrality claims or invented labels).
- **Fix:** replace with a specific, provable statement next to the claim.

### EU-CONS-08: Notice on the legal guarantee

- **Applies** to shops selling **goods** to EU consumers, from 27 September 2026 through national law (same Directive; designs in Regulation (EU) 2025/1960).
- **Requirement:** show the harmonised notice on the legal guarantee of conformity (at least two years); show the "GARAN" label where a producer offers a free durability guarantee of more than two years.
- **Repo evidence:** B, N - product, checkout and terms templates.
- **Status:** MANUAL unless you have a source for the national transposition. **Severity:** Medium.

### EU-PROD-01: Product safety information on listings

- **Applies** since 13 December 2024 to consumer products offered online **to EU consumers**, wherever the seller is (Regulation (EU) 2023/988, Art. 4): crafts, textiles, model ships, jewellery. **Food**, living plants and antiques are excluded, and products with their own EU safety law (toys, cosmetics) are only partly covered (Art. 2).
- **Requirement:** a responsible person established in the EU (Art. 16). Each offer shows the manufacturer's name, postal and electronic address; the same for the EU responsible person if the manufacturer is outside the EU; a picture, type and identifier; warnings in the consumer's language (Art. 19).
- **Repo evidence:** N - product schema and templates with no manufacturer, responsible-person or warning fields, while shipping zones include EU countries.
- **Severity:** High for goods shipped to the EU.
- **Fix:** add the fields; appoint a responsible person; or stop shipping there.

### EU-TAX-01: Duties, fees and VAT on parcels

- **Applies when** the shop ships goods to EU consumers from Mauritius.
- **Requirement:** the total price includes taxes and charges, or the site says clearly that they may be due (CRD Art. 6(1)(e)).
- **Facts to check the wording against:** the EUR 150 duty exemption ended on 1 July 2026: EUR 3 per item applies to consignments up to EUR 150 (Regulation (EU) 2026/382), plus a EUR 2 per item handling fee since 1 November 2026 (Delegated Regulation (EU) 2026/2152). Goods of Mauritian origin can avoid the EUR 3 duty only when VAT was not collected through the IOSS and a full (H1) customs declaration is made. No exemption from the EUR 2 fee was found. Non-EU sellers need an intermediary to use the IOSS, which excludes excise goods such as rum.
- **Repo evidence:** L, N - EU shipping zones with no tax or duty logic; "no customs under EUR 150", "duty free".
- **Severity:** Medium (High if the site promises no charges).
- **Fix:** show duties and fees at checkout, or a clear notice; remove outdated text. Tax set-up is MANUAL: refer to an adviser.

### EU-TRAVEL-01: Package travel

- **Applies** to organisers outside the EU that sell packages in a member state or direct their sales there "by any means" (Directive (EU) 2015/2302, Art. 17(1)). A **package** combines at least two different travel services (transport, accommodation, vehicle rental, another tourist service) for the same trip, sold together or at an inclusive price. **Not** a package: under 24 hours without an overnight stay; a hotel stay with airport transfer, meals or on-site spa; minor add-ons that are not an essential feature.
- **Requirement:** before booking, the standard information form (Annex I) and the Art. 5 details: organiser and contacts, itinerary, total price and payment schedule, minimum numbers, passport, visa and health information, cancellation terms, insurance. **Insolvency protection** under the law of the customer's country.
- **Repo evidence:** B, L, N - "package", "forfait", "séjour", hotel plus car or excursion bundles, with EUR prices or `fr-FR` locale; no standard form or insolvency wording. The security itself is MANUAL.
- **Severity:** High.
- **Fix:** add the form and details to the booking flow; take advice on insolvency security, or sell through an EU organiser. A revised Directive (EU) 2026/1024 applies from 29 March 2029.

### EU-FR-01: Telephone marketing to France

- **Applies** to call centres, lead-generation forms and advertisers calling consumers in France, including Réunion. The rule binds the business that calls; how it reaches an offshore call centre is not settled in the official texts found, but French clients impose it by contract.
- **Requirement** since 11 August 2026 (Code de la consommation L.223-1): no commercial call without **prior consent**, except about a current contract. Consent uses a separate unticked box naming the caller and the goods or services, lasts at most one year and can be withdrawn; keep proof for three years. Calls Monday to Friday, 10:00-13:00 and 14:00-20:00.
- **Repo evidence:** C, D, G - phone fields with `+33` or `+262`, "être rappelé" forms, lead exports to a CRM or dialler, with no separate call consent, timestamp, wording version or expiry.
- **Severity:** High for French lead generation; otherwise N/A.
- **Fix:** separate box; store who, what, when and the wording; expire after 12 months.

### EU-FR-02: French site notices and language

- **Applies when** the site targets consumers in France, Réunion or Mayotte. Enforcement against a business with no French presence is uncertain: say so.
- **Requirement:** *mentions légales* with publisher identity and contacts, publication director, and the **host's name, address and phone**; a consumer mediator named on the site and in the terms (Directive 2013/11/EU covers traders established in the EU; a seller established only outside it is reported not to be bound *(French law unverified)*, so do not mark FAIL for this alone); **French language** for offers, descriptions, guarantee terms and invoices (Loi Toubon, Art. 2); an online cancellation function for subscriptions concluded online.
- **Repo evidence:** B, L - no `mentions-legales` route, no host details, English-only checkout with shipping to France.
- **Severity:** Medium.
- **Fix:** the French section of `assets/legal-notice-template.md`.

### EU-SAAS-01: Leaving a cloud service (Data Act)

- **Applies** to SaaS and hosting providers with EU customers, wherever established (Regulation (EU) 2023/2854, Art. 1(3)), since 12 September 2025.
- **Requirement:** contract terms on switching: at most 2 months' notice, a transition of at most 30 days, data retrieval for at least 30 days, then erasure (Art. 25); **on the website**, the jurisdiction of the infrastructure and the measures against foreign government access to non-personal data (Art. 28). Switching charges are banned from **12 January 2027**.
- **Repo evidence:** B, I - SaaS terms with no exit clause, no data export, exit fees on the pricing page.
- **Severity:** Medium.

### EU-APP-01: Cyber Resilience Act reporting

- **Applies** to makers of **installed** software supplied commercially in the EU, free or paid: mobile and desktop apps, browser extensions. Ordinary websites and browser-only web apps are outside, unless they support a product's function (Commission guidance C/2026/6013).
- **Requirement** (Regulation (EU) 2024/2847, Art. 14), since **11 September 2026**: report actively exploited vulnerabilities and severe incidents through the EU reporting platform, with an early warning in **24 hours** and a notification in **72 hours**, then a final report; inform users. Full product duties apply from 11 December 2027.
- **Repo evidence:** H, I - React Native, Flutter, Electron, Swift or Kotlin projects; no vulnerability contact, no such step in the incident plan.
- **Severity:** Medium (High for apps actively sold in the EU).
- **Fix:** add the step to `assets/breach-response-plan.md`; publish a vulnerability contact (SEC-15).

### EU-DSA-01: Digital Services Act (intermediaries only)

- **Applies when** the service hosts or transmits **third-party** content for EU users: reviews, comments, forums, uploads, classified ads, marketplaces. A shop selling only its own products is not an intermediary.
- **Requirement** (Regulation (EU) 2022/2065): contact points for authorities and users (Arts 11-12); a written **legal representative in the EU** for non-EU providers (Art. 13); terms explaining content moderation (Art. 14); notice-and-action mechanism for hosting services (Art. 16) and statements of reasons (Art. 17); for online platforms: no dark patterns (Art. 25), ad labelling (Art. 26), protection of minors and no profiling-based ads to minors (Art. 28). Micro and small enterprises are exempt from most platform duties (Art. 19).
- **Repo evidence:** C (UGC features), B (terms), report/flag buttons.
- **Severity:** Medium (High for marketplaces).

### EU-EAA-01: European Accessibility Act

- **Applies since 28 June 2025** to e-commerce services (and banking, e-books, ticketing, transport booking) offered to EU consumers, including by non-EU traders. **Micro-enterprises providing services** (fewer than 10 staff and turnover or balance sheet up to EUR 2 million) are exempt.
- **Requirement** (Directive (EU) 2019/882): meet the accessibility requirements of Annex I; publish accessibility information in the terms or a statement (Annex V); document any disproportionate-burden claim. **No harmonised standard was found cited under this Directive** (EU Publications Office database, 24 December 2026; check again before relying on it), so meeting a standard gives no legal presumption of conformity (Art. 15). Benchmarks: EN 301 549 v3.2.1 (WCAG 2.1 AA), cited only for public-sector sites, and v4.1.1 (WCAG 2.2), published in September 2026. Audit against WCAG 2.2 AA. Enforcement is national (in France the DGCCRF supervises e-commerce; company fines are EUR 7,500, or EUR 15,000 for repeat offences, per service and per obligation, according to the government's France Num site).
- **Repo evidence:** M, B (accessibility statement).
- **Severity:** High for in-scope shops; otherwise see A11Y checks.

### EU-AI-01: AI Act transparency

- **Applies** to providers and deployers outside the EU when the AI output is used in the EU (Regulation (EU) 2024/1689 Art. 2(1)(c)). Article 50 has applied **since 2 August 2026** (not delayed by the AI omnibus, Regulation (EU) 2026/1744; since **2 December 2026** the marking duty of Art. 50(2) also covers generative systems placed on the market before 2 August 2026).
- **Requirement:** tell people they are interacting with an AI system at the **first interaction** unless obvious (Art. 50(1), (5)); mark AI-generated audio, image, video and text in machine-readable form (Art. 50(2)); disclose deepfakes and AI-generated text published to inform the public unless human-edited (Art. 50(4)). Prohibited practices (Art. 5) apply since 2 February 2025; since 2 December 2026 they also cover AI that creates realistic intimate images of an identifiable person without consent, and child sexual abuse material (Art. 5(1)(ba), (bb)). High-risk system duties are postponed to 2 December 2027 (Annex III) and 2 August 2028 (Annex I).
- **Who owes it:** Art. 50(1) and (2) bind the **provider** (who builds the system or offers it under its own name). A site that only embeds a vendor's chatbot is normally a **deployer**, with the Art. 50(3)-(4) duties. Label the chatbot anyway: people and other laws expect it. A general notice such as "services on this website use AI" is not enough; use the first message or a visible label at the chat (Commission Guidelines, OJ C/2026/6005).
- **Repo evidence:** K (chatbot first message, AI image generation, AI-written content).
- **Severity:** Medium (Critical for prohibited practices). Report a missing label as good practice when the site is only a deployer.

### Rarely applicable EU rules

Mention these only when the facts match; otherwise they create false positives.

| Law | When it reaches a Mauritian operator |
|---|---|
| Platform-to-Business Regulation (EU) 2019/1150 | Marketplaces or booking platforms with business users **established in the EU** selling to EU consumers. A platform listing only Mauritian hotels is outside. |
| Short-term rental Regulation (EU) 2024/1028 | Only rentals **located in the EU**: Mauritian villas are outside. |
| Geo-blocking Regulation (EU) 2018/302 | Traders operating in the EU that apply different terms by nationality or residence. No duty to deliver everywhere. |
| NIS2 Directive (EU) 2022/2555 | Cloud, managed-service and marketplace providers of medium size or larger serving the EU (large IT and BPO firms): MANUAL. |
| Consumer Credit Directive (EU) 2023/2225 | Shops showing third-party "pay in 3" offers to EU consumers, since 20 November 2026: check the credit warning near the offer. The lender is the main duty holder. |
| Digital Fairness Act | **Proposal** of 11 November 2026 (dark patterns, subscriptions, influencers). Not law. |

## Sources

- EDPB Guidelines 3/2018 (territorial scope): https://www.edpb.europa.eu/sites/default/files/files/file1/edpb_guidelines_3_2018_territorial_scope_after_public_consultation_en_1.pdf
- EDPB Cookie Banner Taskforce report: https://www.edpb.europa.eu/system/files/2023-01/edpb_20230118_report_cookie_banner_taskforce_en.pdf
- EDPB Guidelines 2/2023 (Art. 5(3) technical scope): https://www.edpb.europa.eu/system/files/2024-10/edpb_guidelines_202302_technical_scope_art_53_eprivacydirective_v2_en_0.pdf
- CNIL cookie recommendation: https://www.cnil.fr/sites/cnil/files/atoms/files/recommandation-cookies-et-autres-traceurs.pdf
- Google EU User Consent Policy: https://www.google.com/about/company/user-consent-policy/
- Directive (EU) 2023/2673 (withdrawal function): https://eur-lex.europa.eu/eli/dir/2023/2673/oj/eng
- ODR platform closure: https://consumer-redress.ec.europa.eu/site-relocation_en
- Digital Services Act: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32022R2065
- European Accessibility Act: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32019L0882 ; French fines: https://www.francenum.gouv.fr/guides-et-conseils/developpement-commercial/site-e-commerce/accessibilite-des-sites-de-e-commerce
- AI omnibus Regulation (EU) 2026/1744: https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng
- GDPR: https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng ; ePrivacy Directive: https://eur-lex.europa.eu/eli/dir/2002/58/oj/eng ; Consumer Rights Directive: https://eur-lex.europa.eu/eli/dir/2011/83/oj/eng ; AI Act: https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng
- Commission Guidelines on AI transparency (OJ C/2026/6005): https://eur-lex.europa.eu/eli/C/2026/6005
- CJEU C-234/25 (streaming and withdrawal): https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:62025CJ0234
- CNIL session replay: https://cnil.fr/sites/default/files/2026-11/rejeu_session_recommandation.pdf ; e-mail pixels: https://www.cnil.fr/sites/default/files/2026-04/recommandation-pixels_de_suivi.pdf ; telephone marketing: https://cnil.fr/fr/prospection-commerciale-par-telephone-hors-automate-dappel-quelles-sont-les-regles
- Package travel: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32015L2302 ; General Product Safety Regulation: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R0988
- Green claims: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32024L0825 ; status in France: https://www.assemblee-nationale.fr/dyn/17/dossiers/DLR5L17N53140 ; guarantee notice: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32025R1960
- Parcel duty: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32026R0382 ; handling fee: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32026R2152 ; IOSS: https://vat-one-stop-shop.ec.europa.eu/one-stop-shop_en
- Data Act: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32023R2854 ; Cyber Resilience Act: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32024R2847 ; its guidance: https://eur-lex.europa.eu/eli/C/2026/6013
- French site notices: https://entreprendre.service-public.gouv.fr/vosdroits/F37351 ; consumer mediation: https://entreprendre.service-public.gouv.fr/vosdroits/F33338
- Digital Omnibus procedure: https://oeil.secure.europarl.europa.eu/oeil/en/procedure-file?reference=2025/0360(COD)
