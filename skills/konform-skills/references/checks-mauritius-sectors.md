# Mauritius checks: sector rules

Run only the checks whose sector `scoping.md` detected. **Law reviewed: 24 December 2026.** Background and sources: `mauritius-law-digest.md` section 2.10. Letters A-N refer to the inventory in `repo-scan-playbook.md`.

Many of these are licensing questions. Report **MANUAL**, with the evidence that triggered the check, unless the site clearly operates without a licence. A missing licence number on the site is not proof that there is no licence.

| Activity | Check |
|---|---|
| Investments, insurance, loans, crowdfunding | MU-SECT-01 |
| Crypto, tokens, NFTs | MU-SECT-02 |
| Betting, lotteries, prize draws | MU-SECT-03 |
| Hotels, villas, tours, car rental | MU-SECT-04 |
| Medicines, pharmacy, health forms | MU-SECT-05 |
| Banking, payment services | MU-SECT-06 |
| Property | MU-SECT-07 |
| Tobacco, vapes, alcohol | MU-SECT-08 |
| Services for children | MU-SECT-09 |
| Food, restaurants, catering, groceries | MU-SECT-10 |
| Instalments, hire purchase, "pay later" | MU-SECT-11 |
| Careers pages and job adverts | MU-SECT-12 |
| Recruitment agencies, job platforms | MU-SECT-13 |
| Doctors, dentists, lawyers | MU-SECT-14 |
| Courses, tutoring, study-abroad agents | MU-SECT-15 |
| Live TV-style streaming | MU-SECT-16 |

### MU-SECT-01: Financial services and investments

- **Requirement:** no carrying on or **holding out** a financial service without an FSC licence (Financial Services Act 2007 s.14); unlicensed persons may not advertise licensable activities and licensees' adverts must not be unclear, false or misleading (s.31). Investment dealers and advisers need licences (Securities Act 2005 ss.29-30) and securities advertisements follow FSC rules (s.145). Insurance business and intermediaries need licences (Insurance Act 2005 s.7, s.70); the FSC can stop misleading adverts (s.121). **Lending:** moneylending needs an FSC licence and is open to companies only; whoever "provides, advertises or holds himself out" as lending is covered (Financial Services Act s.14A). Credit finance, factoring, leasing, peer-to-peer lending and **crowdfunding** are licensable too (Second Schedule). A genuine business that lends only in the course of another main activity is exempt from s.14A (Fifth Schedule): MANUAL.
- **Look for:** N - investment, trading, forex, insurance, loans, crowdfunding or pension offers; loan application forms and investor sign-ups; licence numbers; risk warnings.
- **Severity:** High if offered without a visible licence.

### MU-SECT-02: Virtual assets and tokens

- **Requirement:** virtual asset service providers need an FSC licence (VAITOS Act 2021 s.7) and a physical office in Mauritius (s.10); token issuers register (s.23) and publish a white paper (s.27); adverts must be accurate, identifiable and consistent with the white paper (s.31); buyers have a **72-hour withdrawal right** (s.33). **New s.34A (2026):** no soliciting, targeting or engaging investors in Mauritius unless licensed or registered; anything publicly accessible is presumed to target Mauritius, and solicitation covers websites, apps, social media, algorithmic ads, influencers, affiliates and referral links or codes.
- **Look for:** N, L - crypto exchange, wallet, staking, NFT or token-sale features; referral codes; licence details.
- **Severity:** Critical for solicitation without a licence.

### MU-SECT-03: Gambling, betting and prize draws

