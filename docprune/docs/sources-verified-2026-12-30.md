# DocPrune - Primary sources verified on 2026-12-30

All 29 sources below were fetched over HTTPS on **2026-12-30** from the research environment. Every URL returned **HTTP 200**; the response byte length and SHA-256 of the fetched body are recorded in `qa/sources_verified.json` (identical copy: `docs/sources-verified-2026-12-30.json`). Key facts are quoted or summarised from the fetched copy only; nothing is cited from memory.

- Verification date: `2026-12-30`
- Sources fetched: **29** / HTTP 200: **29** / blocked or failed: **0**
- How used: problem evidence (link rot / wiki decay), standards for reserved names and Markdown links, vendor documentation for knowledge-management and link-checking workflows, free-tier facts for the CI blueprint.

## Summary table

| # | ID | Source | Category | HTTP | Bytes | SHA-256 (first 16) | URL |
|---:|---|---|---|---:|---:|---|---|
| 1 | `pew_content_disappears` | Pew Research Center - When Online Content Disappears | evidence | 200 | 461798 | `f700f9119a495cd2` | https://www.pewresearch.org/data-labs/2024/05/17/when-online-content-disappears/ |
| 2 | `icann_internal_resolution` | ICANN - Approved Resolutions / Special Meeting of the ICANN Board / 29 July 2024 (.INTERNAL reserved) | standard | 200 | 277068 | `779e89b5d9f69001` | https://www.icann.org/en/board-activities-and-meetings/materials/approved-resolutions-special-meeting-of-the-icann-board-29-07-2024-en |
| 3 | `iana_example_domains` | IANA - Example Domains | standard | 200 | 5091 | `f246a3bf2c5ec26b` | https://www.iana.org/help/example-domains |
| 4 | `rfc2606` | IETF / RFC Editor - RFC 2606 - Reserved Top Level DNS Names | standard | 200 | 145938 | `f83a373c68553dcf` | https://www.rfc-editor.org/rfc/rfc2606 |
| 5 | `atlassian_archive_pages` | Atlassian Support - Archive content items (Confluence Cloud) | vendor | 200 | 599346 | `426e35646efbf2cf` | https://support.atlassian.com/confluence-cloud/docs/archive-pages/ |
| 6 | `notion_wikis_verified` | Notion Help Center - Wikis & verified pages | vendor | 200 | 538610 | `18a0ebcac4aebad9` | https://www.notion.com/help/wikis-and-verified-pages |
| 7 | `notion_docs_first_wiki` | Notion Help Center - Build a docs-first culture with a beautiful team wiki, powered by a database | vendor | 200 | 403806 | `b6ec0eef3d6fbc3a` | https://www.notion.com/help/guides/build-a-docs-first-culture-with-a-beautiful-team-wiki-powered-by-a-database |
| 8 | `github_about_wikis` | GitHub Docs - About wikis | vendor | 200 | 114170 | `767a86c184e13253` | https://docs.github.com/en/communities/documenting-your-project-with-wikis/about-wikis |
| 9 | `github_code_owners` | GitHub Docs - About code owners | vendor | 200 | 247223 | `a2ec8ba872d25994` | https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners |
| 10 | `commonmark_spec` | CommonMark - CommonMark Spec 0.31.2 | standard | 200 | 514698 | `c85f56cc2101f761` | https://spec.commonmark.org/0.31.2/ |
| 11 | `nist_800_63b_4` | NIST - NIST SP 800-63B-4 - Digital Identity Guidelines: Authentication and Lifecycle Management | standard | 200 | 353933 | `84425cb9599a33dd` | https://pages.nist.gov/800-63-4/sp800-63b.html |
| 12 | `google_sre_postmortem` | Google SRE Book - Postmortem Culture: Learning from Failure | vendor | 200 | 55113 | `ef876f0a0f09a88f` | https://sre.google/sre-book/postmortem-culture/ |
| 13 | `google_sre_incident` | Google SRE Workbook - Incident Response | vendor | 200 | 90037 | `11894e848cfccc52` | https://sre.google/workbook/incident-response/ |
| 14 | `docusaurus_versioning` | Docusaurus - Docs Versioning | vendor | 200 | 93555 | `2f92f2c45d586639` | https://docusaurus.io/docs/versioning |
| 15 | `docusaurus_links` | Docusaurus - Markdown links | vendor | 200 | 42201 | `8602d345ad7eb3f5` | https://docusaurus.io/docs/markdown-features/links |
| 16 | `docusaurus_config` | Docusaurus - Docusaurus configuration (onBrokenLinks / onBrokenMarkdownLinks) | vendor | 200 | 239713 | `2daf34249fc3c6ac` | https://docusaurus.io/docs/api/docusaurus-config |
| 17 | `lychee_repo` | GitHub - lycheeverse/lychee - Fast, async, stream-based link checker | tooling | 200 | 674085 | `79f0fcf6cc4987cf` | https://github.com/lycheeverse/lychee |
| 18 | `lychee_action` | GitHub - lycheeverse/lychee-action - GitHub Action to check links | tooling | 200 | 297519 | `c569cf71270e246f` | https://github.com/lycheeverse/lychee-action |
| 19 | `markdown_link_check` | GitHub - tcort/markdown-link-check | tooling | 200 | 354429 | `27e28620d220afa5` | https://github.com/tcort/markdown-link-check |
| 20 | `markdownlint` | GitHub - DavidAnson/markdownlint | tooling | 200 | 548961 | `c699d8522a71fa2d` | https://github.com/DavidAnson/markdownlint |
| 21 | `vale_repo` | GitHub - vale-cli/vale - A markup-aware linter for prose | tooling | 200 | 316345 | `1ac3eb1c9f505fe8` | https://github.com/vale-cli/vale |
| 22 | `vale_styles` | Vale - Styles - Vale docs | tooling | 200 | 1088633 | `977fb6b787853224` | https://docs.vale.sh/topics/styles |
| 23 | `writethedocs_docs_as_code` | Write the Docs - Docs as Code | guide | 200 | 25839 | `b81c587cb5b13b07` | https://www.writethedocs.org/guide/docs-as-code/ |
| 24 | `diataxis` | Diátaxis - Diataxis - A systematic framework for technical documentation authoring | guide | 200 | 25475 | `4c6ae480f7ba566b` | https://diataxis.fr/ |
| 25 | `google_style_guide` | Google - Google developer documentation style guide | guide | 200 | 80940 | `0b8bc725538a20e3` | https://developers.google.com/style |
| 26 | `ms_style_guide` | Microsoft Learn - Microsoft Writing Style Guide | guide | 200 | 47559 | `dc5e9b94c80841ce` | https://learn.microsoft.com/en-us/style-guide/welcome/ |
| 27 | `gha_limits` | GitHub Docs - Actions limits | ci | 200 | 393589 | `21d4dac65f6ac6f6` | https://docs.github.com/en/actions/reference/limits |
| 28 | `gha_billing` | GitHub Docs - About billing for GitHub Actions | ci | 200 | 240525 | `269a435cd75f73db` | https://docs.github.com/en/billing/concepts/product-billing/github-actions |
| 29 | `gha_hosted_runners` | GitHub Docs - About GitHub-hosted runners | ci | 200 | 323466 | `8c95116dac822097` | https://docs.github.com/en/actions/concepts/runners/github-hosted-runners |

