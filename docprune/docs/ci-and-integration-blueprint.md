# DocPrune - CI and integration blueprint (GitHub Actions + lychee + Vale, free tiers only)

Status: design document for the free DocPrune browser tool. Written 2026-12-30.
Companion files: `docs/sources-verified-2026-12-30.md` (29 primary sources, all HTTP 200 on 2026-12-30), `README.md`,
`app/docprune-engine.js` (the reference scoring rules).

> Scope note. The browser prototype in `app/` is **SIMULATED / CLIENT-SIDE ONLY**: it parses Markdown/CSV that a
> person pastes or uploads and never checks the network. This blueprint describes what comes *after* the prototype -
> running the same ideas on a repository with free CI - and states plainly where the free tiers end. Nothing in this
> document has been deployed: no workflow has been run, no repository has been created, no external account was touched.

---

## 1. Why a CI layer at all

The prototype answers "how healthy is this wiki snapshot right now?". CI answers "did this pull request make it
worse?". The two use the same inputs and the same rules:

| Question | Prototype (app/) | CI blueprint (this doc) |
|---|---|---|
| When does it run? | When a person opens the page | On every pull request that touches docs; weekly cron |
| What is the input? | Pasted / uploaded Markdown bundle or CSV | Markdown files in the repository (docs-as-code) |
| Link checking | Internal links against the loaded set; external never checked | `lychee` over files; `--offline` mode for local-only link maps |
| Prose / terminology | 12-term deprecated dictionary in `docprune-engine.js` | Vale package with a `substitution` rule built from the same list |
| Structure | Duplicate titles, missing owner, missing review date | `markdownlint` + a small policy script that reuses `docprune-engine.js` |
| Policy drift | 6 policy keys compared across loaded docs | Same 6 keys compared across changed files and their peers |
| Output | Health score, findings, fixes, CSV/JSON, A4 report | Job summary + SARIF/JSON artifact; optional issue on failure |

Docs-as-code is the established practice for this: Write the Docs defines it as writing documentation with the same
tools as code - issue trackers, version control (Git), plain text markup (Markdown, reStructuredText, AsciiDoc), code
reviews and automated tests (source: `writethedocs_docs_as_code`, fetched 2026-12-30).

---

## 2. Repository contract (what the docs must look like)

The prototype's Markdown front matter is the contract. One file per document, front matter delimited by `---`:

```markdown
---
path: /eng/runbooks/db-failover
title: Database Failover Runbook
team: Platform
owner: platform-oncall
last_reviewed: 2026-09-01
---
# Database Failover Runbook
...
```

Rules enforced by the engine (and therefore by CI):

- `title` is required. `path` defaults to `/<slugified title>` if omitted.
- `last_reviewed` must be `YYYY-MM-DD` when present; absent means "treated as >365 days" (critical stale).
- `owner` must be a team or role; empty or `TBD` is a `NO_OWNER` finding.
- Internal links start with `/` (site-absolute) or are relative to the file's directory (`./`, `../`); a `.md`
  suffix, query and `#fragment` are ignored before comparing against known paths.
- `http(s):`, `mailto:`, `tel:` and `//host` links are **external** and are never fetched by the prototype.

Suggested repository layout:

```
docs/
  start/…                   Markdown documents with front matter
  eng/runbooks/…
  security/…
.docprune/
  policy-keys.json          the 6 policy extractors (shared with CI)
  deprecated-terms.yml      Vale substitution style built from the 12-term dictionary
  link-map.json             optional path -> URL map for SSO-protected internal targets
.vale.ini
.github/workflows/docs-health.yml
```

---

## 3. Workflow design

### 3.1 Triggers

- `pull_request` with `paths: ['docs/**', '.docprune/**', '.vale.ini', '.github/workflows/docs-health.yml']` -
  fast feedback on the change.
- `schedule` weekly (e.g. Monday 00:00 UTC) - catches link rot and review expiry that happens with no PR at all.
- `workflow_dispatch` - manual full run.

### 3.2 Jobs

| Job | Tool | What it fails on | Typical cost |
|---|---|---|---|
| `links` | lychee (or lychee-action) | Any broken link in `docs/**` (external links depend on `--offline`) | Seconds to a few minutes |
| `prose` | Vale | Error-level style findings (deprecated terms, banned phrases) | Seconds |
| `structure` | markdownlint | Error-level Markdown rule violations | Seconds |
| `policy` | Node + `docprune-engine.js` | New broken internal links, owner/review violations, policy conflicts on changed files | Seconds |
| `summary` | Node script | Never fails; writes job summary (`$GITHUB_STEP_SUMMARY`) and uploads JSON artifact | Seconds |

### 3.3 Workflow sketch

This is a design sketch, not a deployed file. Action versions shown are the ones seen in the fetched READMEs on
2026-12-30 (`actions/checkout@v5`, `lycheeverse/lychee-action@v2`); pin every action to a commit SHA in a real repo.

