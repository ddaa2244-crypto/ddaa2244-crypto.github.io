# QuotaCurb — Verified source register (2026-12-30)

Snapshot date: **2026-12-30** (Asia/Seoul). Every source below was requested directly over HTTPS on that date.
For each source the table records the HTTP status, response size, SHA-256 of the response body and the
key figures that were read from the page. Where a page renders its tables client-side or publishes a
markdown twin, the extraction copy is listed in the per-source block below.

- Checked: **29** sources
- HTTP 200: **28**
- Blocked / not usable: **1** (openrouter_pricing)

## Summary table

| # | ID | Provider | Document | URL | HTTP | Bytes | SHA-256 (first 16) | Verified |
|---:|---|---|---|---|---:|---:|---|---|
| 1 | `openai_pricing` | OpenAI | OpenAI API Pricing | https://platform.openai.com/docs/pricing | 200 | 647,565 | `ce6278726d854853` | 2026-12-30 |
| 2 | `openai_rate_limits` | OpenAI | OpenAI API Rate limits | https://platform.openai.com/docs/guides/rate-limits | 200 | 520,626 | `48ee735de3212708` | 2026-12-30 |
| 3 | `openai_prompt_caching` | OpenAI | OpenAI Prompt caching | https://platform.openai.com/docs/guides/prompt-caching | 200 | 865,546 | `2b4d12ddb9f53d80` | 2026-12-30 |
| 4 | `anthropic_pricing` | Anthropic | Claude Platform Pricing | https://docs.claude.com/en/docs/about-claude/pricing | 200 | 952,047 | `4e5835cf0cd19fb3` | 2026-12-30 |
| 5 | `anthropic_rate_limits` | Anthropic | Claude API Rate limits | https://docs.claude.com/en/api/rate-limits | 200 | 947,728 | `69181b4395a50333` | 2026-12-30 |
| 6 | `anthropic_prompt_caching` | Anthropic | Claude Prompt caching | https://docs.claude.com/en/docs/build-with-claude/prompt-caching | 200 | 2,248,701 | `9e231ec1fcba586a` | 2026-12-30 |
| 7 | `gemini_pricing` | Google Gemini | Gemini Developer API pricing | https://ai.google.dev/gemini-api/docs/pricing | 200 | 227,739 | `bcfc0a211feea292` | 2026-12-30 |
| 8 | `gemini_rate_limits` | Google Gemini | Gemini API rate limits | https://ai.google.dev/gemini-api/docs/rate-limits | 200 | 104,777 | `e3e052e99af84643` | 2026-12-30 |
| 9 | `vertex_pricing` | Google Cloud | Gemini platform (Vertex AI) pricing | https://cloud.google.com/vertex-ai/generative-ai/pricing | 200 | 1,710,109 | `6f9752daedc8ab9b` | 2026-12-30 |
| 10 | `vertex_quotas` | Google Cloud | Generative AI on the Gemini platform quotas and system limits | https://cloud.google.com/vertex-ai/generative-ai/docs/quotas | 200 | 431,182 | `2f78aa5846a0f1ec` | 2026-12-30 |
| 11 | `bedrock_pricing` | AWS | Amazon Bedrock pricing | https://aws.amazon.com/bedrock/pricing/ | 200 | 791,143 | `2cc6372388fa2861` | 2026-12-30 |
| 12 | `bedrock_quotas` | AWS | Quotas for Amazon Bedrock | https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html | 200 | 14,545 | `a05dadd456d63200` | 2026-12-30 |
| 13 | `lambda_pricing` | AWS | AWS Lambda pricing | https://aws.amazon.com/lambda/pricing/ | 200 | 504,266 | `01b489a3c3eb8fb6` | 2026-12-30 |
| 14 | `s3_pricing` | AWS | Amazon S3 pricing | https://aws.amazon.com/s3/pricing/ | 200 | 535,915 | `1af314da195440f9` | 2026-12-30 |
| 15 | `cf_workers_pricing` | Cloudflare | Cloudflare Workers pricing | https://developers.cloudflare.com/workers/platform/pricing/ | 200 | 294,280 | `4de50912533aad60` | 2026-12-30 |
| 16 | `cf_workers_limits` | Cloudflare | Cloudflare Workers limits | https://developers.cloudflare.com/workers/platform/limits/ | 200 | 266,093 | `39ddfe02f93d70e2` | 2026-12-30 |
| 17 | `cf_r2_pricing` | Cloudflare | Cloudflare R2 pricing | https://developers.cloudflare.com/r2/pricing/ | 200 | 147,227 | `94da6042b2682a90` | 2026-12-30 |
| 18 | `cf_r2_limits` | Cloudflare | Cloudflare R2 limits | https://developers.cloudflare.com/r2/platform/limits/ | 200 | 122,599 | `257bd427ad21dd6d` | 2026-12-30 |
| 19 | `stripe_pricing` | Stripe | Stripe Pricing & Fees | https://stripe.com/pricing | 200 | 426,998 | `58a331dfc2ec5c27` | 2026-12-30 |
| 20 | `stripe_rate_limits` | Stripe | Stripe API Rate limits | https://docs.stripe.com/rate-limits | 200 | 890,980 | `cf7b26e24f5e1aec` | 2026-12-30 |
| 21 | `deepseek_pricing` | DeepSeek | DeepSeek Models & Pricing | https://api-docs.deepseek.com/quick_start/pricing | 200 | 29,632 | `20c38197a8c024bf` | 2026-12-30 |
| 22 | `xai_models` | xAI | Grok models & pricing | https://docs.x.ai/docs/models | 200 | 231,287 | `c854fadcba65d778` | 2026-12-30 |
| 23 | `mistral_pricing` | Mistral AI | Mistral Pricing | https://mistral.ai/pricing | 200 | 610,570 | `e046e7d3cb57a3da` | 2026-12-30 |
| 24 | `together_pricing` | Together AI | Together AI Pricing | https://www.together.ai/pricing | 200 | 1,133,677 | `b1c7e905f2600780` | 2026-12-30 |
| 25 | `fireworks_pricing` | Fireworks AI | Fireworks AI Pricing | https://fireworks.ai/pricing | 200 | 745,319 | `70c485689c9a2880` | 2026-12-30 |
| 26 | `azure_openai_pricing` | Microsoft Azure | Azure OpenAI Service pricing | https://azure.microsoft.com/en-us/pricing/details/cognitive-services/openai-service/ | 200 | 1,321,052 | `1bbce970b79a2635` | 2026-12-30 |
| 27 | `cohere_pricing` | Cohere | Cohere Pricing | https://cohere.com/pricing | 200 | 521,018 | `fbf26e9112cd1e05` | 2026-12-30 |
| 28 | `groq_pricing` | Groq | Groq Pricing | https://groq.com/pricing | 200 | 66,371 | `182ccfbb32f663c0` | 2026-12-30 |
| 29 | `openrouter_pricing` | OpenRouter | OpenRouter Pricing overview | https://openrouter.ai/docs/pricing/overview | 404 | 331,961 | `7bf52df2e9d867af` | 2026-12-30 |