- **Requirement:** online (interactive) gambling needs a GRA licence, held by a company incorporated in Mauritius, and promoting it counts as conducting it (Gambling Regulatory Authority Act 2007 s.91); people in Mauritius may not use offshore gambling sites, which can be blocked (s.91A); lotteries, including **online and social-media promotional draws**, need a licence (s.2, s.90); minimum age 21 for casino-type gambling, minors barred from betting (s.140); no inviting minors to play lottery games or video lottery terminals, including by sending them adverts (s.141); **advertising a gambling activity "in any manner" is prohibited** (s.156(1), since 9 August 2025; up to Rs 1 million for licensees), apart from authorised regulatory announcements and approved race-meeting sponsorship; unlicensed activity or advertising: s.134.
- **Look for:** N, L - betting, casino, lottery or prize-draw features; age gates; ad copy.
- **Severity:** Critical without a licence; High for missing age gates or for gambling adverts, including banners and affiliate links on other sites.

### MU-SECT-04: Tourism, accommodation and activities

- **Requirement:** hotels, guest houses and tourist residences need a tourist accommodation certificate (Tourism Authority Act 2006 s.25A); tourist enterprises need a licence (s.26) and must display it (s.31A); holding out premises as a tourist enterprise without a licence is an offence (s.39); misleading tourism adverts are prohibited (s.116). A **tourist fee of EUR 3 per tourist per night** applies from 1 October 2025 (Part IVA, ss.39A-39H; under-12s exempt): include it in displayed prices if it is a compulsory charge (MU-ECOM-02; this application is an inference).
- **Look for:** N - accommodation, excursions, car rental, licence numbers, price breakdowns.
- **Severity:** Medium (High for operating without a licence). EU consumers: see EU-CONS-02/03 for booking buttons and the date-specific booking exception.

### MU-SECT-05: Health, medicines and pharmacy

- **Requirement:** no advertising of pharmaceutical products except in technical or professional publications approved by the Pharmacy Board (Pharmacy Act 1983 s.41); health data is special-category data (MU-DPA-07).
- **Look for:** N, C - medicine promotions, online pharmacy features, symptom or health forms, telemedicine.
- **Severity:** High for medicine advertising to the public; see MU-DPA-07 for data.

### MU-SECT-06: Banking and payment services

- **Requirement:** only licensed banks may use "bank" (Banking Act 2004 s.4); payment services and e-money need a Bank of Mauritius licence (National Payment Systems Act 2018 s.9). See MU-ECOM-09.
- **Severity:** High.

### MU-SECT-07: Real estate

- **Requirement:** non-citizens need a certificate to acquire property unless exempt, e.g. under Economic Development Board schemes or qualifying apartments (Non-Citizens (Property Restriction) Act 1975 s.3); estate agents must register (Real Estate Agent Authority Act 2020 s.16, in force since 1 August 2026), adverts must not mislead and must clearly display the agent's full name **and registration certificate number** (GN 126 of 2026 reg 7; see also s.25(1)(f)).
- **Look for:** N - property listings aimed at foreigners, scheme names, agent name and registration number.
- **Fails if:** an estate agent's listings or site show no agent name or registration number.
- **Severity:** Medium.

### MU-SECT-08: Tobacco, vaping and alcohol

