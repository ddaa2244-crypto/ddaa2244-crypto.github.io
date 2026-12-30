# ClauseBench — Sample clause cards (3)

- Checked: **2026-12-30** (KST) · single-point snapshot · verbatim quotes from the linked public pages
- No change history or fabricated diff timeline: each card compares what the public documents say on one date.

---

## Card 01 — Who trains on your data: contract-wide ban, opt-in only, or license-tier split?

*AI TRAINING CLAUSE*

Three vendors, three different defaults: Anthropic bans model training on Customer Content inside its Commercial Terms; OpenAI keeps business data out of training unless the customer explicitly opts in; GitHub splits the rule by license type — individual Copilot plans are trained-on unless the user opts out, while GitHub Customer Agreement accounts get a contractual no-training term.

| Vendor | Posture | Clause reference | Verbatim quote |
|---|---|---|---|
| **Anthropic** | Contract-wide ban | Commercial Terms of Service §B (Customer Content) | “Anthropic may not train models on Customer Content from Services.” |
| **OpenAI** | Opt-in only | Enterprise Privacy — Model training FAQ | “By default, we do not use your business data for training our models.” |
| **GitHub** | License-tier split | Terms of Service §J.3 (Development and Improvement Using Your Input and Output) | “You also grant GitHub and its Affiliates a license to collect and use your Inputs and Outputs to develop, train and improve artificial intelligence and machine learning models and technologies including those that power AI Features, unless (a) you opt out through your account settings, or (b) your use of the Service is governed by a GitHub Customer Agreement or volume licensing agreement.” |

- **Anthropic source:** <https://www.anthropic.com/legal/commercial-terms> — No separate AI-training policy page: the ban lives in the main Commercial Terms. "Customer Content" is defined in the same sentence as Inputs and Outputs.
- **OpenAI source:** <https://openai.com/enterprise-privacy/> — The same FAQ answer continues: where a customer explicitly opts in to share data (for example, through opt-in feedback mechanisms) to improve the services, “then we may use the shared data to train our models.” It also states that API inputs and outputs may be retained for up to 30 days for abuse monitoring, with zero data retention available for eligible endpoints.
- **GitHub source:** <https://docs.github.com/en/site-policy/github-terms/github-terms-of-service> — For Customer Agreement and volume-licensing accounts, §J.3 does not apply at all — the GitHub Generative AI Services Terms apply instead and state the no-training rule quoted above (github.com/customer-terms/github-generative-ai-services-terms).

**Clause-by-clause comparison**

| Dimension | Anthropic | OpenAI | GitHub |
|---|---|---|---|
| Default posture | Prohibited — no opt-in path in the terms | No training by default; training only with explicit opt-in | Trained on unless the individual opts out; Customer Agreement accounts excluded from §J.3 |
| Customer control / escape hatch | None needed — the ban is the term itself | Do not opt in to feedback mechanisms | Account settings opt-out (prospective); or use a GitHub Customer Agreement |
| Data in scope | Customer Content (Inputs and Outputs) from the Services | Business data (API, Business, Enterprise, Edu, Teachers per FAQ) | Inputs and Outputs under individual licenses; repository content not passed as Input is out of scope |
| Where the clause lives | Main Commercial Terms §B | Enterprise Privacy FAQ (policy page, not the ToS) | Terms of Service §J.3 + Generative AI Services Terms §3 |

**Checkpoints**

*Procurement*
- Classify the vendor clause as ban / opt-in / opt-out, and log where it lives (ToS, DPA, FAQ or AI addendum). FAQ-only commitments move without a contract amendment notice.
- Confirm the contractual entity and plan: GitHub individual seats and Enterprise (Customer Agreement) seats are governed by different training clauses.

*Security*
- Inspect the admin console default for training/feedback settings on day one and capture a screenshot as evidence; re-check quarterly.
- Block shadow usage through personal accounts (Copilot Pro, ChatGPT personal) by enforcing SSO and restricting who can sign in with corporate source code.

*Legal*
- If the only no-training promise sits in an FAQ or privacy page, ask for it in the DPA or a signed addendum with a change-notice commitment.
- Treat user-level opt-ins as revocable and check whether an end user's opt-in can bind the whole workspace; require admin-only controls for the organization.

> Watch: Check the definition of 'Inputs' and 'Outputs': a ban that covers only 'Customer Content' may not cover data a user pastes into an AI feature, and a license that covers 'Inputs and Outputs' does not automatically reach stored repositories.

---

## Card 02 — A new subprocessor is added: how much notice, how long to object, and what is your exit?

*SUBPROCESSOR CHANGE CONTROL*

The DPA is where a subprocessor change becomes a contract event. Salesforce gives 30 days to object, a cure window of up to 60 days, and a refund of prepaid fees for the terminated Order Form. Datadog updates its list at least 30 days ahead, gives 15 days to object, and treats silence as consent. Figma gives at least 15 days' notice and, if no resolution is reached, lets it proceed — with termination of the affected Order as the customer's sole remedy and no refund clause.