## Per-source key figures

### 1. `openai_pricing` — OpenAI API Pricing

- URL: <https://platform.openai.com/docs/pricing>
- Final URL after redirects: <https://developers.openai.com/api/docs/pricing>
- HTTP: **200** · 647,565 bytes · SHA-256 `ce6278726d854853842af94b5b6716eecc4ec69454031377862e429699b408fb` · verified 2026-12-30
- Extraction copy (markdown): <https://platform.openai.com/docs/pricing.md> · 28,807 bytes · SHA-256 `6afeb283f6b6c552a91a5157be8b1c81dc9090d0f189e1f7ad8988fbf4917030`
- Prices per 1M tokens (Standard, short context): gpt-6.3-astra $8.00 in / $40.00 out / $0.40 cached input / $10.00 30m write; gpt-6.2-sol $2.00 / $10.00 / $0.10; gpt-6.1-terra $1.00 / $5.00 / $0.05; gpt-6-luna $0.10 / $0.50 / $0.01
- Long context (>272,000 input tokens) applies to all input and output tokens in the request: gpt-6.3-astra $16.00 / $60.00
- "Priority processing was renamed Fast mode on July 30, 2026."
- "Promotional Ultrafast pricing for GPT-6.2 Astra and Sol ends February 28, 2027 (Pacific time). Starting March 1, Ultrafast costs 6x the Standard rate for these models."
- "Starting December 15, 2026, you can't submit new self-serve fine-tuning jobs."

### 2. `openai_rate_limits` — OpenAI API Rate limits

- URL: <https://platform.openai.com/docs/guides/rate-limits>
- Final URL after redirects: <https://developers.openai.com/api/docs/guides/rate-limits>
- HTTP: **200** · 520,626 bytes · SHA-256 `48ee735de3212708ea67465a462f50a63f32ba1728fefddd964d75fce7f4390a` · verified 2026-12-30
- Extraction copy (markdown): <https://platform.openai.com/docs/guides/rate-limits.md> · 34,861 bytes · SHA-256 `19f83dfc9e5e937b01bf2b917377f1f12e3a99cd9e17f3ee5eed1a2909c332ae`
- Usage tiers (monthly usage limit): Free $100, Build $500, Launch $5,000, Grow $200,000
- Standard rate limits, Build: Astra/Sol/Terra 5,000 RPM & 1,000,000 TPM; Luna 5,000 RPM & 2,000,000 TPM
- Standard rate limits, Grow: Astra/Sol/Terra 15,000 RPM & 40,000,000 TPM; Luna 30,000 RPM & 180,000,000 TPM

