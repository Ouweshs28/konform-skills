<!--
Data protection impact assessment (DPIA) - Data Protection Act 2017 (DPA) s.34. Do it BEFORE the processing starts.
Required for processing likely to result in a high risk (s.34(1)-(2)): extensive automated evaluation or profiling with
legal or significant effects, special categories on a large scale, large-scale monitoring of public areas, and operations
on the Office's list (it includes targeted advertising based on online buying behaviour, matching website data with
marketing databases, and AI-based systems).
Sections 1-4 are the minimum content of s.34(3)(a)-(d). An agent can draft sections 1 and 4 from the code; the owner decides
on necessity, the risk scores and the outcome. If the DPIA shows a high risk, consult the Office first (s.35(2)).
The e-DPO portal (https://dpo.govmu.org) has the Office's own e-form. Not legal advice.
-->

# Data protection impact assessment: [[feature or project]]

| | |
|---|---|
| Controller | [[Legal name]] |
| Prepared by / date | [[name or role]], [[DD Month YYYY]] |
| Data protection officer's advice | [[summary, date]] |
| Planned start of processing | [[date]] |
| Why a DPIA is needed | [[trigger, e.g. "AI assistant answers customers using their order history"]] |

## 1. What we plan to do (s.34(3)(a))

- **Purpose:** [[...]]
- **Lawful basis:** [[s.28(1)(...)]]; legitimate interest pursued, if any: [[...]]; special categories: [[none / s.29(1)(...) ground]]
- **People concerned:** [[customers, applicants, children...]], about [[number]]
- **Personal data:** [[list fields; mark special categories]]
- **Data flow:** [[collected at (path or page)]] → [[stored in (system, country)]] → [[sent to (vendor, country)]] → [[deleted after (period)]]
- **Automated decisions or profiling:** [[none / describe the logic and effect]]

## 2. Is it necessary and proportionate? (s.34(3)(b))

| Question | Answer |
|---|---|
| Does each field serve the purpose? What was removed? | [[...]] |
| Could the aim be met with less data, anonymised data or no tracking? | [[...]] |
| How are people informed (s.23(2)) and where? | [[...]] |
| How can they object, withdraw consent, or reach a human? | [[...]] |
| How long is each item kept, and what deletes it? | [[...]] |
| Transfers abroad: which s.36 condition? | [[...]] |

## 3. Risks to people (s.34(3)(c))

Think about harm to the **person**, not to the business. Score likelihood and severity as Low, Medium or High.

| # | Risk | Example | Likelihood | Severity | Before measures |
|---|---|---|---|---|---|
| 1 | Unauthorised access or leak | [[Chat transcripts exposed]] | [[...]] | [[...]] | [[...]] |
| 2 | Wrong or unfair decision | [[Order refused by an error in the model]] | [[...]] | [[...]] | [[...]] |
| 3 | Use people do not expect | [[Data reused for ads or model training]] | [[...]] | [[...]] | [[...]] |
| 4 | Loss of control | [[No way to delete or object]] | [[...]] | [[...]] | [[...]] |
| 5 | Harm to children or vulnerable people | [[...]] | [[...]] | [[...]] | [[...]] |

## 4. Measures and safeguards (s.34(3)(d))

| Risk # | Measure | Where (code, setting or process) | Owner | Status | Risk after measures |
|---|---|---|---|---|---|
| 1 | [[Encrypt at rest, restrict access, delete after 30 days]] | `[[path]]` | [[...]] | [[Done / planned]] | [[...]] |

## 5. Views of the people concerned (s.34(4), where appropriate)

[[Who was consulted and what they said, or why it was not appropriate.]]

## 6. Outcome

- [ ] Risk reduced to an acceptable level: go ahead, review on [[date]].
- [ ] High risk indicated: **consult the Data Protection Office before starting** (s.35(2)) and give it this DPIA (s.35(5)).
- [ ] Do not proceed.

Decision by [[name, role]] on [[date]].