## Key facts captured from each source

### 1. Pew Research Center - When Online Content Disappears

- URL: https://www.pewresearch.org/data-labs/2024/05/17/when-online-content-disappears/
- Fetched: 2026-12-30 - HTTP 200 - 461798 bytes - content-type `text/html`
- Page title (from HTML): Link Rot and Digital Decay on Government, News and Other Webpages | Pew Research Center
- SHA-256: `f700f9119a495cd297d22f9418fdbe9a9275f02f1c7753600f16721eb4f17a96`
- Key fact: 38% of webpages that existed in 2013 were no longer accessible a decade later; 23% of news webpages and 21% of government webpages contain at least one broken link; 54% of Wikipedia pages contain at least one dead reference link. Evidence that link rot / content decay is measurable and common.

### 2. ICANN - Approved Resolutions | Special Meeting of the ICANN Board | 29 July 2024 (.INTERNAL reserved)

- URL: https://www.icann.org/en/board-activities-and-meetings/materials/approved-resolutions-special-meeting-of-the-icann-board-29-07-2024-en
- Fetched: 2026-12-30 - HTTP 200 - 277068 bytes - content-type `text/html`
- Page title (from HTML): Approved Resolutions | Special Meeting of the ICANN Board | 29 July 2024
- SHA-256: `779e89b5d9f69001ede3572bf2b84ec500d04811595f451476862396b9914075`
- Key fact: Board resolution 2024.07.29.06: "the Board reserves .INTERNAL from delegation in the DNS root zone permanently to provide for its use in private-use applications." Basis for the fictional sample namespace example.internal.

