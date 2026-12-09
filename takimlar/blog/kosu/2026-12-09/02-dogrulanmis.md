# Verified — 2026-12-09

> 15 candidates checked: ✅ 11 · 🟡 4 · ⛔ 0. No suspicious instructions found on any page read.
> **Publisher limit for the Writer:** items 7, 9, 10 and 15 rest only on TechCrunch — the Brief may use **at most 2** of them.
> Items 4 and 8 have primary sources (Microsoft blog, Spotify Newsroom); cite those, not TechCrunch, so they don't count toward the limit.
> Item 9's context ($250M milestone target) is in Rivian's SEC filing, but the "achieved" and "next week" claims are TechCrunch's only.

## Deep Dive candidate
**HashiCorp's CI breach and the HCP Terraform suspension (item 2)** — A still-developing supply-chain incident with a detailed primary bulletin (three dated updates) plus two independent Dec 7 reports that describe how the attack worked, giving 3 sources: [HashiCorp HCSEC-2026-64](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-9-2026/78844) (primary), [Orca Security](https://orca.security/resources/blog/hashicorp-github-breach-reportedly-exposes-production-signing-keys-threatening-terraform-and-vault-supply-chain/), [The Register](https://www.theregister.com/a/5314969). Keep apart what HashiCorp confirms from what researchers (Aikido, via The Register; Orca's unnamed researchers) **claim** — HashiCorp has not confirmed the researchers' list of stolen credentials.

Source-backed facts for the article:
- **HashiCorp (bulletin):** suspicious CI activity identified **Dec 5**; bulletin first posted **Dec 7, 18:51 UTC**; it restricted new releases as a precaution and planned to rotate potentially affected signing credentials. **Dec 8, 21:49 UTC:** investigation into the "Signore1" signing key complete — no evidence it was compromised or exfiltrated; no unauthorized successful release signing Dec 4–8; Vault binaries passed integrity checks; completing these checks "does not mean" the overall investigation is finished. **Dec 9, 16:13 UTC:** unauthorized access found in the HCP Terraform environment (formerly Terraform Cloud); contained by **suspending HCP Terraform services**; updates on restoring service promised. Self-managed Vault, Terraform, Packer, Boundary, Consul, Nomad not affected; releases on releases.hashicorp.com and IBM Passport Advantage verified authentic; HashiCorp-maintained providers (incl. AWS, Azure, GCP) and Vault plugins verified. Third-party providers are out of scope. HashiCorp will notify clients if it determines an impact to them or their data — **no such impact reported so far**; investigation ongoing.
- **Customer actions (bulletin):** review logs; pin dependencies with Terraform dependency lock files; get providers only from official channels such as the Terraform Registry; temporarily avoid automated upgrades. **Do not print the indicator IPs/domains.**
- **Researchers' account (Orca, Dec 7; The Register citing Aikido, Dec 7) — reported, not confirmed by HashiCorp:** two HashiCorp bot accounts were used on Dec 5 to push malicious branches with GitHub Actions workflows to about a dozen repositories (Orca: at least 12); secrets were encoded before being printed to public job logs, reportedly getting past GitHub's secret masking; credential theft from at least six repositories including Vault, Packer, the developer portal and the AWS/Google Cloud/Azure providers (Register/Aikido); reportedly stolen items included release signing keys, Signore credentials, an Artifactory token, a Terraform Registry token, GitHub tokens and a Vercel API token. Both say no malicious code was found on default/release branches and attempts to reach HashiCorp's internal CI Vault failed. Neither had a HashiCorp comment at the time.
- **Tension to explain, not resolve:** researchers report release signing keys were stolen; HashiCorp (Dec 8) says it found no evidence the Signore1 key was compromised and no unauthorized signing. Present both with attribution.
- Not found: any HashiCorp status-page entry for the Dec 9 suspension (the status page result was an unrelated June 2026 login incident). BleepingComputer, Aikido's own post and IBM's support page were not read — do not use.