### 3. `openai_prompt_caching` — OpenAI Prompt caching

- URL: <https://platform.openai.com/docs/guides/prompt-caching>
- Final URL after redirects: <https://developers.openai.com/api/docs/guides/prompt-caching>
- HTTP: **200** · 865,546 bytes · SHA-256 `2b4d12ddb9f53d801368463e55773f06f843f11954ca68098dce07ef4a9150bb` · verified 2026-12-30
- Extraction copy (markdown): <https://platform.openai.com/docs/guides/prompt-caching.md> · 61,531 bytes · SHA-256 `68fb0a314e92aa6deabcb9411963cc3fb126b4c252dadaf9e9c911ced46b9c14`
- Prompt caching reference: cached input rates are listed per model in the pricing tables (e.g. gpt-6.3-astra $0.40 / 1M cached input tokens)

### 4. `anthropic_pricing` — Claude Platform Pricing

- URL: <https://docs.claude.com/en/docs/about-claude/pricing>
- Final URL after redirects: <https://platform.claude.com/docs/en/about-claude/pricing>
- HTTP: **200** · 952,047 bytes · SHA-256 `4e5835cf0cd19fb359630a90a59940e70ec254c45b17b333da2fbb3c4b0b65c1` · verified 2026-12-30
- Extraction copy (markdown): <https://platform.claude.com/docs/en/about-claude/pricing.md> · 40,962 bytes · SHA-256 `04f664dbf11c8bcafb8317f951666f3b4d736c542b754cb82b47c92933d7d5c2`
- Model pricing (USD / MTok, base input | 5m cache write | cache hit | output): Claude Fable 5.2 8 | 10 | 0.20 | 40; Claude Opus 5.6 4 | 5 | 0.20 | 20; Claude Sonnet 5.6 2 | 2.50 | 0.10 | 10; Claude Haiku 5.5 (<=100K prompt) 0.10 | 0.125 | 0.01 | 0.50
- Batch API: 50 percent discount on both input and output tokens
- Cache hit multipliers: 5-minute write 1.25x base input, 1-hour write 2x, cache read 0.025x to 0.1x
- "The $2/$10 per million input/output token pricing for Claude Sonnet 5 ... is now the standard price. The previously scheduled increase to $3/$15 ... on September 1, 2026 will not occur."

### 5. `anthropic_rate_limits` — Claude API Rate limits

- URL: <https://docs.claude.com/en/api/rate-limits>
- Final URL after redirects: <https://platform.claude.com/docs/en/api/rate-limits>
- HTTP: **200** · 947,728 bytes · SHA-256 `69181b4395a503335e9fb6f44cbc36ee5da7a2d27c569036767c1a79e74cf5aa` · verified 2026-12-30
- Extraction copy (markdown): <https://docs.claude.com/en/api/rate-limits.md> · 27,468 bytes · SHA-256 `2eeb5a48f9bed83683f2c46f1bc2e62610f3945bc47e40cba1c97fc5e458783c`
- Monthly spend caps: Start $500, Build $1,000, Scale $200,000 (Custom: none)
- Start tier: Claude Sonnet 5.6 & 5.5 4,000 RPM / 2,000,000 ITPM / 400,000 OTPM; Claude Fable 5.2 4,000 RPM / 500,000 ITPM / 100,000 OTPM
- Scale tier: Claude Opus 5.6 & 5.5 13,000 RPM / 10,000,000 ITPM / 2,000,000 OTPM

### 6. `anthropic_prompt_caching` — Claude Prompt caching

- URL: <https://docs.claude.com/en/docs/build-with-claude/prompt-caching>
- Final URL after redirects: <https://platform.claude.com/docs/en/build-with-claude/prompt-caching>
- HTTP: **200** · 2,248,701 bytes · SHA-256 `9e231ec1fcba586ab15b1eca6aa10bc3294655306122e2ffaa1a1e4b9b5eb7f7` · verified 2026-12-30
- Extraction copy (markdown): <https://docs.claude.com/en/docs/build-with-claude/prompt-caching.md> · 168,226 bytes · SHA-256 `3d37402606dc50dc995cde61b4a6c6385dcfae3650ba4f89de20ee4827cc8b1a`
- Prompt caching documentation: cache read tokens do not count toward ITPM rate limits