| Vendor | Posture | Clause reference | Verbatim quote |
|---|---|---|---|
| **Salesforce** | 30d objection · 60d cure · refund | Data Processing Addendum §5.3 (Objection Right for New Sub-processors) | “Customer may object to SFDC’s use of a new Sub-processor by notifying SFDC promptly in writing within thirty (30) days of SFDC sending notice under section 5.2. If Customer objects, SFDC will use commercially reasonable efforts to make available to Customer a change in the Services or recommend a commercially reasonable change to Customer’s configuration or use of the Services to avoid Processing of Personal Data by the new Sub-processor without unreasonably burdening Customer. If SFDC is unable to make available such change within sixty (60) days, Customer may terminate the applicable Order Form(s) with respect only to those Services which cannot be provided by SFDC without the use of the new Sub-processor by providing written notice to SFDC.” |
| **Datadog** | 30d list update · 15d objection · deemed consent | Data Processing Addendum §4.2 (Objections to Subprocessors) | “Customer may object to a new Subprocessor on reasonable grounds related to the protection of Customer Personal Data by sending an email to privacy@datadoghq.com describing its legitimate, good-faith objection within 15 days of a Change Notice (an “Objection Notice”), in which case Datadog may satisfy the objection by (a) not using the new Subprocessor to Process Customer Personal Data; (b) taking corrective steps requested by Customer in its Objection Notice; or (c) ceasing to provide the parts of the Services that involve the new Subprocessor Processing Customer Personal Data, subject to a mutual agreement of the Parties to adjust the remuneration for the Services considering their reduced scope.” |
| **Figma** | 15d notice · termination as sole remedy | Data Processing Addendum §3.4–3.5 (Notification of Changes / Objections) | “At least fifteen (15) days before a new Sub-processor begins processing Customer Content, Figma will add the Sub-processor to its sub-processor list and, if Customer has subscribed to notifications, provide Customer with written notice (“Sub-processor Notice Period”).” |

- **Salesforce source:** <https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/Agreements/data-processing-addendum.pdf> — Refund and penalty terms follow in the same section: “SFDC will refund Customer any prepaid fees covering the remainder of the term of such Order Form(s)” … “without imposing a penalty for such termination on Customer.” Notice under §5.2 is sent before authorizing a new sub-processor when the customer subscribes.
- **Datadog source:** <https://www.datadoghq.com/legal/data-processing-addendum/> — §4.1 sets the clock: “Datadog will update the Subprocessors List at least 30 days before appointing a new Subprocessor”. §4.2 adds that unresolved objections after 15 days let either party terminate the affected Order with a pro rata refund — and that failing to object in time means the customer “will be deemed to have authorized Datadog’s use of the Subprocessor and to have waived its right to object.”
- **Figma source:** <https://www.figma.com/legal/dpa/> — §3.5 (quoted above) lets Figma proceed if no resolution is reached within the Notice Period, leaving termination of the affected Order as the customer’s sole and exclusive remedy — with no refund clause.

**Clause-by-clause comparison**

| Dimension | Salesforce | Datadog | Figma |
|---|---|---|---|
| Advance notice | Notice before authorizing a new sub-processor, if subscribed to the list mechanism (§5.2 — no fixed day count) | Subprocessors List updated at least 30 days before appointment (§4.1) | At least 15 days before processing begins; written notice if subscribed (§3.4) |
| Window to object | 30 days from notice (§5.3) | 15 days from the Change Notice (§4.2) | During the Notice Period — minimum 15 days (§3.5) |
| Resolution path | Commercially reasonable service/configuration change within up to 60 days | Not use it, take corrective steps, or stop the affected part of the Service; if unresolved in 15 days, either party may terminate the affected Order with a pro rata refund | Good-faith discussion within the Notice Period; if unresolved, Figma may proceed |
| Endgame / remedy | Terminate the affected Order Form(s) + refund of prepaid fees, no termination penalty | Terminate the affected Order + pro rata refund of unused prepaid amounts | Terminate the affected Order as sole and exclusive remedy (no refund clause) |
| Silence | No deemed-consent clause in §5.3 (objection right is time-bound) | Deemed to have authorized and waived the right to object | No deemed-consent clause in §3.5 |

**Checkpoints**

*Procurement*
- Copy the four clocks into the contract summary: notice → objection window → resolution window → exit/refund. Run your internal review SLA against the shortest clock, not the longest.
- Confirm the notification subscription is live (email/RSS/form) — an unreceived notice still burns the objection window on vendors that publish the list update as notice.

*Security*
- When a notice arrives, read the purpose, location and data categories, not just the name: an AI inference provider added for a feature you never enabled still changes your processing map.
- For vendors whose list is the notice mechanism, set up change monitoring of the subprocessors page and keep dated snapshots.

*Legal*
- Check whether silence is deemed consent (Datadog says so expressly) and whether the only remedy is termination without refund (Figma has no refund clause).
- Where the contract says the customer has 'sole discretion' or Figma-style 'may proceed', record it as a negotiation point before signature, not after the notice lands.