```yaml
name: docs-health
on:
  pull_request:
    paths: ['docs/**', '.docprune/**', '.vale.ini', '.github/workflows/docs-health.yml']
  schedule:
    - cron: '0 0 * * 1'
  workflow_dispatch:

permissions:
  contents: read
  pull-requests: write

jobs:
  links:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - name: Link check (offline: internal links only)
        uses: lycheeverse/lychee-action@v2
        with:
          # --offline blocks network requests: a $0-safe default for private docs.
          # Drop --offline only for public docs where external-link rot matters.
          args: --offline --no-progress --format markdown ./docs
          fail: true

  prose:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      # Install Vale from its official release archive (or a pinned container image),
      # then lint with the repo's .vale.ini.
      - name: Vale
        run: |
          vale sync
          vale --output=line docs/

  structure:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npx --yes markdownlint-cli2 "docs/**/*.md"

  policy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - name: DocPrune policy checks
        run: node .docprune/run-policy.mjs --docs docs --as-of "$(date -u +%F)" --fail-on high
```

`.docprune/run-policy.mjs` is a thin wrapper: load `app/docprune-engine.js` from this package (or copy it into
`.docprune/`), parse every `docs/**/*.md` with `parseAny()`, call `analyzeWiki(docs, { asOf })`, then:

- fail when a document *changed in the PR* has a new `BROKEN_LINK` or `POLICY_CONFLICT` finding;
- warn (do not fail) for `STALE_DOC` older than 180 days and `NO_OWNER`;
- write `summary` to `$GITHUB_STEP_SUMMARY` and the JSON export as an artifact.

### 3.4 Link checking in a private wiki (the `--offline` detail)

lychee's `--offline` flag "Only check local files and block network requests" (lychee README, fetched 2026-12-30).
That is the right default for an internal wiki: every internal link target is a file in the repository, so lychee can
resolve relative paths and a `--base-url`-style mapping without touching the network. Tools in the same family:
`markdown-link-check` (npm, checks hyperlinks in Markdown, reports dead links, JUnit reporter) and Docusaurus's own
`onBrokenLinks: 'throw'` (the default: "to ensure you never ship any broken link") plus the newer
`markdown.hooks.onBrokenMarkdownLinks` (the old `onBrokenMarkdownLinks` key is deprecated in v3.9).

For external links, a weekly scheduled run *without* `--offline` is the design choice to make; it costs more minutes
(long-tail external URLs) and can fail for reasons outside the team's control, which is why the PR job stays offline.

### 3.5 Deprecated terms as a Vale rule

The 12-term dictionary from `app/docprune-engine.js` maps directly to a Vale `substitution` rule
(`.docprune/deprecated-terms.yml`):

```yaml
extends: substitution
message: "Use '%s' instead of '%s'."
level: warning
ignorecase: true
swap:
  master branch: main branch
  TLS 1.0: TLS 1.2 or later
  TLS 1.1: TLS 1.2 or later
  Basic auth: SSO + MFA
  VPN required: Zero Trust access (ZTNA)
  tape backup: encrypted object-storage snapshots
  shared mailbox password: delegated mailbox access
  90-day password rotation: rotate only on compromise (NIST SP 800-63B-4)
  v1 API: v2 API
  billing portal v1: billing portal v2
  Price List v1: Price List v2
  legacy API token: scoped service token
```

`.vale.ini` points at the style package and sets `MinAlertLevel = warning` (Vale config keys seen in the fetched docs:
`StylesPath`, `Packages`, `Vocabularies`, `MinAlertLevel`, `BasedOnStyles`, `IgnoredScopes`).

One caution: Vale's substitution syntax is pattern based, so punctuation-heavy phrases (`TLS 1.0`) should be quoted or
regex-escaped when the style is implemented; the YAML above is a starting point, not a tested style package.

### 3.6 Policy drift rules in CI

The six extractors in `docprune-engine.js` (`POLICY_RULES`) become `.docprune/policy-keys.json`. In CI the
comparison set is the whole `docs/**` tree (so a change to one file can conflict with an unchanged peer). CI output:

- `POLICY_CONFLICT` on every document involved, listing the conflicting value and the peer path;
- exit code 1 when `--fail-on high` and a conflict is introduced in the PR;
- the job summary lists each conflicting key with both sentences, so a reviewer can pick the canonical value.

The engine does not adjudicate: a human picks the canonical value. That is a feature - automated policy decisions
without an owner are how the second policy got written in the first place.

---

## 4. Free-tier facts (from primary sources, fetched 2026-12-30)

| Item | Fact | Source |
|---|---|---|
| GitHub Free included compute | **$12 USD per month**, expressed as a monetary amount (not fixed minutes) | `gha_billing` |
| Linux runner rate | **$0.006 USD per minute** (baseline Linux) | `gha_billing` |
| Public repositories | Standard GitHub-hosted runners in public repositories remain **free** | `gha_billing` |
| Artifact storage (Free) | **500 MB** | `gha_limits` |
| Cache storage (Free) | **10 GB** per repository | `gha_limits` |
| Job execution time | **6 hours** per job (job is terminated and fails at the limit) | `gha_limits` |
| Workflow run time | **35 days** per workflow run | `gha_limits` |
| Concurrent jobs (Free) | **20** total, of which **5** macOS | `gha_limits` |
| Hosted runners | Standard 2-core and 4-core Linux runners (plus larger / self-hosted options) | `gha_hosted_runners` |