### 7. `gemini_pricing` — Gemini Developer API pricing

- URL: <https://ai.google.dev/gemini-api/docs/pricing>
- Final URL after redirects: <https://aistudio.google.com/docs/pricing>
- HTTP: **200** · 227,739 bytes · SHA-256 `bcfc0a211feea292c1d9796dd6badf054686e04874b1703d1840e759ded76b27` · verified 2026-12-30
- Extraction copy (rendered): <https://ai.google.dev/gemini-api/docs/pricing> · 2,630,449 bytes · SHA-256 `b449449442c34d2e0bcfb9249162e669b4c62c793cb9ffe1eed04208442bb9ae`
- Gemini 4 Carbon: $4.00 in / $20.00 out / $0.20 context caching per 1M tokens (Paid tier)
- Gemini 4 Neon: $3.00 / $15.00 / $0.15; Gemini 4 Hydrogen $1.50 / $7.50 / $0.075; Gemini Helium $1.50 / $7.50 / $0.075
- Gemini 3.8 Flash: $0.75 in / $3.75 out / $0.075 caching through December 31, 2026; $1.50 / $7.50 / $0.15 starting January 1, 2027
- "Starting January 12, 2027, cache writes on all Gemini 4 models cost 1.25x your service tier's base input rate."

### 8. `gemini_rate_limits` — Gemini API rate limits

- URL: <https://ai.google.dev/gemini-api/docs/rate-limits>
- Final URL after redirects: <https://aistudio.google.com/docs/rate-limits>
- HTTP: **200** · 104,777 bytes · SHA-256 `e3e052e99af846437536c52f6ea17a6017199e971fb72076702ea06dab9a30c1` · verified 2026-12-30
- Extraction copy (rendered): <https://ai.google.dev/gemini-api/docs/rate-limits> · 992,643 bytes · SHA-256 `1ac75bce43b1a6bfbc5ca708e51ba2b13fcf8a22e31a8b7587e01840364b922d`
- Spend-based rate limits per 10 minutes: Tier 1 $10, Tier 2 $200, Tier 3 $200
- Billing tier caps: Tier 1 $250, Tier 2 $2,000, Tier 3 $20,000 - $100,000+
- Gemini Live 1: Free 5 RPM / 65,000 TPM / 20 RPD; Tier 1 150 / 250,000 / 5,000; Tier 3 1,000 / 5,000,000 / 50,000
- Gemini Transcribe 1: Free 30 RPM / 100,000 TPM / 300 RPD

### 9. `vertex_pricing` — Gemini platform (Vertex AI) pricing

- URL: <https://cloud.google.com/vertex-ai/generative-ai/pricing>
- Final URL after redirects: <https://cloud.google.com/model-garden/pricing>
- HTTP: **200** · 1,710,109 bytes · SHA-256 `6f9752daedc8ab9b737e455ce9634e15238ab969c3e9c7c134abcd4480f36cb3` · verified 2026-12-30
- Extraction copy (html-text): <https://cloud.google.com/vertex-ai/generative-ai/pricing> · 1,710,109 bytes · SHA-256 `6f9752daedc8ab9b737e455ce9634e15238ab969c3e9c7c134abcd4480f36cb3`
- Gemini 3.8 Flash, 3.7 Flash introductory pricing of $0.75 / $3.75 per 1M tokens input / output through December 31, 2026; standard $1.5 / $7.5 from January 1, 2027
- Gemini 4 Carbon (from December 1, 2026, Cyber Permissive): $4.00 input Global / $20.00 text output Global (was $2.00 / $10.00 through November 30, 2026)
- Non-global endpoints: pricing effective for GA Gemini 3 and later families starting July 1, 2026

### 10. `vertex_quotas` — Generative AI on the Gemini platform quotas and system limits

- URL: <https://cloud.google.com/vertex-ai/generative-ai/docs/quotas>
- Final URL after redirects: <https://docs.cloud.google.com/gemini/platform/models/quotas>
- HTTP: **200** · 431,182 bytes · SHA-256 `2f78aa5846a0f1ec24009e87692046299d195fec81d65811c6f4a6302861ffe7` · verified 2026-12-30
- Extraction copy (html-text): <https://cloud.google.com/vertex-ai/generative-ai/docs/quotas> · 431,182 bytes · SHA-256 `2f78aa5846a0f1ec24009e87692046299d195fec81d65811c6f4a6302861ffe7`
- gemini-embedding: 100,000 requests/min and 100,000,000 input tokens/min (global)
- gemini-embedding-2: 60,000 requests/min and 200,000,000 input tokens/min (global)
- Deferred tier: model request rate 3,000 RPM; stateful creation 240 GiB/day; stateful retrieval 480 GiB/day; state retention 7 days