> Watch: Notice periods are counted from different triggers — 'sending notice', 'updating the list', or 'Change Notice' — and subscriptions are often opt-in. If nobody subscribed, the clock may have started on a page you did not read.

---

## Card 03 — AI addenda: flat ban (Airtable), admin toggle (Figma), or consent and objection (Miro)?

*AI ADDENDUM TRAINING CLAUSE*

AI features often carry their own addendum, and that addendum — not the MSA — decides whether your prompts train models. Airtable's AI Terms ban training outright, including by third-party AI providers. Figma's AI Terms turn training on only when an admin toggles “Content Training” on. Miro's AI Features Addendum requires consent for Master Cloud Agreement (Enterprise) customers and an objection mechanism for everyone else.

| Vendor | Posture | Clause reference | Verbatim quote |
|---|---|---|---|
| **Airtable** | Flat ban, incl. third-party providers | Airtable AI Terms §5 (Customer Data Rights and Model Training) | “Airtable will not use, or permit the Third-Party AI Providers or others to use, Input, Output, or any other Customer Data to train generative artificial intelligence models.” |
| **Figma** | Admin toggle — training only when ON | Figma AI Terms §3 (Training AI) | “When “Content Training” is toggled on within Customer’s administrative user settings, Figma may use Customer Content to maintain, improve, and enhance Figma’s products and services by training machine learning and artificial intelligence algorithms and models.” |
| **Miro** | Consent (Enterprise) / objection (others) | Miro AI Features Addendum §3 (Use and Ownership of Input and Output) | “If your use of Miro’s Service is subject to a Master Cloud Agreement, for example, because you are on Miro’s Enterprise Plan, Miro will obtain your consent prior to using your Input and Output for improving its AI Features, including for training or fine tuning underlying models. You may withdraw your consent at any time during your Agreement term.” |

- **Airtable source:** <https://www.airtable.com/company/ai-terms> — §6 adds retention differences by plan: on Enterprise Scale or Business, third-party AI providers will not log Input or Output for human review and will not save or retain them; on Free, Team, Pro or Plus plans, providers may retain Input and Output for up to 30 days for safety and compliance moderation.
- **Figma source:** <https://www.figma.com/legal/ai-terms/> — §4: if the toggle was on and an admin later turns it off, “new Customer Content and edits added after the date the toggle was turned off will not be used to train AI models.” Training is therefore opt-in by an administrator toggle, not banned by default.
- **Miro source:** <https://miro.com/legal/ai-features-addendum/> — Non-enterprise plans (Free, Starter, Business or equivalent): if Miro seeks to use Input and Output to improve its AI Features, it must provide a reasonable means to object (quoted above). If the customer consents or does not object, Miro takes a non-exclusive, perpetual, irrevocable licence to use Input and Output for AI improvement, with direct identifiers removed.

**Clause-by-clause comparison**

| Dimension | Airtable | Figma | Miro |
|---|---|---|---|
| Training permitted? | No — flat ban covering third-party AI providers | Yes, only while the admin “Content Training” toggle is ON | Enterprise (MCA): only with consent; other plans: with a reasonable objection mechanism |
| Default / who controls it | Ban is the default; no toggle to find | Administrative user setting controls it | Enterprise: prior consent + withdrawal right; non-enterprise: objection path |
| What happens on silence | Not applicable — use is prohibited | Toggle state decides | Miro: consent (or no objection) grants a perpetual, irrevocable licence to use Input and Output for AI improvement |
| Retention detail in the AI terms | §6: Enterprise Scale/Business — no human review logging, no saving/retention by providers; Free/Team/Pro/Plus — up to 30 days | Not set out in the AI Terms; refer to DPA | Not set out in the addendum; refer to DPA |

**Checkpoints**

*Procurement*
- Ask three questions in the RFP: does a separate AI addendum exist, what is the training default, and who can change it (admin vs end user). Reviewing only the MSA and DPA misses these clauses.
- Compare the AI addendum against Linear's AI Addendum §13.2–13.3 as a benchmark: Linear bans training of its own models and requires AI subprocessors to process data in a zero-data-retention manner where commercially available.

*Security*
- Check the admin console on day one: is Content Training ON or OFF? Capture the state and restrict who can change it.
- Review the AI section of the subprocessor list to see which model providers receive data, and confirm ZDR or retention limits contractually, not just in marketing FAQs.

*Legal*
- 'Will not train' and 'may use when toggled on' are different risk allocations: for toggle-based regimes, name the authorised toggle-holder and keep an audit trail of changes.
- For consent-based regimes (Miro Enterprise), ask what happens to data processed before withdrawal, and note that silence can grant a perpetual licence on non-enterprise plans.

> Watch: AI terms commonly override the main agreement when they conflict (Figma says so expressly), and AI features can be enabled by a single workspace user before security or legal ever sees the toggle.

---

*ClauseBench is informational only and is not legal advice. Always read the current official document before relying on a clause.*