### 4.1 Budget estimate (an estimate, clearly labelled)

Assumptions: private repository; docs-health workflow takes **2 minutes** per pull-request run (links offline +
Vale + markdownlint + policy); **4 PR runs per working day** (~88/month); a weekly scheduled run that checks external
links takes **6 minutes** (~26/month). Total ≈ 114 minutes/month × $0.006 = **$0.68 USD/month** of the $12 included
compute. Even a 10× busier repository (≈ 1,140 minutes) stays under $12 (≈ $6.84).

These numbers are arithmetic on the published rates, not measured runs. The real cost depends on how many external
links a scheduled run checks, how often the docs change, and whether the repository is public (free).

### 4.2 Where the free tier ends

- **Private repositories above the included compute**: every minute beyond $12/month is billed at the listed rate
  ($0.006/min baseline Linux). There is no way to stay at $0 if a busy private repo exceeds it.
- **Artifact storage over 500 MB** on GitHub Free is a hard storage limit (GitHub Support cannot increase it, per the
  limits page); rotate or expire artifacts.
- **SSO-protected targets**: CI cannot authenticate into a private Confluence/Notion page or an internal URL behind
  SSO. A repository export is the input; the CI job only sees files.
- **Connectors**: calling the Notion or Confluence APIs needs OAuth credentials, a secret store and a server or
  scheduled job outside this blueprint. That is Phase 2 and is not $0-by-construction.
- **External link rot**: checking hundreds of external URLs weekly is slow and flaky; expected value comes from
  internal links first.
- **Review-date expiry and ownership**: CI can flag them but cannot make a human review a page.

---

## 5. Rollout plan

| Step | Action | Exit criterion |
|---:|---|---|
| 1 | Add front matter (`path`, `title`, `team`, `owner`, `last_reviewed`) during the next docs touch | 100% of `docs/**` has `title` and `owner` |
| 2 | Commit `.docprune/policy-keys.json`, `deprecated-terms.yml`, `.vale.ini` | `vale docs/` runs locally with 0 errors |
| 3 | Add the workflow with `links` + `policy` jobs first | PR that breaks an internal link fails CI |
| 4 | Add weekly scheduled run without `--offline` for public docs only | Weekly run stays inside the compute budget |
| 5 | Track three numbers monthly: broken internal links, docs >180 days stale, conflicting policy keys | Each trend line goes down or flat |

Start with `fail: false` for the link job for two weeks (lychee-action supports `fail: false` and exposes
`steps.lychee.outputs.exit_code`), fix the existing backlog, then flip to `fail: true` so new rot is blocked.

---

## 6. Privacy, security and honesty notes

- No personal data is needed by the CI checks. Owners are team/role aliases, never personal accounts, in the sample.
- `permissions:` in the workflow is `contents: read` plus `pull-requests: write` only if the job comments on the PR.
- The prototype and the CI design both keep the "SIMULATED / CLIENT-SIDE ONLY" / "no crawling" boundary visible:
  the browser app never fetches; the CI job only checks what is in the repository unless a maintainer explicitly
  removes `--offline`.
- Action versions: pin to commit SHAs. The versions named in this document come from the README snapshots fetched on
  2026-12-30 and may have moved since.
- Unverified items (not tested here): actual lychee runtime on a large repository, Vale style package syntax for
  regex-escaped substitutions, GitHub Actions billing on a real private repo, and macOS/Windows runner costs. Treat
  those as open questions for the first real deployment.

---

## 7. Sources used in this document

All fetched on 2026-12-30 with HTTP 200 (see `docs/sources-verified-2026-12-30.md` and
`docs/sources-verified-2026-12-30.json` for bytes and SHA-256):

- Free tiers and limits: `gha_limits`, `gha_billing`, `gha_hosted_runners`.
- Link checking and linting tooling: `lychee_repo`, `lychee_action`, `markdown_link_check`, `markdownlint`,
  `vale_repo`, `vale_styles`, `docusaurus_config`, `docusaurus_links`, `docusaurus_versioning`.
- Docs practices: `writethedocs_docs_as_code`, `diataxis`, `google_style_guide`, `ms_style_guide`.
- Knowledge management / owners / review: `atlassian_archive_pages`, `notion_wikis_verified`, `notion_docs_first_wiki`,
  `github_about_wikis`, `github_code_owners`, `google_sre_postmortem`, `google_sre_incident`.
- Policy drift and standards: `nist_800_63b_4`, `commonmark_spec`, `rfc2606`, `iana_example_domains`,
  `icann_internal_resolution`, `pew_content_disappears` (problem evidence).