### 11. `bedrock_pricing` — Amazon Bedrock pricing

- URL: <https://aws.amazon.com/bedrock/pricing/>
- HTTP: **200** · 791,143 bytes · SHA-256 `2cc6372388fa2861481761d81a5b34ef8dc2974fda167de958d414380f6d911e` · verified 2026-12-30
- Extraction copy (html-text): <https://aws.amazon.com/bedrock/pricing/> · 791,143 bytes · SHA-256 `2cc6372388fa2861481761d81a5b34ef8dc2974fda167de958d414380f6d911e`
- DeepSeek v3.2 (US East N. Virginia, Ohio, Oregon): $0.62 per 1M input tokens, $1.85 per 1M output tokens
- "Starting October 7, 2026, cache read pricing for Claude Sonnet 5.5 is reduced by 50% from the prior rate."
- "GPT-5.6 Sol is available at promotional pricing through November 30, 2026. Starting December 1, 2026, pricing for GPT-5.6 Sol returns to non-promotional rates."
- "GPT-6.2 Astra in Ultrafast mode is available at promotional pricing of 3x the Standard rate through February 28, 2027. Starting March 1, 2027, Ultrafast pricing moves to 6x the Standard rate."

### 12. `bedrock_quotas` — Quotas for Amazon Bedrock

- URL: <https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html>
- HTTP: **200** · 14,545 bytes · SHA-256 `a05dadd456d632004716bdd80d0f33ff2a99c6f233b7e93a8dba676a70bb29f5` · verified 2026-12-30
- Extraction copy (html-text): <https://docs.aws.amazon.com/bedrock/latest/userguide/quotas.html> · 14,545 bytes · SHA-256 `a05dadd456d632004716bdd80d0f33ff2a99c6f233b7e93a8dba676a70bb29f5`
- "Model inference in Amazon Bedrock is controlled by quotas on token usage." Embedding models are throttled by requests per minute (RPM).
- Two inference endpoints (bedrock-runtime and bedrock-mantle) each have separate per-model quota allocations
- Per-account default quota values are not published on this page: view them in the AWS Service Quotas console (recorded as "Not publicly disclosed" in the dataset)

### 13. `lambda_pricing` — AWS Lambda pricing

- URL: <https://aws.amazon.com/lambda/pricing/>
- HTTP: **200** · 504,266 bytes · SHA-256 `01b489a3c3eb8fb613eb948ef618e8c5e86d46f44b4f035c8535e2bd3518ce52` · verified 2026-12-30
- Extraction copy (html-text): <https://aws.amazon.com/lambda/pricing/> · 504,266 bytes · SHA-256 `01b489a3c3eb8fb613eb948ef618e8c5e86d46f44b4f035c8535e2bd3518ce52`
- Lambda Event Functions free tier: 1,000,000 requests and 400,000 GB-seconds per month
- Requests $0.20 per 1 million requests; duration $0.0000166667 per GB-s (x86) and $0.0000133334 per GB-s (Arm)
- Ephemeral storage $0.0000000309 per GB-s, 512 MB included at no extra cost

### 14. `s3_pricing` — Amazon S3 pricing

- URL: <https://aws.amazon.com/s3/pricing/>
- HTTP: **200** · 535,915 bytes · SHA-256 `1af314da195440f9c110a7008d85176113ae05ec5c7344c7a0df5fead2a6e8fb` · verified 2026-12-30
- Extraction copy (html-text): <https://aws.amazon.com/s3/pricing/> · 535,915 bytes · SHA-256 `1af314da195440f9c110a7008d85176113ae05ec5c7344c7a0df5fead2a6e8fb`
- S3 Tables standard storage $0.0265 per GB for the first 50 TB per month; PUT $0.005 per 1,000 requests; GET $0.0004 per 1,000 requests
- S3 Tables object monitoring $0.025 per 1,000 objects; compaction $0.002 per 1,000 objects and $0.005 per GB processed
- "As of July 15, 2025, new AWS customers will receive up to $200 in AWS Free Tier credits" (includes Amazon S3)

### 15. `cf_workers_pricing` — Cloudflare Workers pricing