- **Requirement:** no retail sale of tobacco products **by any remote method, including the internet**, and a **total ban on advertising and promotion**, including paid placement on social media; this covers vapes and e-cigarettes (Public Health (Restrictions on Tobacco Products) Regulations 2022, GN 139 of 2022, regs 4(1)(f) and 6). No sale of alcohol to under-18s, with a notice displayed (Excise Act s.15; Children's Act 2020 s.23).
- **Look for:** N, L - online sale or promotion of tobacco or vapes; alcohol shop age gate and delivery checks.
- **Severity:** Critical for online tobacco or vape sales; High for alcohol sales without age checks.

### MU-SECT-09: Children-directed services

- **Requirement:** a child is anyone under 18 (Children's Act 2020 s.2); online child sexual abuse material, grooming and bullying are offences (ss.21, 22, 26); identifying child victims, witnesses or offenders in online media is prohibited (s.27); parental consent below 16 for data (DPA s.30).
- **Look for:** C, N - children's photos and names, school or club content, chat between users and minors.
- **Severity:** High; combine with MU-DPA-06.

### MU-SECT-10: Food sales, claims and labels

- **Requirement:**
  - No advertisement that "falsely describes any food" or is likely to mislead on its safety, nutritional quality or nature (Food Regulations 2024, GN 142 of 2024, reg 23). "Advertisement" covers any means (Food Act 2022, Act No. 12 of 2022, s.2).
  - **Infant formula may not be advertised at all** (reg 112(a)).
  - Claims such as "low sodium", "low calorie", "diet" and "light" have conditions (regs 7-8).
  - A food business must be registered under the Business Registration Act (Food Act s.4). Catering, delivery and home baking for sale fall within the definition of a food business (s.2; applying it to home bakers is an inference).
  - **Pre-packed food carries a full package label** in English or French: ingredients, allergens, origin, dates, net quantity, nutrition (reg 4). Food packed in front of the buyer and ready-to-eat food packed to order are exempt (reg 14). **No rule was found that these details must appear on a web page.**
  - Penalty: up to Rs 100,000 and 2 years; for a company, at least Rs 100,000 (Food Act s.23).
- **Look for:** N, L, A - menus, product pages, groceries; "diet", "light", "sugar free", "organic", "cures", "detox"; baby milk products, banners or promo codes; allergen and ingredient fields in the product model.
- **Fails if:** infant formula is promoted; a nutrition, health or safety claim is contradicted by the product data. An unsupported claim is PARTIAL.
- **Good practice, not a failure:** no ingredients or allergens online. Recommend it strongly: buyers cannot read a package label before ordering.
- **Severity:** High (formula advert, false safety or allergen claim); Medium (unsupported claim). Missing allergen information is a recommendation and is not counted.
- **MANUAL:** package labels, Food Handler's Certificates (reg 48), permits.
- **Fix:** remove the promotion or claim; add ingredients, allergens, origin and quantity to the product model; give an allergy contact. Allergy data about customers: MU-DPA-07.
- The Food Act 1998 and Food Regulations 1999 are repealed: do not cite them, and flag pages that do.

### MU-SECT-11: Instalments, hire purchase and "pay later"

- **Requirement** (Hire Purchase and Credit Sale Act 1964; it applies to the goods in its Fourth Schedule, such as appliances, phones, computers, furniture and jewellery):
  - An advert, published "in any manner whatsoever", must not mislead or offer terms that breach the Act, and **must state that no agreement will be made with a person it would make over-indebted** (s.20A; up to Rs 50,000).
  - Nine items are displayed with the goods: cash price, hire-purchase or credit price, down payment, chargeable price, charges, repayment period, monthly instalment, annual percentage rate, monthly flat rate (s.4(1)(a)); otherwise the dealer cannot enforce the agreement (s.4(2)). Applying this to a product page is an inference.
  - **Credit sale:** at least 50% down and at most 12 months. **Hire purchase:** at most 30 months (First Schedule).
  - Maximum annual percentage rate **12% of the chargeable price** (GN 112 of 2000 reg 4, amended by GN 39 of 2015). **No surcharge for late payment of an instalment** (reg 7, replaced by GN 90 of 2018 from 1 August 2018).
- **Look for:** N, L - "per month", "par mois", "x3", "instalments", "hire purchase", "crédit", "0%", "pay later"; instalment calculators and their constants; pay-later widgets.
- **Fails if:** an instalment price for listed goods appears without the over-indebtedness statement, or without the cash price, total price and rate; coded terms exceed the limits; a late-payment fee is charged on instalments for listed goods.
- **Severity:** High (missing statement or terms over the limits); Medium (some of the nine items missing).
- **MANUAL:** whether the goods are listed; offers where a bank, leasing or pay-later company is the lender (no Mauritian rule naming "buy now pay later" was found). A merchant lending in the course of a genuine business whose main object is not lending is exempt from the moneylending licence (Financial Services Act s.14A(5), Fifth Schedule). Automatic eligibility decisions: MU-DPA-20.
- **Fix:** show all nine items beside the instalment price, add the statement, correct the calculator limits.

### MU-SECT-12: Job adverts and careers pages

- **Requirement:** no discrimination in job adverts or access to employment on grounds such as age, sex, marital or family status, pregnancy, ethnic origin, religion, disability, political opinion or sexual orientation (Equal Opportunities Act 2008 s.10; Workers' Rights Act 2019 s.5), except genuine occupational or inherent requirements. Criminal record: the employer must show it is relevant. No duty to publish the salary was found.
- **Look for:** N, C - careers pages, job data files, application forms: "male/female only", age limits, "young", nationality, photo required; fields for marital status, religion, health, "community" or criminal record.
- **Fails if:** an advert or a required field uses a protected ground with no job-related reason stated.
- **Severity:** High (explicit exclusion); Medium (unnecessary field).
- **Fix:** remove the criterion or state the genuine requirement; drop the field; add a candidate privacy notice and a retention period (MU-DPA-02, 07, 08, 19).

### MU-SECT-13: Recruitment agencies and job platforms

- **Applies** to businesses recruiting **for others**, not to an employer filling its own posts.
- **Requirement:** a licence for recruitment activities, "whether through an online platform" or not (Private Recruitment Agencies Act 2023, Act No. 13 of 2023, ss.2, 4); **no fee charged to workers** (s.5); both offences Rs 500,000 to Rs 1 million and up to 5 years. Licence displayed (s.11); no misleading adverts (s.21). No disclosure of candidate data without written consent, and recruitment records: at least 5 years for placements abroad and for non-citizens recruited to Mauritius; for citizens placed in Mauritius a record is required but no period is stated (Private Recruitment Agencies Regulations 2025, GN 98 of 2025, Sixth Schedule).
- **Look for:** A, C, L, N - CVs sent to third parties, "work abroad", payment plans for jobseekers, licence number, deletion jobs that remove those 5-year records early, or that keep local candidates' CVs without limit (MU-DPA-19).
- **Fails if:** candidates are charged; CVs go to employers with no recorded consent; an agency shows no licence (PARTIAL: ask for it).
- **Severity:** Critical (fee to workers); High otherwise.
- **MANUAL:** a passive job board that only sells advertising space: the Act does not say clearly.

### MU-SECT-14: Doctors, dentists and lawyers

- **Requirement:** registered doctors and dentists may not advertise their services or publicise themselves, publish cases or cures, or offer discounts to attract patients (Medical Council Code of Practice paras 20, 25-27, 43; Dental Council Code paras 20, 25-27, 43). The Medical Council repeated this for social media on 31 August 2026. Barristers may not "advertise or seek personal publicity" (Code of Ethics para 7.1); attorneys may not advertise to attract clients (Code paras 10, 11, 14). A law firm states its registration on its documents (Law Practitioners Act s.10A(4)(b)).
- **Look for:** A, N - testimonials, star ratings, before/after photos, "best", "leading", "No. 1", case wins, first-consultation offers, ad pixels and campaign landing pages, product endorsements.
- **Fails if:** a practitioner's site uses such content to attract patients or clients.
- **Severity:** Medium (professional discipline); High for discounts, before/after cases or claims of cure.
- **MANUAL:** a plain informational site. **The codes do not mention websites: never fail a site for existing.** Suggest asking the Council.
- **Fix:** keep name, registered qualifications, speciality, address, hours and phone; remove promotional content and ad tracking. Patient data: MU-DPA-07. Medicines: MU-SECT-05.

### MU-SECT-15: Courses, tutoring and study-abroad agents

- **Requirement:** higher-education institutions register (Higher Education Act 2017 s.15) and may operate only if the Higher Education Commission has accredited their programme accreditation process (s.17, replaced from 9 August 2025; programme accreditations granted before stay valid until 31 August 2027, GN 120 of 2025); training institutions register with the Mauritius Qualifications Authority (Act No. 42 of 2001, s.15). Agents recruiting students for overseas institutions need a licence, and "recruit" includes advertising (Act No. 17 of 2006, ss.2, 4, 9; up to Rs 500,000 and 5 years). No private tuition below Grade 5 in subjects taught at the pupil's school (Education Act 1957 s.37A(1)(a), with exceptions). The registered-teacher rule for Grades 5-6 and secondary (s.37A(1)(b)) is **not in operation**: do not report it.
- **Look for:** A, N - "accredited", "MQA approved", "degree", "diploma", "university", "academy", "study abroad", tuition for Grades 1-4.
- **Fails if:** accreditation is claimed with no body or number; a study-abroad agent shows no licence (PARTIAL: ask for it).
- **Severity:** High (false accreditation, unlicensed agent); Medium otherwise. Registration itself is MANUAL. Pupils' data: MU-DPA-06, MU-SECT-09.
- **Fix:** name the body, number and accredited programmes, or remove the claim.

### MU-SECT-16: Live and scheduled streaming

- **Requirement:** a licence for broadcasting, which includes scheduled television over IP (Independent Broadcasting Authority Act 2000 ss.2, 18, 37). The Act does not expressly cover on-demand video, podcasts or text news.
- **Look for:** N - a 24/7 live channel or a programme schedule with a public player. Not on-demand clips or a single event stream.
- **Status:** always MANUAL. **Severity:** Medium. **Fix:** confirm with the Authority before launch.

## Sources

- Food Act 2022: https://faolex.fao.org/docs/pdf/mat210955.pdf ; Food Regulations 2024: https://faolex.fao.org/docs/pdf/mat230067.pdf
- Hire Purchase and Credit Sale Act 1964: https://www.mra.mu/download/TheHirePurchaseAndCreditSaleAct1964.pdf ; charges regulations (12% cap, no late surcharge): https://lawsofmauritius.govmu.org/portal/viewlegislationdocument/web/?doctitle=SGlyZSBQdXJjaGFzZSBhbmQgQ3JlZGl0IFNhbGUgKENoYXJnZXMpIFJlZ3VsYXRpb25zIDIwMDA=&docnumber=&doctype=regulations
- Higher Education Act 2017: https://lawsofmauritius.govmu.org/portal/viewlegislationdocument/web/?doctitle=SGlnaGVyIEVkdWNhdGlvbiBBY3QgMjAxNw==&docnumber=&doctype=act ; Education Act 1957: https://lawsofmauritius.govmu.org/portal/viewlegislationdocument/web/?doctitle=RWR1Y2F0aW9uIEFjdA==&docnumber=&doctype=act
- Workers' Rights Act 2019: https://www.mra.mu/download/WorkersRightsAct2019.pdf ; Private Recruitment Agencies Act 2023: https://mauritiusassembly.govmu.org/mauritiusassembly/wp-content/uploads/2023/10/act1323.pdf ; Regulations 2025: https://supremecourt.govmu.org/system/files/legislation/16682478/no-98-private-recruitment-agencies-regulation-2025_0.pdf
- Medical Council Code: https://medicalcouncilmu.org/wp-content/uploads/2020/07/CODE-OF-PRACTICE-of-the-Medical-Council-Act-2016.doc.pdf ; Dental Council Code: https://dentalcouncil.mu/code-of-practice/ ; Barristers: https://attorneygeneral.govmu.org/Documents/Code%20of%20Ethics/BARRISTERS.pdf ; Attorneys: https://attorneygeneral.govmu.org/Documents/Code%20of%20Ethics/ATTORNEYS.pdf
- Financial Services Act 2007: https://stockexchangeofmauritius.com/media/12664/2026-financial-services-act.pdf
- Independent Broadcasting Authority Act 2000: https://www.iba.mu/documents/iba_act(2021).pdf
- Gambling Regulatory Authority Act 2007: https://www.mra.mu/download/GRAActConsolidated.pdf
- Other Acts and regulators: `mauritius-law-digest.md` section 2.
