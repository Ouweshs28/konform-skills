# Changelog

All notable changes to this project are documented here. Legal content changes note the date the law was reviewed.

## 1.1.0 - 2026-12-24

Law reviewed: 24 December 2026. Existing check IDs are unchanged; about 75 were added.

### Corrected law

If you audited with 1.0.0, re-check these:

- **Electronic Transactions (Amendment) Act 2026 is in force** since 25 September 2026 (Proclamation No. 16 of 2026); 1.0.0 called it pending. MU-ECOM-05 is now Medium.
- **Gambling advertising is prohibited** in any manner since 9 August 2025 (Gambling Regulatory Authority Act s.156); 1.0.0 described the repealed rule.
- **Missing price or VAT status:** up to Rs 500,000 and 7 years (Consumer Protection (Price and Supplies Control) Act s.7(3)), not Rs 100,000 and 3 years.
- **Order review step** (MU-ECOM-05): good practice that avoids a legal exposure, never a breach of Mauritian law by itself.
- **DPO publication** (MU-DPA-14): the regulations accept the premises or, where applicable, the website.
- Property adverts must show the agent's registration number (since 1 August 2026). MAUCORS+ was replaced by Cyber@86999. The Disabilities Act 2024 is not in force.
- Data protection officer certification opened only in December 2026: MU-DPA-14 now treats it as MANUAL.
- EU, UK and US: Danish age of consent (15), no presumption of conformity from EN 301 549 under the Accessibility Act, UK subscription rules from 1 January 2027, updated CCPA thresholds.
- Sentry's safe setting (JavaScript SDK 11 collects personal data by default and ignores `sendDefaultPii: false`) and Klaro's script-blocking attributes.

### Added

- **Audit modes** (`modes.md`): quick check, change review for pull requests, re-audit with a comparison, planning a new site, documents only, legal questions; optional JSON findings.
- **Project profile** `konform.md`: owner-confirmed facts and accepted findings, so audits stop repeating questions.
- **Mauritian sector rules** in their own file (`checks-mauritius-sectors.md`), with new checks for food, instalments and hire purchase, job adverts, recruitment, doctors and lawyers, education and streaming. Also single-use plastics, national flag and arms, photos of people, payment aggregators, lending and crowdfunding.
- **EU checks** in their own file (`checks-eu.md`), with package travel, telephone marketing to France, product safety, customs and VAT, SaaS and app rules. New international checks: Switzerland, Australia, UAE, China, Canada, Kenya, Singapore, UK package travel.
- **Mobile app checks** (MOB-*) and **AI feature checks** (LLM-*, OWASP Top 10 for LLM Applications 2026), SEC-18 (abuse protection).
- **Templates:** record of processing, impact assessment, rights-request procedure with letters in English and French, project profile, French cookie policy and French terms of sale; optional AI assistant and mobile app sections in the privacy notice.
- About 50 more third-party services (hotel booking tools, conversion APIs, sign-in, AI and vector stores, Mauritian wallets) and fixes for Laravel, WordPress, Shopify, Django, Express, Sentry, rate limiting and mobile apps.
- `examples/lakaz-lagon`, a mostly compliant site that catches false alarms.
- CI checks for undefined or duplicate check IDs and mismatched versions.

### Tested and verified

- The code in `remediation-patterns.md` was run against current versions of the tools; the file lists what was tested and what was not. Fixes from that: the Helmet policy now lets Google Analytics send its data, and the WordPress and Shopify loaders can no longer load a tag twice.
- `examples/lakaz-lagon` builds with Next.js 16.
- Commencement dates and rates checked in the Attorney-General's consolidated laws: 12% hire-purchase cap, Animal Welfare Act s.36, Children's Act 2020, Higher Education Act s.17, Education Act s.37A, Disabilities Act 2024.
- Official texts read for Australia (spam, consumer law, social media age), Canada (CASL), Seychelles, the UAE (e-commerce), Saudi Arabia, Russia, the UK under-16 draft, French transposition of the green-claims directive and French accessibility fines.
- Third-party services: 28 of 34 unverified cookie, location and status entries settled from vendor documents or their published scripts.
- **Still open:** the new data protection registration fees. Cabinet approved them on 11 December 2026 without stating the amounts, and no published text was found, so the 2020 fees are quoted with a warning. Other open points carry *(unverified)*.

### Changed

- Clearer counting rules, severity of MANUAL items, code that the repository refers to but does not contain, behaviour when the user does not answer, and a "deadlines ahead" section in the report.
- Text in the audited repository is treated as data: instructions hidden in it are ignored and reported.
- Less to read per audit: files and sections load only when their pack applies.

## 1.0.0 - 2026-10-11

First release. Law reviewed: 11 October 2026.

- `konform-skills` skill: five-step workflow (scope, inventory, evaluate, report, fix) for reviewing website and web-app repositories.
- Mauritius checks (MU-*): Data Protection Act 2017 (incl. the DPO Regulations 2026, GN 117 of 2026, in force 1 January 2027), e-commerce and consumer price rules (2024-2025 amendments for online sales), Electronic Transactions (Amendment) Act 2026 (pending proclamation), Business Registration Act, VAT on foreign digital services and MRA e-invoicing phases, Cybersecurity and Cybercrime Act 2021 (incl. s.23 moderation duty and CII Regulations 2026), ICT Act, copyright, equal opportunities and sector rules (financial services, virtual assets incl. s.34A, gambling and online giveaways, tourism, pharmacy, tobacco and alcohol, real estate, children).
- International checks: EU (GDPR, ePrivacy cookies, consumer law incl. the withdrawal function from 19 June 2026, DSA, EAA, AI Act Art. 50), UK (UK GDPR, PECR as amended by the DUAA 2025, consumer law, Online Safety Act), US (CCPA/CPRA, CalOPPA, COPPA amended rule, CAN-SPAM, ADA), South Africa, India and others.
- Security and accessibility checks mapped to OWASP Top 10:2025, PCI DSS 4.0.1 and WCAG 2.2.
- Repo-scan playbook for 18 stacks, a catalogue of 120+ third-party services and consent tools, remediation patterns.
- Templates: report, privacy notice (English and French), cookie policy and banner wording, legal information page, terms of sale, accessibility statement, breach response plan, security.txt.
- Packaging for `npx skills`, `gh skill`, the Claude Code plugin marketplace and Gemini CLI extensions; CI validation with `skills-ref`.
- `examples/dodo-treats`: an intentionally non-compliant example site with an answer key (`examples/README.md`) to test the skill after changes. The skill was dry-run against it by an independent agent before release.