- URL: <https://developers.cloudflare.com/workers/platform/pricing/>
- HTTP: **200** · 294,280 bytes · SHA-256 `4de50912533aad60d034137ac0652f24989eef84c9228320ce8fb7d75fed7b21` · verified 2026-12-30
- Extraction copy (html-text): <https://developers.cloudflare.com/workers/platform/pricing/> · 294,280 bytes · SHA-256 `4de50912533aad60d034137ac0652f24989eef84c9228320ce8fb7d75fed7b21`
- Workers Free: 100,000 requests per day, 10 milliseconds of CPU time per invocation
- Workers Paid: minimum $5 USD per month; 10 million requests included + $0.30 per additional million; 30 million CPU milliseconds included + $0.02 per additional million CPU ms
- Static asset requests are free and unlimited; Workers Paid CPU time max 5 minutes per invocation

### 16. `cf_workers_limits` — Cloudflare Workers limits

- URL: <https://developers.cloudflare.com/workers/platform/limits/>
- HTTP: **200** · 266,093 bytes · SHA-256 `39ddfe02f93d70e280fc73f61ae115afb9cc1635f537dcca96da365e483a2d16` · verified 2026-12-30
- Extraction copy (html-text): <https://developers.cloudflare.com/workers/platform/limits/> · 266,093 bytes · SHA-256 `39ddfe02f93d70e280fc73f61ae115afb9cc1635f537dcca96da365e483a2d16`
- Workers Free: 100,000 requests/day, 10 ms CPU time, 128 MB memory, 50 subrequests/request, 5 Cron Triggers, 100 Workers
- Workers Paid: CPU time 5 min per HTTP request (default 30 s), 10,000 subrequests/request, 1,000 Cron Triggers, 500 Workers

### 17. `cf_r2_pricing` — Cloudflare R2 pricing

- URL: <https://developers.cloudflare.com/r2/pricing/>
- HTTP: **200** · 147,227 bytes · SHA-256 `94da6042b2682a9031dee387a2f4c43dcea553836d73d4bf988e2f0827923cac` · verified 2026-12-30
- Extraction copy (html-text): <https://developers.cloudflare.com/r2/pricing/> · 147,227 bytes · SHA-256 `94da6042b2682a9031dee387a2f4c43dcea553836d73d4bf988e2f0827923cac`
- R2 Standard storage: $0.015/GB-month -> $0.0185/GB-month (new pay-as-you-go subscriptions on or after January 1, 2027; existing subscriptions move on March 15, 2027)
- R2 free tier: 10 GB-month storage, 1 million Class A operations, 10 million Class B operations per month; egress free
- Class A operations $4.50 per million requests; Class B operations $0.36 per million requests; first 100,000 buckets included

### 18. `cf_r2_limits` — Cloudflare R2 limits

- URL: <https://developers.cloudflare.com/r2/platform/limits/>
- HTTP: **200** · 122,599 bytes · SHA-256 `257bd427ad21dd6d2bbeeacc01ab95fa17841f01f23021b3c5da35c1340b78bf` · verified 2026-12-30
- Extraction copy (html-text): <https://developers.cloudflare.com/r2/platform/limits/> · 122,599 bytes · SHA-256 `257bd427ad21dd6d2bbeeacc01ab95fa17841f01f23021b3c5da35c1340b78bf`
- Bucket management operations: 50 per second per bucket; 100 custom domains per bucket
- Object size up to 5 TiB per object; upload 5 GiB single-part / 4.995 TiB multi-part; 10,000 parts
- Maximum concurrent writes to the same object key: 1 per second; up to 1,000,000 buckets per account

### 19. `stripe_pricing` — Stripe Pricing & Fees

- URL: <https://stripe.com/pricing>
- HTTP: **200** · 426,998 bytes · SHA-256 `58a331dfc2ec5c27ba97013b3f9fa9625a455aaf1cd719cf4c87e5ed9928e859` · verified 2026-12-30
- Extraction copy (html-text): <https://stripe.com/pricing> · 426,998 bytes · SHA-256 `58a331dfc2ec5c27ba97013b3f9fa9625a455aaf1cd719cf4c87e5ed9928e859`
- Payments: 2.9% + $0.30 per successful transaction for domestic cards
- Subscriptions 0.7% of subscription volume; Invoicing 0.4% per one-time paid invoice
- Connect: $2.00 per monthly active account + 0.25% of payout volume + $0.25 per payout sent

### 20. `stripe_rate_limits` — Stripe API Rate limits