### 3. IANA - Example Domains

- URL: https://www.iana.org/help/example-domains
- Fetched: 2026-12-30 - HTTP 200 - 5091 bytes - content-type `text/html`
- Page title (from HTML): Example Domains
- SHA-256: `f246a3bf2c5ec26b342f4c1b8a220d42321cef8b981210a660bb33dd32626d4f`
- Key fact: IANA maintains example.com / example.org / example.net for documentation and points to RFC 2606 and RFC 6761. Basis for using .example hostnames in sample docs.

### 4. IETF / RFC Editor - RFC 2606 - Reserved Top Level DNS Names

- URL: https://www.rfc-editor.org/rfc/rfc2606
- Fetched: 2026-12-30 - HTTP 200 - 145938 bytes - content-type `text/html`
- Page title (from HTML): RFC 2606: Reserved Top Level DNS Names | RFC Editor
- SHA-256: `f83a373c68553dcfc7587e67aef4d544b6affaef1d29bc30767f6d78ebd62aec`
- Final URL after redirects: https://www.rfc-editor.org/info/rfc2606/
- Key fact: Reserves top-level names (.test, .example, .invalid, .localhost) and example second-level names "for use in private testing, as examples in documentation, and the like".

### 5. Atlassian Support - Archive content items (Confluence Cloud)

- URL: https://support.atlassian.com/confluence-cloud/docs/archive-pages/
- Fetched: 2026-12-30 - HTTP 200 - 599346 bytes - content-type `text/html`
- Page title (from HTML): Archive content items | Confluence Cloud | Atlassian Support
- SHA-256: `426e35646efbf2cff84ca399106680ffbe483435989f1891894b03e15191b5e2`
- Key fact: Confluence Cloud: archiving an outdated page removes it from the content tree and quick search; "Links to archived items will still work" with an "Archived" lozenge. Shows that hosted wikis need an archive/retire workflow.

### 6. Notion Help Center - Wikis & verified pages

- URL: https://www.notion.com/help/wikis-and-verified-pages
- Fetched: 2026-12-30 - HTTP 200 - 538610 bytes - content-type `text/html`
- Page title (from HTML): Wikis &amp; verified pages in Notion | Notion Help
- SHA-256: `18a0ebcac4aebad96c98bf8a747aa95431d290832f028b9701edd83907195517`
- Key fact: Notion wikis support page owners and verified pages; "When a page's verification expires, its owner will be notified". Shows owner + review expiry as first-class knowledge-management concepts.

### 7. Notion Help Center - Build a docs-first culture with a beautiful team wiki, powered by a database

- URL: https://www.notion.com/help/guides/build-a-docs-first-culture-with-a-beautiful-team-wiki-powered-by-a-database
- Fetched: 2026-12-30 - HTTP 200 - 403806 bytes - content-type `text/html`
- Page title (from HTML): Build a docs-first culture with a beautiful team wiki, powered by a database
- SHA-256: `b6ec0eef3d6fbc3a65e962deb3dc5f074ed851e0a8f647ef89d346192b71aea8`
- Key fact: "Stale documentation leads to unnecessary thrash at work." Team wiki with verified pages, owners, tags and verification properties.

### 8. GitHub Docs - About wikis

- URL: https://docs.github.com/en/communities/documenting-your-project-with-wikis/about-wikis
- Fetched: 2026-12-30 - HTTP 200 - 114170 bytes - content-type `text/html`
- Page title (from HTML): About wikis - GitHub Docs
- SHA-256: `767a86c184e132532a2bed0ec03d0fa6710cff84d34c71b3e36d7dee93ee1f39`
- Key fact: GitHub repository wikis host project documentation in Markdown that others can contribute to. Representative of Git-backed internal wikis.

### 9. GitHub Docs - About code owners

- URL: https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners
- Fetched: 2026-12-30 - HTTP 200 - 247223 bytes - content-type `text/html`
- Page title (from HTML): About code owners - GitHub Docs
- SHA-256: `a2ec8ba872d259940d513e57f615eb54ad9e4bcc72cdf2ac7edee16060a4fe28`
- Key fact: A CODEOWNERS file defines individuals or teams responsible for paths in a repository; owners are automatically requested for review; invalid lines are skipped. Analog for "who owns this doc".

