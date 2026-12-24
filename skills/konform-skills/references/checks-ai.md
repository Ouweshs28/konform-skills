# AI feature checks

Run when the site or app calls an AI model: chatbots, assistants, search over documents, scoring, content generation, agents. **Reviewed: 24 December 2026.** Mauritius has no AI law: these checks show **how** AI features meet or break the Data Protection Act 2017 (DPA) and the security duties. The legal findings are MU-DPA-16 and MU-DPA-20 (Mauritius) and EU-AI-01 and EU-GDPR-06 (EU).

**Reporting.** When a check maps to a legal ID, report the root cause once under that ID and list the LLM ID beside it. When it maps only to OWASP, it is security good practice supporting DPA s.31: say so. OWASP numbers refer to the **2026** edition of the Top 10 for LLM Applications; the numbering changed from 2025, so always give the year.

Find AI code with:

```text
openai|anthropic|@google/genai|generativelanguage|mistral|deepseek|groq|openrouter|x\.ai|@ai-sdk|langchain|llamaindex|elevenlabs|embeddings?\.create|pinecone|qdrant|weaviate|chromadb|pgvector|langsmith|langfuse|helicone|tools\s*[:=]\s*\[|mcp
```

## Checks

| ID | Check | Look for | Fails if | Severity | Maps to |
|---|---|---|---|---|---|
| LLM-01 | Personal data in prompts | Prompt templates; whole user or order objects passed in | More data than the task needs; health data, NIC numbers or card data sent | High | MU-DPA-08, MU-DPA-07; LLM02 |
| LLM-02 | Logging of conversations | `console.log(messages)`, tracing tools (LangSmith, Langfuse, Helicone), error monitors | Full conversations logged with no redaction, retention limit or access control; tracing vendor not disclosed | High | SEC-09, MU-DPA-19; LLM02 |
| LLM-03 | Provider plan and settings | Provider, plan, `store`, retention notes | A free plan that trains on inputs is used with personal data (table below); settings undocumented | High (Medium when only undocumented) | MU-DPA-11, MU-DPA-18 |
| LLM-04 | Data kept by the provider | Stored responses, files, vector stores, agents on the provider's side | Not covered by account deletion or the privacy notice | Medium | MU-DPA-09, MU-DPA-19 |
| LLM-05 | Access control in document search | Vector or document queries without a user or tenant filter | One user can retrieve another user's documents | Critical | SEC-10; LLM09 |
| LLM-06 | Vector stores hold personal data | Raw text or personal details in metadata; no delete-by-user | Deleting a user leaves chunks and embeddings behind; region not recorded | High | MU-DPA-09, MU-DPA-11; LLM09 |
| LLM-07 | Agent actions | Tools that send, pay, refund, delete or change records | Broad credentials; irreversible actions without confirmation; authorisation left to the model | High (Critical for payments or deletion) | LLM03 |
| LLM-08 | Untrusted content in the prompt | Web pages, e-mails, uploads or reviews passed to the model | Untrusted text can trigger tools or data access with no server-side check | High | LLM01 |
| LLM-09 | Output handling | `dangerouslySetInnerHTML`, `v-html`, `eval`, SQL built from output, auto-loaded Markdown images | Output rendered or executed unsanitised | High | SEC-11; LLM10 |
| LLM-10 | Secrets in the prompt | Keys, internal rules or other customers' data in system prompts | Anything there would cause harm if revealed: assume it will be | High | LLM08 |
| LLM-11 | Keys and spending | Provider key in browser or app code; public AI endpoint | Key exposed; no sign-in, rate limit, input limit or spending cap | Critical for an exposed key; High for a paid endpoint with no limit at all; Medium for partial limits | SEC-08, SEC-18; LLM06 |
| LLM-12 | People are told | First chat message, label at the chat, privacy notice | Users not told they are talking to AI; provider and country not disclosed | Medium for undisclosed processing (High if special-category data or whole customer records are sent); missing AI label: a legal finding only under EU-AI-01, when the operator is the provider of the system, otherwise good practice (Low) | MU-DPA-20, MU-DPA-02, EU-AI-01 |
| LLM-13 | Accuracy and a human | Answers on price, eligibility, health, law or safety | No route to a person; a significant decision made only by the model | High | MU-DPA-20 (s.38); LLM07 |
| LLM-14 | Third-party tools and routers | MCP server URLs, plugins, OpenRouter | Extra recipients not disclosed: each applies its own retention | Medium | MU-DPA-11, MU-DPA-18; LLM04 |
| LLM-15 | Voice, image and video | ElevenLabs, realtime APIs, transcription, face matching | Voice or images recorded without notice; biometric use not assessed | High | MU-DPA-07, MU-DPA-16 |

## Provider defaults (API use)

Use this to check LLM-03 and to fill the notice. Consumer chat products follow different rules. **Verify on the linked page before writing it in a privacy notice**: providers change these settings.

| Provider | Trains on API data by default? | Default retention | Source |
|---|---|---|---|
| OpenAI | No, unless you opt in | Abuse logs up to 30 days. The Responses API also stores application state for 30 days: set `store: false` | https://developers.openai.com/api/docs/guides/your-data |
| Anthropic | No | Deleted within 30 days, with exceptions (files, policy enforcement, law) | https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data |
| Google Gemini, **unpaid** | **Yes, and human reviewers may read it.** Do not send personal data. Not allowed for apps offered to EEA, UK or Swiss users | Not stated | https://aistudio.google.com/docs/terms |
| Google Gemini, paid | No | 55 days for abuse monitoring | https://aistudio.google.com/docs/usage-policies |
| Mistral | **Free mode: may be used**, with an opt-out. Paid: check the setting in the admin panel | 30 rolling days; agents and fine-tuning data longer | https://help.mistral.ai/en/articles/347617-do-you-use-my-user-data-to-train-your-artificial-intelligence-models |
| DeepSeek | Not clearly stated for the API. Developers must tell end users and have a legal basis | "As long as necessary"; stored in China | https://cdn.deepseek.com/policies/en-US/deepseek-open-platform-terms-of-service.html |
| xAI (SpaceXSI) | No, without permission | 30 days | https://docs.grok.com/developers/faq/security |
| Groq | Not confirmed | Not kept by default for inference; batch files 30 days | https://console.groq.com/docs/your-data |
| OpenRouter | Depends on the provider it routes to: each one is a recipient | Prompts not stored by OpenRouter unless you opt in | https://openrouter.ai/docs/guides/privacy/provider-logging |
| ElevenLabs | Not confirmed | Kept by default | https://elevenlabs.io/docs/eleven-api/resources/zero-retention-mode |

## Fixes in short

- Send an ID or the two fields needed, not the whole record. Strip NIC, card and health data before the call.
- Check permissions in your own code for every tool call and every document query; never ask the model whether the user is allowed.
- Ask for confirmation before an agent pays, sends or deletes.
- Delete transcripts on a schedule, and delete embeddings when the source is deleted.
- Do a DPIA first (`assets/dpia-template.md`): AI-based systems are on the Office's high-risk list (MU-DPA-16).
- Wording and code: `remediation-patterns.md` section 9.

## Sources

- OWASP Top 10 for LLM Applications 2026: https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/
- National AI Strategy and FAIR Guidelines (voluntary): `mauritius-law-digest.md` section 2.12