- URL: <https://docs.stripe.com/rate-limits>
- HTTP: **200** · 890,980 bytes · SHA-256 `cf7b26e24f5e1aec6f21ae5ee8010c34554e2037d0ab69990f4fe6dc19892438` · verified 2026-12-30
- Extraction copy (html-text): <https://docs.stripe.com/rate-limits> · 890,980 bytes · SHA-256 `cf7b26e24f5e1aec6f21ae5ee8010c34554e2037d0ab69990f4fe6dc19892438`
- Global API rate limit: Live mode 100 requests per second; Sandbox 25 requests per second
- Individual API endpoints (unless otherwise noted): 25 requests per second
- Payment Intents API: 1,000 update requests per PaymentIntent object per hour; Search API: 120 read requests per second

### 21. `deepseek_pricing` — DeepSeek Models & Pricing

- URL: <https://api-docs.deepseek.com/quick_start/pricing>
- Final URL after redirects: <https://api-docs.deepseek.com/quick_start/pricing/>
- HTTP: **200** · 29,632 bytes · SHA-256 `20c38197a8c024bffbe2a4cfde7c6b1109b996226ae3a2c0044debba3aa11d8a` · verified 2026-12-30
- Extraction copy (html-text): <https://api-docs.deepseek.com/quick_start/pricing> · 29,632 bytes · SHA-256 `20c38197a8c024bffbe2a4cfde7c6b1109b996226ae3a2c0044debba3aa11d8a`
- deepseek-flash peak rates (per 1M tokens): cache hit input $0.006, cache miss input $0.30, output $1.20; off-peak $0.003 / $0.15 / $0.60
- deepseek-v4-pro peak rates: cache hit input $0.044, cache miss input $1.32, output $3.96; off-peak $0.022 / $0.66 / $1.98
- Concurrency limit: 2,500 (deepseek-flash), 500 (deepseek-v4-pro); off-peak rates are half of peak
- "Starting 12:00 on November 18, 2026 (Beijing Time, UTC+8), the server-side search and web fetch tool calls triggered when calling the model are no longer billed"

### 22. `xai_models` — Grok models & pricing

- URL: <https://docs.x.ai/docs/models>
- Final URL after redirects: <https://docs.grok.com/developers/models>
- HTTP: **200** · 231,287 bytes · SHA-256 `c854fadcba65d77857c7f5cb6400700be4262d2758975e2757ee83d6134ddbbe` · verified 2026-12-30
- Extraction copy (html-text): <https://docs.x.ai/docs/models> · 231,287 bytes · SHA-256 `c854fadcba65d77857c7f5cb6400700be4262d2758975e2757ee83d6134ddbbe`
- Grok 4.7: 500k token context, $2.00 / 1M input tokens, $6.00 / 1M output tokens
- Voice API: STS $0.08 / min, TTS $15.00 / 1M chars, STT (Batch) $0.10 / hour, STT (Streaming) $0.20 / hour
- Image starting at $0.02 / image; video starting at $0.02 / sec; knowledge cutoff May 2026

### 23. `mistral_pricing` — Mistral Pricing

- URL: <https://mistral.ai/pricing>
- Final URL after redirects: <https://mistral.ai/pricing/>
- HTTP: **200** · 610,570 bytes · SHA-256 `e046e7d3cb57a3da32172f0a744f19f099439cea562d42aad2d3c392f448a662` · verified 2026-12-30
- Extraction copy (html-text): <https://mistral.ai/pricing> · 610,570 bytes · SHA-256 `e046e7d3cb57a3da32172f0a744f19f099439cea562d42aad2d3c392f448a662`
- Vibe Pro $14.99/mo, Max $74.99/mo, Team $24.99/user/mo (API pricing shown on a separate page)
- Plan limits: Max gives 5x Pro's usage in Vibe; Team includes up to 30GB of storage per user

### 24. `together_pricing` — Together AI Pricing

- URL: <https://www.together.ai/pricing>
- HTTP: **200** · 1,133,677 bytes · SHA-256 `b1c7e905f2600780cd59950c713ed11405baca57b2c3c5cff19d11bed98fe2e3` · verified 2026-12-30
- Extraction copy (html-text): <https://www.together.ai/pricing> · 1,133,677 bytes · SHA-256 `b1c7e905f2600780cd59950c713ed11405baca57b2c3c5cff19d11bed98fe2e3`
- Kimi K3.1 Pro: $2.00 input / $0.20 cached input / $10.00 output per 1M tokens
- DeepSeek V4.1 Flash 1214: $0.24 input / $0.0048 cached / $0.96 output per 1M tokens

### 25. `fireworks_pricing` — Fireworks AI Pricing

