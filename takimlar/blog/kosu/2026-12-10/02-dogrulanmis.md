# Verified — 2026-12-10

Candidates in: 15 (items 2 and 3 merged into one Nvidia item → 14 items). Result: ✅ 10 · 🟡 4 · ⛔ 0 (whole items).
Sub-claims dropped inside items are listed under "Dropped".

### Publisher limit (TechCrunch, max 2 items/day — counting every item that links it)
- TechCrunch is **needed** in: Nvidia (risk-factor count 3→11, Hugging Face $12.93B) and Valkai ($1.5B valuation).
- **Not needed** in: Hawley (use Engadget), Exa (use Exa blog + Menlo; drop the "3x in 7 months" claim), Nvidia salary part (use the 8-K).
- Muse (item 14) rests on TechCrunch alone → **leave it out of the brief** (it would be a 3rd TechCrunch item).

## Deep Dive candidate
**Cloudflare withdraws 1.1.1.1 from Belgium** — Fresh (Dec 10), clear impact on ordinary users (hard-coded devices, geolocation errors) and part of a visible European pattern: Cisco's OpenDNS left Belgium in 2025, Quad9 left France on Nov 24, 2026. Four sources: two primary from Cloudflare, one primary from Quad9, one reputable secondary (TorrentFreak) on the August 2026 Brussels ruling.