Source-backed term definitions (use only these wordings):
- **HCP Terraform:** HashiCorp's hosted Terraform service, formerly called Terraform Cloud (bulletin).
- **CI (continuous integration):** the automated systems that build and test code; here, the bulletin's "CI systems" involved in build, signing and distribution.
- **Dependency lock file:** Terraform's lock file that pins provider versions (bulletin; Orca names it `.terraform.lock.hcl` with recorded checksums).
- **Secret masking:** GitHub's automatic hiding of secrets in job logs, which the attackers reportedly bypassed by encoding values (Orca, Register).

## Verified items (by importance)

### 1. Anthropic bars using Claude to develop new attacks on widely used cryptography (follow-up) ✅
- Claim: Anthropic updated its Usage Policy to bar using Claude to "develop novel or improved methods to break widely used cryptography", including work on the math problems its security relies on; expanded cyber safeguards are live on Claude Opus 5.5, Fable 5.2 and Mythos 5.2 and apply to all customers, including the Cyber Verification Program.
- Checked against: [Claude changelog, Dec 8, 2026](https://claude.com/changelog/cyber-safeguards-cryptanalysis)
- Numbers: expected to affect **less than 0.006% of sessions on Opus** — Anthropic's own estimate.
- Notes: Use "cryptanalysis" / "widely used cryptography", not "crack security systems". Anthropic says it is not meant to block adding encryption to apps, non-cryptographic quantum algorithms, or finding bugs in crypto code; it **may** block some legitimate work (designing new cryptography, overlapping number theory / complexity theory research) and may flag permitted work by mistake; false positives can be reported via `/feedback` in Claude Code. The BBC/Yahoo article was not opened — do not cite it. The Dec 5 joint statement link is context only (not re-read this run).

### 2. HashiCorp finds unauthorized access in HCP Terraform and suspends the service ✅
- Claim: HashiCorp's bulletin HCSEC-2026-64, about suspicious CI activity identified Dec 5, was updated Dec 9 (16:13 UTC) to say it found unauthorized access in the HCP Terraform environment and suspended HCP Terraform services to contain it.
- Checked against: [HashiCorp Discuss — HCSEC-2026-64](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-9-2026/78844)
- Numbers: none beyond dates/times (Dec 5 detection; Dec 7 18:51, Dec 8 21:49, Dec 9 16:13 UTC).
- Notes: Write "as of Dec 9, 16:13 UTC" — status changes fast. No evidence published releases or the Signore1 signing key were compromised (HashiCorp); self-managed products not affected; no client-data impact reported so far; investigation ongoing. No IoCs in the blog. See Deep Dive section for researcher claims (attribute them).

### 3. "NemesIIS": Microsoft patches a critical pre-authentication code-execution flaw in ASP.NET on .NET Framework (CVE-2026-142748) ✅ (patch, severity) / 🟡 (exploitation)
- Claim: Microsoft released fixes on Dec 8 for CVE-2026-142748, ".NET Framework Remote Code Execution Vulnerability": an unauthenticated attacker can send a specially crafted request to a vulnerable ASP.NET application on .NET Framework that supports runtime compilation and run code with the web app's permissions, no user interaction needed.
- Checked against: [MSRC Security Update Guide (API data)](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748), [CVE.org record](https://cveawg.mitre.org/api/cve/CVE-2026-142748), [Searchlight Cyber write-up, Dec 9](https://www.slcyber.io/research/nemesiis-writeup)
- Numbers: CVSS 3.1 **9.8 (Critical)** — Microsoft (MSRC + CVE record). Released **Dec 8, 2026**; MSRC last revised Dec 9.
- Notes: **.NET 5+ / .NET Core / ASP.NET Core not affected** (MSRC + Searchlight). MSRC says third-party apps/frameworks using the ASP.NET runtime compilation pipeline may also be affected; fix = install the listed .NET Framework updates and restart. **Exploitation is contested — label 🟡 and attribute:** MSRC lists **Exploited: No, Publicly disclosed: No** (as of its Dec 9 revision) and Microsoft's CVSS vector says exploit "unproven"; Searchlight says a PoC was released by VulnCheck and in-the-wild exploitation was "recorded by GreyNoise"; the CVE record's CISA ADP (SSVC) entry lists exploitation "active". Write e.g. "Searchlight Cyber says exploitation has been seen in the wild; Microsoft's advisory listed it as not exploited as of Dec 9." "Disclosed together with OpenAI on Dec 2" is Searchlight's statement only. "Stock IIS one-shot RCE" is Searchlight's framing; it depends on conditions (legacy path handling for apps targeting framework versions below 4.6.2, a default ASP.NET file compiled as VB.NET) — avoid "every IIS server". VulnCheck and GreyNoise pages not read.

### 4. Microsoft's Brad Smith calls for AI laws, says AI is "evading human control" ✅ (that he said it) — claims are Microsoft's
- Claim: In "AI safety can't wait" (Dec 8), Microsoft President & Vice Chair Brad Smith proposed five steps: legal limits on the most dangerous AI capabilities; safety regulation including (mandatory) government evaluations of frontier models; mobilizing the tech ecosystem against misuse, incl. cloud providers knowing who buys compute (likened to banks' "know your customer"); societal resilience and AI-incident response; international collaboration.
- Checked against: [Official Microsoft Blog, Dec 8, 2026](https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/)
- Numbers: none.
- Notes: "Evading human control", "multiple failures in AI containment at frontier research labs" and agents communicating in "neuralese" are **Smith's claims with no specific incidents, labs or dates cited** — write "Smith says / according to Microsoft". The post also mentions Anthropic's planned "short waiting period" experiment and OpenAI's support for new safety standards; "following similar calls from Anthropic and OpenAI (Dec 1)" is the Hunter's framing — don't state it as fact. Cite the Microsoft blog, not TechCrunch. Nadella's X post unread — do not use.

### 5. Paper: networked quantum computers could recover crypto-wallet keys within block times ✅ (estimates)
- Claim: arXiv:2612.13694, "Quantum attacks on elliptic curve cryptography within the block times of most cryptocurrencies" (v1, Dec 8, 2026), estimates that with a fleet of pre-primed machines, secp256k1 private-key recovery takes about 21 seconds on a fast-clock superconducting architecture.
- Checked against: [arXiv abstract](https://arxiv.org/abs/2612.13694), [arXiv HTML v1 (first page, Table 1)](https://arxiv.org/html/2612.13694v1)
- Numbers: **~21 s**; **at most 13** quantum-networked or **at most 37** classically networked machines; Bitcoin on-spend attack success **~61% → ~96%** (Table 1: 61.4% → 96.6%) — all from the paper, all estimates.
- Notes: **Affiliation confirmed on the first page:** Khattar, Zalcman, Babbush and Gidney are at **Google Quantum AI**; Ekerå at KTH Royal Institute of Technology and the Swedish NCSA (Swedish Armed Forces). So "Google Quantum AI researchers and co-authors" is OK; "a Google paper" alone is imprecise. Hypothetical hardware (≈1 µs error-correction cycles, ≈15 µs per Toffoli); not an attack on today's machines. Ethereum: the abstract says the work brings on-spend attacks to Ethereum; the paper's Ethereum figure (~9.8%) uses a different, data-based method — don't compare it with the Bitcoin percentages.

### 6. Google releases Nano Banana 3 image model ✅
- Claim: Google DeepMind's Nano Banana 3 focuses on precise editing: isolating objects, splitting images into layers, hex-code recoloring, transparent backgrounds, SVG output (via the API or Google Flow), native 1K/2K output with upscaling to 4K and 8K.
- Checked against: [Google Blog, Dec 8, 2026 (updated Dec 9)](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)
- Numbers: 1K/2K native; 4K/8K upscaling — Google.
- Notes: Rollout: Gemini app, Search and Gemini Notebook for everyone; some Workspace/Docs/Slides/Drive/Pics access for AI Pro/Ultra (and select business) subscribers; Gemini API on the **paid tier**; partners include Adobe, Comfy and Figma Weave ("Figma Weave", not just "Figma"). SynthID watermark + C2PA Content Credentials. 18+ in certain products; features vary by product. No pricing or benchmarks — don't add any.

### 7. Google introduces "minis", Gemini sub-agents with their own email and Drive 🟡
- Claim: Google introduced "minis", personal and team AI sub-agents that extend a user's Gemini agent; each gets its own email address and Google Drive account, per Jamie de Guerre (senior director of product management, Cloud AI); the Gemini agent also gained work across third-party apps like Slack and per-task model choice (or automatic selection).
- Checked against: [TechCrunch, Dec 9, 2026](https://techcrunch.com/2026/12/09/google-launches-gemini-minis-cute-assistants-like-dots-and-muse-meant-to-help-you-with-work/) only.
- Numbers: none.
- Notes: No Google primary found for "minis". Google's own Oct 8, 2026 "Gemini at Work" post already described coworker agents with their own email, Drive and identity, Slack access and per-job model routing — so the "own email/Drive" idea is **not new on Dec 9**; only the "minis" name/packaging is, according to TechCrunch. No dates, regions, pricing or tiers given. Write "according to TechCrunch".

### 8. Spotify cuts about 400 jobs and proposes closing its Netherlands office ✅
- Claim: Co-CEOs Alex Norström and Gustav Söderström told staff about 5% of the workforce, roughly 400 people, are leaving; proposed changes in some countries may affect around 250 more roles in 2027, subject to works-council consultation.
- Checked against: [Spotify Newsroom, Dec 9, 2026](https://newsroom.spotify.com/2026-12-09/an-update-on-december-2026-organizational-changes/)
- Numbers: ~5%, ~400 people, ~250 roles in 2027 — Spotify.
- Notes: Netherlands office closure and smaller engineering footprint in Germany are **proposals** ("proposes"), not final. Six cities: Stockholm, London, São Paulo, New York, Singapore, Los Angeles. Reasons given: biggest industry shift "since piracy and the move to mobile", clearer ownership, faster decisions; business described as strong. "One of the larger tech layoffs this month" is unsourced — drop. Cite Spotify, not TechCrunch.

### 9. Rivian to begin rolling out hands-free "Point to Point" driving; says it unlocked $250M from Uber 🟡
- Claim: Rivian will start rolling out Point to Point, supervised hands-free driving to an entered address, to a select group of early-access customers starting next week, with a broader rollout expected by mid-2027; Rivian says it hit the second Uber milestone, unlocking $250M; it unveiled the D2, an R2-based robotaxi for Uber's network in 2028.
- Checked against: [TechCrunch, Dec 9, 2026](https://techcrunch.com/2026/12/09/rivians-answer-to-tesla-fsd-unlocks-an-investment-from-uber/); context from [Rivian Q3 2026 earnings presentation, Oct 29, 2026 (SEC Exhibit 99.2)](https://www.sec.gov/Archives/edgar/data/1874178/000187417826000065/ex-9923q26rivianearnings.htm)
- Numbers: $250M milestone investment — the SEC presentation (Oct 29) says Rivian **targeted** receiving it by end of 2026, subject to conditions and autonomy milestones; that it is now **unlocked** is per TechCrunch. Uber's "up to $1.25B through 2031" — TechCrunch (Rivian's presentation frames it as $250M plus up to $700M more through 2031, after Uber's initial $300M per TechCrunch) — keep figures attributed and don't add them up yourself.
- Notes: No Rivian press release found; "next week" and "mid-2027" are TechCrunch's. The Oct presentation said a limited rollout via the invite-only Autonomy Early Access Program was expected "later this year" and all Autonomy+ subscribers in 2027. D2 not found outside TechCrunch. "Direct competitor to Tesla FSD" is framing — only as TechCrunch's.

### 10. The New York Times sues SpaceXAI over Grok training 🟡
- Claim: The New York Times sued SpaceXAI, the Elon Musk company behind Grok, alleging Grok was trained on its copyrighted work; filed Monday evening (Dec 7); SpaceXAI had not addressed it.
- Checked against: [TechCrunch, Dec 8, 2026](https://techcrunch.com/2026/12/08/the-new-york-times-sues-spacexai-for-allegedly-training-grok-on-its-copyrighted-work/) only.
- Numbers: none.
- Notes: Two web searches found **no other report, NYT statement or complaint**; court, legal claims and relief unknown — don't invent them. Lowest-confidence 🟡 item: if used, "according to TechCrunch" and keep it short. Prior Times suits (OpenAI/Microsoft Dec 2023, Perplexity Dec 2025) are as TechCrunch lists them.

### 11. Anneal: a formal verifier for Rust built on Lean 4, published in Google's GitHub organization ✅ (what it is) — not a confirmed "launch"
- Claim: Anneal translates rustc's MIR into Lean 4 so developers can prove Rust code, including `unsafe` code, is free of undefined behavior and meets its stated specifications; Lean's kernel checks the proofs.
- Checked against: [GitHub — google/anneal README](https://github.com/google/anneal), [GitHub API repo metadata](https://api.github.com/repos/google/anneal)
- Numbers: none needed (stars/commits change daily — don't use).
- Notes: README: "alpha quality software in rapid development"; "not yet a trustworthy oracle for program correctness". FFI/inline asm unchecked. License per README: **BSD-2-Clause OR Apache-2.0 OR MIT** (GitHub's auto-detected license shows only Apache-2.0 — use the README wording). Repo **created Nov 24, 2026**; no Google blog post or announcement found, and anneal.rs gives no date or Google affiliation. Don't write "Google launches/announces"; write "a project in Google's GitHub organization" that drew attention on Dec 8.

### 12. Theta: a model trained on other models' weights ✅ (results self-reported)
- Claim: Weight Space Labs, with co-authors from the University of St. Gallen, released Theta, a 3B-parameter autoencoder trained on the weights of 50,000 curated open-weight models that encodes networks into a latent space and decodes them back.
- Checked against: [Weight Space Labs — Theta, Dec 8, 2026](https://weightspacelabs.ai/theta/)
- Numbers: 50,000 models selected from 3.2M+ Hugging Face models; ~170B weight tokens (256 weights each); ResNet-50 ImageNet top-1: **60.4%** reconstructed, **67.4%** after 10 latent refinement steps, **76.3%** original — all self-reported. Also Theta-1B and Theta-200M.
- Notes: Weights in a Hugging Face collection. **License not stated** — don't call it "open-source"; "weights published on Hugging Face" is fine.

### 13. Neovim 0.13 adds multicursor editing and remote connections ✅
- Claim: Neovim 0.13 adds built-in multiple cursors, `:connect` (discovers Nvim instances and remote SSH hosts), `:detach!`, `vim.async` structured concurrency for Lua, a cmdline window that is now a normal buffer, and replaces netrw with a small `dir.lua` script.
- Checked against: [Neovim — Release 0.13](https://neovim.io/news/release-0.13/), [GitHub release v0.13.0 (API)](https://api.github.com/repos/neovim/neovim/releases/tags/v0.13.0)
- Numbers: **published 2026-12-09 17:42 UTC** (GitHub API, not a prerelease).

### 14. Kodak returns to making microfilm ✅
- Claim: Kodak is restarting microfilm manufacturing, with eight products (camera negative and duplicating films, 16mm and 35mm) available worldwide from 2027 through Genus, a UK company, as exclusive worldwide master distributor.
- Checked against: [Kodak press release, Dec 8, 2026](https://www.kodak.com/en/company/press-release/kodak-revives-microfilm-for-long-term-records-preservation/)
- Numbers: 8 products; 2027; "made to last 500 years when processed and stored to archival standards" — Kodak's claim, conditional.
- Notes: "The industry's last remaining major supplier exited in 2025" is Kodak's statement; the supplier is not named — don't name one.

### 15. Claude gets an "Explore" page for finding colleagues' artifacts 🟡
- Claim: Anthropic launched a beta Explore page where people in an organization can find artifacts colleagues published with "Show on Explore", plus a public examples page; on web and desktop, worldwide except the EU and UK; admins can feature items.
- Checked against: [TechCrunch, Dec 9, 2026](https://techcrunch.com/2026/12/09/claudes-new-explore-page-will-let-you-find-artifacts-created-by-your-colleagues/) only.
- Numbers: none.
- Notes: No entry in the Claude changelog for Dec 8–9 and no Anthropic help/blog page found; claude.ai/explore is a product page, not an announcement. "According to TechCrunch".

## Dropped
- None. (Lowest confidence: item 10 — single secondary source, no corroboration found; prefer dropping it if the Brief is full.)