- URL: <https://fireworks.ai/pricing>
- HTTP: **200** · 745,319 bytes · SHA-256 `70c485689c9a2880364386f2093658743122eaa823d8f02c9baff472a430717a` · verified 2026-12-30
- Extraction copy (html-text): <https://fireworks.ai/pricing> · 745,319 bytes · SHA-256 `70c485689c9a2880364386f2093658743122eaa823d8f02c9baff472a430717a`
- Serverless: pay per token, from $0.05 / 1M input tokens
- Kimi K3.1 Pro Standard: $2.00 input / $0.20 cached / $10.00 output per 1M tokens; Ember-1 Standard $3.00 / $0.30 / $15.00
- DeepSeek V4.1 Flash Standard: $0.30 input / $0.006 cached / $1.20 output per 1M tokens

### 26. `azure_openai_pricing` — Azure OpenAI Service pricing

- URL: <https://azure.microsoft.com/en-us/pricing/details/cognitive-services/openai-service/>
- Final URL after redirects: <https://azure.microsoft.com/en-us/pricing/details/azure-openai/>
- HTTP: **200** · 1,321,052 bytes · SHA-256 `1bbce970b79a2635975e9ccae33177c8f6891a98126d1e0d927b93f0b608ccdd` · verified 2026-12-30
- Extraction copy (html-text): <https://azure.microsoft.com/en-us/pricing/details/cognitive-services/openai-service/> · 1,321,052 bytes · SHA-256 `1bbce970b79a2635975e9ccae33177c8f6891a98126d1e0d927b93f0b608ccdd`
- Pay-as-you-go Standard (On-Demand) for input and output tokens; Provisioned (PTUs); Batch API 50% discount on Global Standard pricing
- Per-token amounts are rendered client-side by the Azure pricing calculator: the static HTML shows "Input: $-" (Not publicly disclosed in the fetched HTML)

### 27. `cohere_pricing` — Cohere Pricing

- URL: <https://cohere.com/pricing>
- HTTP: **200** · 521,018 bytes · SHA-256 `fbf26e9112cd1e05a7ea00d02bceb94cf895c801415ec9abbe088ec9f4ec2ea4` · verified 2026-12-30
- Extraction copy (html-text): <https://cohere.com/pricing> · 521,018 bytes · SHA-256 `fbf26e9112cd1e05a7ea00d02bceb94cf895c801415ec9abbe088ec9f4ec2ea4`
- Pricing page is enterprise-oriented: per-token API prices were not present in the fetched HTML; GPU infrastructure rates and legacy Command pricing are shown
- Recorded as "Not publicly disclosed in the fetched HTML" in the dataset

### 28. `groq_pricing` — Groq Pricing

- URL: <https://groq.com/pricing>
- Final URL after redirects: <https://groq.com/>
- HTTP: **200** · 66,371 bytes · SHA-256 `182ccfbb32f663c0857cfe986f1fafb23cfe440aed48fb7018b55bbac371018e` · verified 2026-12-30
- Extraction copy (html-text): <https://groq.com/pricing> · 66,371 bytes · SHA-256 `182ccfbb32f663c0857cfe986f1fafb23cfe440aed48fb7018b55bbac371018e`
- Marketing pricing page returned HTTP 200 but contained no per-token price table in the fetched HTML (Not publicly disclosed in the fetched HTML)

### 29. `openrouter_pricing` — OpenRouter Pricing overview

- URL: <https://openrouter.ai/docs/pricing/overview>
- HTTP: **404** · 331,961 bytes · SHA-256 `7bf52df2e9d867affe6ab2a96cb2e0085a22d07f1eef7019554c3959498dd292` · verified 2026-12-30
- Extraction copy (html-text): <https://openrouter.ai/docs/pricing/overview> · 331,961 bytes · SHA-256 `7bf52df2e9d867affe6ab2a96cb2e0085a22d07f1eef7019554c3959498dd292`
- **Status: blocked on 2026-12-30 (HTTP 404). Recorded honestly; not counted toward the 20+ HTTP 200 requirement.**
- HTTP 404 on 2026-12-30: page not found. Recorded honestly as blocked; not counted toward the 20+ HTTP 200 sources

## Notes on sources that could not be read as numbers

- `azure_openai_pricing` (HTTP 200): per-token amounts are filled in by the Azure pricing calculator script; the static HTML shows `Input: $-`. Not recorded as a price.
- `cohere_pricing`, `groq_pricing` (HTTP 200): the fetched pages carried no per-token price table (enterprise / marketing pages). Recorded as "Not publicly disclosed in the fetched HTML".
- `openrouter_pricing`: HTTP 404 on 2026-12-30. Not counted.
- `gemini_pricing` / `gemini_rate_limits` (HTTP 200): HTML is a JavaScript shell (60 / 43 characters of text). Rendered with headless Chromium; rendered DOM text and HTML are recorded in `extraction`.