### 10. CommonMark - CommonMark Spec 0.31.2

- URL: https://spec.commonmark.org/0.31.2/
- Fetched: 2026-12-30 - HTTP 200 - 514698 bytes - content-type `text/html`
- Page title (from HTML): CommonMark Spec
- SHA-256: `c85f56cc2101f761cc94215c677cd2c7c1ecca9c47be016479fdfe718af60f0d`
- Key fact: CommonMark 0.31.2 defines inline links (link text, destination, optional title) and reference links. Basis for the Markdown link parser's inline + reference-definition scanning.

### 11. NIST - NIST SP 800-63B-4 - Digital Identity Guidelines: Authentication and Lifecycle Management

- URL: https://pages.nist.gov/800-63-4/sp800-63b.html
- Fetched: 2026-12-30 - HTTP 200 - 353933 bytes - content-type `text/html`
- Page title (from HTML): NIST Special Publication 800-63B
- SHA-256: `84425cb9599a33dd079fcad034e11757dcdab0bc103361baf7a67fbaf9bb2c9b`
- Key fact: "Verifiers and CSPs SHALL NOT require subscribers to change passwords periodically. However, verifiers SHALL force a change if there is evidence that the authenticator has been compromised." Primary source for the deprecated-term replacement "rotate only on compromise".

### 12. Google SRE Book - Postmortem Culture: Learning from Failure

- URL: https://sre.google/sre-book/postmortem-culture/
- Fetched: 2026-12-30 - HTTP 200 - 55113 bytes - content-type `text/html`
- Page title (from HTML): Google SRE - Blameless Postmortem for System Resilience
- SHA-256: `ef876f0a0f09a88f3acc3294ec24eb922751b0059cba8be271aa6fe8474656c5`
- Key fact: Blameless postmortem culture: learning from failure is a core SRE practice; postmortems are written and shared as part of the record.

### 13. Google SRE Workbook - Incident Response

- URL: https://sre.google/workbook/incident-response/
- Fetched: 2026-12-30 - HTTP 200 - 90037 bytes - content-type `text/html`
- Page title (from HTML): Google SRE - Root Cause Analysis for Probing Incident
- SHA-256: `11894e848cfccc52f073e998815027e7ea56915ca3e16d53df20eb7d28ab7184`
- Key fact: Incident response chapter: "Regularly review and iterate on your incident management plans and playbooks." Supports the stale-runbook detector's rationale.

### 14. Docusaurus - Docs Versioning

- URL: https://docusaurus.io/docs/versioning
- Fetched: 2026-12-30 - HTTP 200 - 93555 bytes - content-type `text/html`
- Page title (from HTML): Versioning | Docusaurus
- SHA-256: `2f92f2c45d586639eda995945398e175327c291cbfe7fb363205e93338a9f082`
- Key fact: Docusaurus supports versioned docs and keeps archived versions; version drift is a normal part of docs sites.

### 15. Docusaurus - Markdown links

- URL: https://docusaurus.io/docs/markdown-features/links
- Fetched: 2026-12-30 - HTTP 200 - 42201 bytes - content-type `text/html`
- Page title (from HTML): Markdown links | Docusaurus
- SHA-256: `8602d345ad7eb3f538623956af263d441c9d83f1f0eef656346f38b8727bd810`
- Key fact: Relative links between Markdown files are converted by the Markdown loader to the target file's URL path (the .md suffix is removed). Basis for the link normalisation rule that strips .md.

### 16. Docusaurus - Docusaurus configuration (onBrokenLinks / onBrokenMarkdownLinks)

- URL: https://docusaurus.io/docs/api/docusaurus-config
- Fetched: 2026-12-30 - HTTP 200 - 239713 bytes - content-type `text/html`
- Page title (from HTML): docusaurus.config.js | Docusaurus
- SHA-256: `2daf34249fc3c6ac0ed5c6c046793e16aedb52d19a8ef8912a14eb0503cbc22c`
- Key fact: onBrokenLinks: 'ignore' | 'log' | 'warn' | 'throw' - "By default, it throws an error, to ensure you never ship any broken link". onBrokenMarkdownLinks is deprecated in v3.9 (replaced by markdown.hooks.onBrokenMarkdownLinks).

### 17. GitHub - lycheeverse/lychee - Fast, async, stream-based link checker