Deep Dive sources:
1. [Cloudflare blog — forced withdrawal of 1.1.1.1 from Belgium](https://blog.cloudflare.com/1111-withdrawal-from-belgium/) (primary, Dec 10, 2026)
2. [TorrentFreak — Court upholds Belgian pirate DNS blocking order, OpenDNS exit looms](https://torrentfreak.com/court-upholds-belgian-pirate-dns-blocking-order-opendns-exit-looms/) (secondary, Sep 17, 2026)
3. [Cloudflare blog — Quad9's withdrawal from France](https://blog.cloudflare.com/quad9-withdrawal-from-france/) (primary for Cloudflare's position, Nov 17, 2026)
4. [Quad9 — Service deactivation in France](https://quad9.net/news/blog/quad9-service-deactivation-in-france/) (primary, Nov 24, 2026)

Backup: item 5 (OpenAI energy/water) — single company source; strong numbers but no independent second source checked.

## Verified items (by importance)

### 1. Cloudflare will stop serving 1.1.1.1 to Belgium from January 2, 2027 ✅
- Claim: From Jan 2, 2027, queries to 1.1.1.1 from IP addresses geolocated to Belgium will get a DNS error instead of an answer. Cause: an order by the French-speaking Commercial Court of Brussels, obtained by DAZN and The 12th Player, directing Cloudflare, Google and Cisco to block allegedly infringing sites through their public resolvers. Cloudflare has appealed and expects at least a temporary withdrawal while the appeal is pending.
- Checked against: [Cloudflare blog](https://blog.cloudflare.com/1111-withdrawal-from-belgium/) (dated Dec 10, 2026 in page metadata)
- Numbers: €100,000 per day of non-compliance — Cloudflare; fines start accruing January 2027 — Cloudflare; ex parte order March 2025, Cloudflare notified April 2025 — Cloudflare.
- Context (TorrentFreak, Sep 17, 2026): on Aug 20, 2026 the President of the French-speaking Business Court of Brussels rejected the core of the challenge by Google, Cloudflare and Cisco; resolvers got three months to implement. Per TorrentFreak, the €100,000/day penalty applies **only on days DAZN matches are broadcast live**, with a **cap of €20 million per company**; DAZN can add up to 100 domains per week; blocking starts 90 minutes before a match. The order covers Belgian football incl. the Jupiler Pro League.
- Context (Quad9, Nov 24, 2026): Quad9 stopped serving French users at 09:00 Paris time on Nov 24, 2026 after courts upheld demands from sports rightsholder beIN; it uses geoIP, which it calls "inexact".
- Context (Cloudflare, Nov 17, 2026): Cloudflare argues DNS blocking is ineffective (users switch resolvers) and over-broad (blocks whole domains), and says rightsholders should go after hosting providers.
- Notes:
  - Zero Trust and WARP are separate and **not affected** (Cloudflare).
  - Some routers, thermostats and sensors ship with 1.1.1.1 hard-coded; without a manufacturer update some "may stop working" until replaced (Cloudflare's wording — keep "may").
  - The cutoff is by IP geolocation, so users with Belgian-geolocated IPs outside Belgium are affected too (Cloudflare).
  - Cloudflare also cites: a German court rejected DNS blocking via global resolvers; a French court found Cloudflare complied by other means; a Portuguese court dismissed a similar request on procedural grounds. These are Cloudflare's account; no separate check.
  - Penalty discrepancy: Cloudflare says "€100,000 per day"; TorrentFreak adds the match-day-only condition and €20M cap. Write "up to €100,000 per day, according to Cloudflare" and, if used, attribute the match-day/cap detail to TorrentFreak.
  - Order date discrepancy: Cloudflare says ex parte order March 2025 (notified April); TorrentFreak says DAZN obtained the order in April 2025. Use Cloudflare's dates attributed to Cloudflare, or say "spring 2025".
  - Not "first" or "rare": Cisco's OpenDNS left Belgium in 2025 (later returned) and Quad9 left France in Nov 2026. Do not call this unprecedented.
  - ⚠️ Haber Avcısı noted an embedded instruction-like line in the Cloudflare page metadata; not followed. I saw no instructions in the content I read.

### 2. Nvidia's delayed 10-Q and 8-K: expanded risk warnings, Huang's $1 salary ✅
- Claim (10-Q, filed Dec 9, 2026, quarter ended Oct 25, 2026): Nvidia says its internal controls "should no longer be relied upon" and calls potential fines from a review of sales to Taiwan "reasonably possible and could be material". It has not restated past results but warns it may have to.
- Claim (8-K, filed Dec 9, event Dec 7, 2026, Item 5.02(e)): Huang's annual base salary cut to $1 (net of benefit-contribution deductions); no cash incentive plan participation through the end of fiscal 2028; no new equity awards in the fiscal 2028 annual compensation process (expected March 2027).
- Checked against: [Nvidia 10-Q (SEC)](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000101/nvda-20261025.htm) — both quoted phrases confirmed by exact-phrase EDGAR full-text search (accession 0001045810-26-000101; the document body was too long to read in full); [Nvidia 8-K (SEC)](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000100/nvda-20261207.htm) — read directly; [TechCrunch](https://techcrunch.com/2026/12/09/nvidia-just-issued-a-slew-of-new-warnings-about-problems-with-its-business/)
- Numbers:
  - 11 risk factors, up from 3 the prior quarter — TechCrunch (not checked in filing).
  - Hugging Face acquisition $12.93 billion (pending) — TechCrunch. "Hugging Face" appears in the 10-Q, but the "$12.93 billion" figure was **not** found by EDGAR search → write "according to TechCrunch".
  - Kress (EVP and CFO): $250,000 cash stipend for serving as Interim CEO in November 2026; Interim CEO RSUs with $20,000,000 target value; **plus** retention RSUs with $15,000,000 target value; both effective Dec 8, 2026, vesting quarterly over two years — 8-K.
  - Retention RSUs of $15,000,000 target value each also to Nicholas Parker (Chief Commercial Officer), Debora Shoquist (EVP, Operations), Timothy S. Teter (EVP, General Counsel and Secretary) — 8-K.
- Notes:
  - "Should no longer be relied upon" is **not new** in this filing: the same phrase is in Nvidia's NT 10-Q of Dec 4, 2026 (EDGAR search), and TechCrunch says Nvidia "repeated" it. Write "repeated / reiterated", not "admitted for the first time".
  - Security-clearance reporting review: per TechCrunch only (my EDGAR search for the phrase did not match; filing wording unknown). Attribute to TechCrunch.
  - CEO-controversy risk factor wording: per TechCrunch.
  - The 8-K gives no prior salary — do not state one. Use "8-K" for the salary/award figures (no TechCrunch needed for them).

### 3. Fortinet FortiManager/FortiAnalyzer authentication bypass exploited in the wild ✅
- Claim: Authentication bypass in the administrative interface (CVE-2026-147577, CVSSv3 9.6). Fortinet: "This vulnerability was found being exploited in the wild on FortiManager." Known Exploited: Yes.
- Checked against: [FortiGuard PSIRT FG-IR-26-290](https://www.fortiguard.com/psirt/FG-IR-26-290) (published Dec 9, 2026)
- Numbers: Affected FortiManager, FortiManager Cloud, FortiAnalyzer, FortiAnalyzer Cloud 8.0.1–8.0.2 and 7.6.8; fixed in 8.0.3+ and 7.6.9+; 7.4 and 7.2 not affected — Fortinet.
- Notes: Not seen among the newest entries of CISA's KEV catalog (version 2026.12.09) — do not say CISA has listed it. The "run code or commands via crafted HTTP(S) requests" detail is from the Haber Avcısı's reading; my read of the advisory returned the title "Authentication bypass in administrative interface" — keep the description at "authentication bypass" unless Yazar needs more.

### 4. Cisco Secure Email Gateway: actively exploited code injection, root access ✅
- Claim: CVE-2026-131530; a crafted email can let an unauthenticated remote attacker run commands as root on Secure Email Gateway (physical and virtual, any configuration) with an Anti-Spam engine earlier than 3.13.3-118. Cisco: "In December 2026, the Cisco PSIRT became aware of active exploitation of this vulnerability."
- Checked against: [Cisco Security Advisory](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-esa-code-inj-8zUTerfW) (first published Dec 9, 2026, 16:00 GMT); [CISA KEV catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) — added Dec 9, 2026, federal due date Dec 12, 2026.
- Numbers: CVSS base 6.5; Security Impact Rating **Critical** (Cisco raised it because a chain of weaknesses leads to root); fixed engine 3.13.3-118 and later — Cisco.
- Notes: Never write "CVSS critical". No workaround. Engine update needs no software upgrade or restart. Secure Email Cloud Gateway customers need no action (Cisco deployed the fix and contacted customers where compromise indicators were found). Secure Email and Web Manager and Secure Web Appliance are not affected.

### 5. OpenAI publishes per-query electricity and water figures ✅
- Claim: Using July 2026 data from sites covering "just over a quarter" of its inference capacity, OpenAI reports per-query electricity, water and emissions figures.
- Checked against: [OpenAI](https://openai.com/index/how-much-water-and-electricity-does-ai-use/) (Dec 9, 2026)
- Numbers (all OpenAI):
  - Electricity: median 0.33 Wh, average 2.9 Wh per query.
  - Direct data-center water: average 0.97 mL per query.
  - Indirect water (power generation): average 11 mL, median 0.91 mL — US sites only.
  - Emissions: median 0.15 g CO₂e, average 1.5 g CO₂e — US sites only.
  - March→July 2026: average electricity per query −27%, average data-center water −49%.
- Notes: Medians must not be added together (OpenAI: they "shouldn't be added together"). Excludes training, API traffic, building data centers and chip manufacturing. One month of data. Company-reported, no independent audit.

### 6. ChatGPT adds warnings, conversation endings and 24-hour pauses for violence risk ✅
- Claim: New protections: in-chat warnings when someone appears fixated on violence; ending conversations that raise safety concerns about others (conversation becomes inaccessible, user pointed to crisis support/professional/trusted person); 24-hour access pauses for continued concerning use; notifications to linked parents/guardians of teens (rolling out gradually). Developed with Moonshot, an online safety and violence-prevention organization.
- Checked against: [OpenAI](https://openai.com/index/violence-interventions-in-chatgpt/) (Dec 9, 2026)
- Numbers (OpenAI, "initial findings"): accounts with the protections sent on average 43% fewer messages indicating potential risk of harm to others (measured comparison); ~60% of accounts that later qualified for expert review would have been warned, had a conversation ended or been paused before that review (retrospective estimate).
- Notes: Law-enforcement referral for imminent threats is an **existing** safeguard, not new. Permanent deactivation is reserved for the most serious violations. Keep "initial findings" wording.

### 7. Sen. Josh Hawley introduces a one-year AI data center moratorium bill 🟡
- Claim: Hawley introduced the "Moratorium on AI Data Centers Act" on Dec 9, 2026, pausing new US data center construction **and upgrades to existing ones** for one year, unless a facility meets conditions.
- Checked against: [Engadget](https://www.engadget.com/2341643/missouri-senator-proposes-a-one-year-moratorium-on-ai-data-center-construction/) (Dec 9, 2026); also consistent: TechCrunch, Washington Examiner, KCTV5 (search results). Primary (hawley.senate.gov press release and bill PDF) and congress.gov returned 403.
- Numbers: conditions per Engadget — ratepayer protections for the facility's utility use; landowner compensation at 150% of fair market rate; community input from residents; public disclosure of all financial incentives; ban on NDAs that keep locals from examining plans — Engadget.
- Notes: No bill number found. Older reports (Nov 2026) said Hawley had only *called for* a moratorium — Dec 9 coverage from several outlets now describes an introduced bill. "First moratorium bill from a Republican" is Engadget's/TechCrunch's characterization — attribute it. Use Engadget, not TechCrunch, as the link (publisher limit).

### 8. Exa raises $500M Series D at $7B, led by Menlo Ventures ✅
- Claim: Exa (web search APIs for AI agents) raised a $500M Series D led by Menlo Ventures at a $7B valuation.
- Checked against: [Exa blog](https://exa.ai/blog/announcing-series-d) ($500M, Series D, Menlo lead, $7B; dated "December 2026"); [Menlo Ventures](https://menlovc.com/perspective/search-is-different-in-the-ai-era-our-investment-in-exa/) (Dec 9, 2026; "Menlo is leading Exa's $500M Series D")
- Numbers: $500M — Exa, Menlo; $7B valuation — Exa; "surpassing $100M of ARR" — Menlo.
- Notes: "About 3x its valuation seven months ago" is TechCrunch-only → **drop** it so the item needs no TechCrunch link.

### 9. Meta releases a "Universal Brain Model" for five kinds of brain recordings ✅
- Claim: Meta's facebookresearch published a single foundation model for EEG, MEG, iEEG, fMRI and fNIRS, pretrained on 113k hours of recordings; v0.1 releases four checkpoints.
- Checked against: [GitHub: facebookresearch/universal-brain](https://github.com/facebookresearch/universal-brain); repo `created_at` 2026-12-09T09:17:43Z (GitHub API) — so the release is new.
- Numbers (README): encoder sizes 1.6M, 5.3M, 21M, 85M parameters (46M–130M including input projections); a 308M-encoder "large" model is "coming soon"; released checkpoints were trained on a subset of the pretraining studies. Code MIT, weights CC BY-NC 4.0 (non-commercial).
- Notes: "Ranks first on every device in NeuralBench (74 tasks, 60 models)" is self-reported in the README — attribute or omit. No Meta blog post found; say "published on GitHub" rather than "announced". Paper is a PDF inside the repo (not peer-reviewed as far as shown).

### 10. Danish nonprofit social network Theta reportedly passes its two-year user goal in days 🟡
- Claim (primary part): Theta is a non-profit, democratically owned social network for Danish civil society led by the cooperative Os & Data, owned by the association Foreningen Theta; beta available as of Dec 7, 2026; official launch Friday, Dec 11, 2026 in Copenhagen; goal of 50,000 users and 500 digital volunteers by end of 2028.
- Checked against: [Os & Data press page](https://www.osogdata.dk/presse/theta) (press release dated Dec 7, 2026); [DR](https://www.dr.dk/nyheder/indland/nyt-dansk-socialt-medie-ser-dagens-lys-det-er-et-demokratiprojekt) (Dec 7)
- Numbers: eight foundations gave DKK 25 million; total phase-1 budget DKK 33.2 million; phase 1 Dec 2026–Dec 2028 — Os & Data. Sign-ups ~86,000 by Dec 8 (Ritzau) and ~98,000 (AFP) — **secondary only**, via [maccus.fr](https://maccus.fr/en/theta-danish-social-network/).
- Notes: The headline claim ("passes goal") depends on sign-up figures that only secondary sources give → 🟡, use "reportedly". Sign-ups are accounts created, not active users. Code to be open source under GPL-3.0. Timing is borderline (beta Dec 7); can be framed around the Dec 11 launch.

### 11. Zed moves GPUI into its own Apache-2.0 repository ✅
- Claim: Zed moved GPUI, its Rust UI framework, into a standalone repo (github.com/zed-industries/gpui) under Apache 2.0, with a new crates.io release and docs site gpui.rs; Zed keeps core maintenance and merge rights and has begun talks with adopting companies about sharing stewardship.
- Checked against: [Zed blog](https://zed.dev/blog/gpui-own-repository) (Dec 9, 2026)
- Notes: Zed and Delta now consume GPUI as a dependency. "GPU-accelerated" is the Avcı's description — not confirmed in my read; omit or say "the UI framework behind Zed".

### 12. Valkai valued at $1.5B in an Index-led Series B 🟡
- Claim: Valkai (AI agent systems for life sciences) raised a Series B led by Index Ventures at a $1.5B valuation, with Sequoia and a16z as backers.
- Checked against: [Index Ventures](https://www.indexventures.com/perspectives/investing-in-valkai-agent-systems-for-life-sciences/) (Dec 9, 2026; confirms Series B and Index lead; no amount or valuation); [TechCrunch](https://techcrunch.com/2026/12/09/ai-drug-discovery-startup-valkai-hits-1-5b-valuation-after-checks-from-sequoia-index-a16z/) (valuation "confirmed" by TechCrunch; Sequoia, a16z). Business Wire returned 403.
- Numbers: $1.5B valuation — TechCrunch; round size undisclosed — TechCrunch; more than $250M raised in total — company, per TechCrunch.
- Notes: Main claim (valuation) is secondary → 🟡. **Do not write "raised $250M" in this round**: the Business Wire headline says "Raises $250M" but TechCrunch says the round size was not disclosed and $250M+ is the total; I could not open Business Wire to resolve it. Safe: "has raised more than $250 million in total, according to the company". Index describes a platform linking 100+ data sources with agents across clinical, regulatory, safety and other teams; TechCrunch names AbbVie and Bausch + Lomb as claimed customers.

### 13. GitHub: Copilot app gets Word/Excel/PowerPoint editing (preview); secret scanning for Actions logs is GA ✅
- Claim: (a) Dec 9, 2026: GitHub Copilot app users can create or open Word, Excel and PowerPoint files (from OneDrive/SharePoint) in a canvas beside the chat and edit them with Copilot — **public preview**; requires signing in with a Microsoft account; on by default for Copilot for Individuals, off by default for Business/Enterprise. (b) Dec 8, 2026: secret scanning of GitHub Actions workflow logs is **generally available**.
- Checked against: [GitHub changelog: Office files](https://blog.github.com/changelog/2026-12-09-create-and-edit-word-excel-and-powerpoint-files-in-the-github-copilot-app/); [GitHub changelog: Actions log secret scanning](https://blog.github.com/changelog/2026-12-08-secret-scanning-alerts-for-github-actions-workflow-logs/) (the github.com/changelog links in 01 return 404; use blog.github.com)
- Notes: Log scanning requires GitHub Enterprise Cloud with Secret Protection or Advanced Security, is off by default, only scans runs completed after enabling, excludes generic/custom/AI-detected secrets; alerts don't revoke credentials. The "factor in recent CI breaches" framing in 01 is not from GitHub — do not use. Dependabot alert pauses: not checked → omit.

### 14. Meta's Muse agent comes to Messenger and Facebook chats 🟡 (not recommended for the brief)
- Claim: Muse is now available in Messenger and Facebook chats, per an X post by Meta's Alexandr Wang quoted by TechCrunch.
- Checked against: [TechCrunch](https://techcrunch.com/2026/12/09/as-google-launches-its-ai-agent-minis-metas-muse-comes-to-messenger/) only. Meta Newsroom search found no Messenger announcement (its newest Muse post, on the EU launch, lists only the Muse app and WhatsApp). X is unreadable.
- Numbers: "more than 10 million users" — TechCrunch, linking an Oct 21, 2026 report.
- Notes: TechCrunch says the announcement came on "Monday, December 9, 2026", but Dec 9, 2026 is a Wednesday — date detail unreliable. Would be a 3rd TechCrunch item → leave out.

## Dropped
No whole item dropped. Sub-claims that must **not** be used:
- Cloudflare: any "first / unprecedented" framing ⛔ — OpenDNS (Belgium, 2025) and Quad9 (France, Nov 2026) did the same.
- Nvidia: "for the first time" for the internal-controls warning ⛔ — already in the Dec 4 NT 10-Q.
- Fortinet: "added to CISA KEV" ⛔ — not seen in catalog 2026.12.09.
- Cisco: "CVSS critical" ⛔ — base 6.5; Critical is Cisco's impact rating.
- Exa: "3x valuation in seven months" ⛔ for today (TechCrunch only; dropped for publisher limit, not because it's false).
- Valkai: "raised $250M in the Series B" ⛔ — contradictory sources, unresolved.
- GitHub: Dependabot alert pauses ⛔ — not checked; "factor in recent CI breaches" ⛔ — not in source.
- Meta brain model: "first on every benchmark device" as a fact ⛔ — self-reported only.