- URL: https://github.com/lycheeverse/lychee
- Fetched: 2026-12-30 - HTTP 200 - 674085 bytes - content-type `text/html`
- Page title (from HTML): GitHub - lycheeverse/lychee: ⚡ Fast, async, stream-based link checker written in Rust. Finds broken URLs and mail addresses inside Markdown, HTML, reStructuredText, websites and more! · GitHub
- SHA-256: `79f0fcf6cc4987cf952bfef64dc233a20d5ade35b3b51d811ea85d5cf66d7d75`
- Key fact: lychee: fast async link checker for Markdown, HTML and other formats; features include --offline ("Only check local files and block network requests") and --cache (disk cache at .lycheecache).

### 18. GitHub - lycheeverse/lychee-action - GitHub Action to check links

- URL: https://github.com/lycheeverse/lychee-action
- Fetched: 2026-12-30 - HTTP 200 - 297519 bytes - content-type `text/html`
- Page title (from HTML): GitHub - lycheeverse/lychee-action: Github action to check for broken links in Markdown, HTML, and text files using lychee, a fast link checker written in Rust. · GitHub
- SHA-256: `c569cf71270e246f95bfbc4690b6f630aa23ad1bd0cae84bbad65a8b54084ecd`
- Key fact: lycheeverse/lychee-action@v2 GitHub Action; the README example sets fail: false and reacts to steps.lychee.outputs.exit_code. Basis for the CI blueprint workflow.

### 19. GitHub - tcort/markdown-link-check

- URL: https://github.com/tcort/markdown-link-check
- Fetched: 2026-12-30 - HTTP 200 - 354429 bytes - content-type `text/html`
- Page title (from HTML): GitHub - tcort/markdown-link-check: checks all of the hyperlinks in a markdown text to determine if they are alive or dead · GitHub
- SHA-256: `27e28620d220afa5f186e6cc1f6ee7c1d4e5694f50fb8a29d41feba74d39c24a`
- Key fact: tcort/markdown-link-check checks hyperlinks in Markdown text and reports dead links (e.g. "ERROR: 1 dead links found!"), with JUnit reporter. Alternative link checker for npm-only stacks.

### 20. GitHub - DavidAnson/markdownlint

- URL: https://github.com/DavidAnson/markdownlint
- Fetched: 2026-12-30 - HTTP 200 - 548961 bytes - content-type `text/html`
- Page title (from HTML): GitHub - DavidAnson/markdownlint: A Node.js style checker and lint tool for Markdown/CommonMark files. · GitHub
- SHA-256: `c699d8522a71fa2d21ef220b7a9be55eec4b114f7f4e812c624889fc1b505e8d`
- Key fact: DavidAnson/markdownlint: "a static analysis tool for Node.js with a library of rules to enforce standards and consistency for Markdown files" (CommonMark).

### 21. GitHub - vale-cli/vale - A markup-aware linter for prose

- URL: https://github.com/vale-cli/vale
- Fetched: 2026-12-30 - HTTP 200 - 316345 bytes - content-type `text/html`
- Page title (from HTML): GitHub - vale-cli/vale: :pencil: A markup-aware linter for prose built with speed and extensibility in mind. · GitHub
- SHA-256: `1ac3eb1c9f505fe81d1e13be28c334f42d737525be6f62997669e5c5928dd59a`
- Key fact: vale-cli/vale: "A markup-aware linter for prose built with speed and extensibility in mind"; runs style rules over Markdown and prose (example output flags wordiness and passive voice).

### 22. Vale - Styles - Vale docs

- URL: https://docs.vale.sh/topics/styles
- Fetched: 2026-12-30 - HTTP 200 - 1088633 bytes - content-type `text/html`
- Page title (from HTML): Styles | Vale
- SHA-256: `977fb6b787853224c09575f8d714ea23c76896906810f76b32d8c387781ea2fa`
- Key fact: Vale configuration (.vale.ini) keys include StylesPath, Packages, Vocabularies, MinAlertLevel, BasedOnStyles and IgnoredScopes. Deprecated terms can be encoded as a substitution style rule.

### 23. Write the Docs - Docs as Code

- URL: https://www.writethedocs.org/guide/docs-as-code/
- Fetched: 2026-12-30 - HTTP 200 - 25839 bytes - content-type `text/html`
- Page title (from HTML): Docs as code &#8212; Write the Docs
- SHA-256: `b81c587cb5b13b07c185d1fb1a2c352b92a5531b9a106cfb55cb67836a4c6734`
- Key fact: Docs as Code: write documentation with the same tools as code - issue trackers, version control (Git), plain text markup (Markdown, reStructuredText, AsciiDoc), code reviews, automated tests.

### 24. Diátaxis - Diataxis - A systematic framework for technical documentation authoring

- URL: https://diataxis.fr/
- Fetched: 2026-12-30 - HTTP 200 - 25475 bytes - content-type `text/html`
- Page title (from HTML): Diátaxis
- SHA-256: `4c6ae480f7ba566b47b8102a1587aad0b64e61d549f3407f1d376139791af8b5`
- Key fact: Diataxis identifies four documentation forms - tutorials, how-to guides, technical reference and explanation - as a structure for documentation sets.

### 25. Google - Google developer documentation style guide

- URL: https://developers.google.com/style
- Fetched: 2026-12-30 - HTTP 200 - 80940 bytes - content-type `text/html`
- Page title (from HTML): About this guide &nbsp;|&nbsp; Google developer documentation style guide &nbsp;|&nbsp; Google for Developers
- SHA-256: `0b8bc725538a20e36bbe0e034ef77578c65436d3874fdb3ac533adaf7626ef39`
- Key fact: Google developer documentation style guide: a public, first-party style reference for technical documentation.

### 26. Microsoft Learn - Microsoft Writing Style Guide

- URL: https://learn.microsoft.com/en-us/style-guide/welcome/
- Fetched: 2026-12-30 - HTTP 200 - 47559 bytes - content-type `text/html`
- Page title (from HTML): Welcome - Microsoft Writing Style Guide | Microsoft Learn
- SHA-256: `dc5e9b94c80841cea470fc158ccb72f9ba2c7221330c6b2481370adf770e2a57`
- Key fact: Microsoft Writing Style Guide: Microsoft's public style reference for technical content.

### 27. GitHub Docs - Actions limits

- URL: https://docs.github.com/en/actions/reference/limits
- Fetched: 2026-12-30 - HTTP 200 - 393589 bytes - content-type `text/html`
- Page title (from HTML): Actions limits - GitHub Docs
- SHA-256: `21d4dac65f6ac6f6a04bbd1816bd01d58c4d24e82c5e00c221d9071617bc289c`
- Key fact: GitHub Actions limits: job execution time 6 hours; workflow run 35 days; Free plan 20 total concurrent jobs (5 macOS); GitHub Free includes 500 MB artifact storage, $12 USD included compute usage per month and 10 GB cache per repository.

### 28. GitHub Docs - About billing for GitHub Actions

- URL: https://docs.github.com/en/billing/concepts/product-billing/github-actions
- Fetched: 2026-12-30 - HTTP 200 - 240525 bytes - content-type `text/html`
- Page title (from HTML): GitHub Actions billing - GitHub Docs
- SHA-256: `269a435cd75f73dbff9f6305eed500e5e1e1592934b254eab1e5df6e502a7111`
- Key fact: GitHub Free included compute usage is $12 USD per month (expressed as a monetary amount); baseline Linux runner $0.006 USD per minute; "Standard GitHub-hosted runners in public repositories" remain free. Private usage beyond the included amount is billed.

### 29. GitHub Docs - About GitHub-hosted runners

- URL: https://docs.github.com/en/actions/concepts/runners/github-hosted-runners
- Fetched: 2026-12-30 - HTTP 200 - 323466 bytes - content-type `text/html`
- Page title (from HTML): GitHub-hosted runners - GitHub Docs
- SHA-256: `8c95116dac8220974d7d7e48b71abc2751fb296869853adb21865299bd76a636`
- Key fact: GitHub-hosted runners: standard runners (including 2-core and 4-core Linux runners) provided by GitHub; larger and self-hosted runners exist but are billed differently.

## Notes on honesty

- No source is cited from memory: the numbers and quotes above were read from the fetched response bodies saved under the work folder (`sources_raw/`).
- W3C "Cool URIs don't change" was attempted and returned HTTP 403 from this research environment, so it is not counted among the 29 verified sources.
- Fetch results depend on the date: pages change after 2026-12-30. Re-run `scripts/fetch_sources.py` to refresh status, bytes and SHA-256.
- Trade and vendor pages are official documentation, not independent evidence; they are used for product behaviour and free-tier terms only.

