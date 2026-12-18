# Verified — 2026-12-18

> Tally: ✅ 12 · 🟡 3 · ⛔ 0 (whole items). Several sub-claims from 01 are dropped or corrected; see "Corrections for the Writer" at the end.
> Numbering below is this file's order (by importance), not 01's.
> Publisher limit (max 2 items/day per publisher): TechCrunch is the only source for #13 (Nvidia/Lutnick) and #14 (Mercor) → those two use up TechCrunch's quota. For #1 (Mistral) and #7 (Inkling), cite only the primary pages; do not add TechCrunch links there.
> Items relying on a single secondary publisher: #13 (TechCrunch), #14 (TechCrunch), #15 (Search Engine Roundtable).

## Deep Dive candidate
Post-quantum defaults arrive in everyday tooling (#9 Go + #10 Magnolia) — Two independent primary sources published the same day show the move to post-quantum cryptography turning into concrete defaults (Go's TLS key shares and checksum-database signatures) and infrastructure (a free post-quantum CA). The Go post links the 2 December NSA advisory as the trigger, which gives a third source (the NSA PDF was not opened; cite it only as "the Go blog says").
Alternative: #5 1Password breach analysis. It has a very detailed primary post-mortem but only one source; do not mix it with #6, which is a separate issue.

## Verified items (by importance)

### 1. Mistral releases Mistral 5 Nano and Flash as open-weight previews, built with NVIDIA ✅
- Claim: On 17 December Mistral announced two preview models, Mistral 5 Nano (95B total / 7B active) and Mistral 5 Flash (422B total / 24B active). Nano is described as able to run on "a single NVIDIA Hopper GPU". They were developed "in close partnership with NVIDIA and the Nemotron Coalition": pre-training was done jointly by Mistral's and Nemotron's pre-training teams, and Mistral did the post-training.
- Checked against: [Mistral AI](https://mistral.ai/news/mistral-5/)
- Numbers: Flash 40.4 and Nano 35.6 on the Artificial Analysis Intelligence Index (the Nano figure comes from a chart). Both are Mistral's own claims.
- Licence: "Mistral Ecosystem Open-Weight 5 license (a modified MIT license)". The page says the models are free to use unless you are "making a lot of money from them (model hosters or big companies)". Testing and benchmarking are allowed.
- Notes: The China framing in the source is Mistral's own: Flash "matches" recent DeepSeek, GLM and Qwen models at a smaller size and puts Europe and the US "toe-to-toe with China at the open frontier". The page does not say Chinese models "lead" the space. All comparisons are vendor-reported; DeepSeek/Kimi wins are on an internal benchmark.

### 2. 1Password publishes technical analysis of its November breach ✅
- Claim: According to 1Password, a fake "recruiter" on LinkedIn gave a developer a "live coding challenge" containing malicious code, which ran on 14 November. The attacker moved from the developer's personal computer to a Linux work device over SSH and stole a GitHub CLI OAuth token, first used on 17 November. Through a misconfigured tag protection the attacker pushed a release tag on an unreviewed commit. The release pipeline then deployed that commit to a backend service's production environment on 19 November, where it was rolled back after about 24 minutes. The last access attempts seen were on 26 November. Only the US environment (1Password.com) was affected. Data was read from two tables: `users` (names, email addresses, SRP verifiers and salts, account metadata, some invitation and recovery verification tokens; not all rows) and `file_references` (item, vault and account IDs and timestamps; no file names or contents). 1Password says no vault data was accessed or downloaded.
- Checked against: [1Password blog](https://1password.com/blog/security-incident-technical-analysis-nov-2026) (17 Dec 2026)
- Numbers: about 24 minutes until rollback; dates 14, 17, 19 and 26 November (1Password).
- Fixes listed: an org-level rule so that only approved release automation can create, change or delete `release/` tags; publishing credentials issued per CI job; blocking inbound remote sessions; full security tooling on Linux devices; credential rotation; blocking classic PATs.
- Notes: 01's "between 17 and 26 November" is the token-use window; the intrusion began on 14 November. CrowdStrike validated the investigation (per 1Password). Separate from #6.

### 3. Go hardens its defaults against quantum attacks ✅
- Claim: A 17 December Go blog post by Filippo Valsorda (Geomys) and Neal Patel (Google) responds to a 2 December NSA advisory. From Go 1.26.12 and 1.27.5 (released 8 December) and in Go 1.28, `cmd/go` verifies the checksum database's new ML-DSA-44 signature as well as the legacy Ed25519 one. TLS 1.3 clients send only X25519MLKEM768 and P-384 key shares and prefer P-384/P-521 over X25519/P-256; `tlsdemote256ecc=0` restores the old behaviour. New opt-in settings: `tlskex=pq` (require post-quantum key exchange and TLS 1.3) and `tlskex=no256ecc` (disable standalone X25519/P-256 key exchanges).
- Checked against: [The Go Blog](https://go.dev/blog/go-256ecc-pqc)
- Numbers: extra client CPU per handshake of 26%–33% (PQ-capable servers), 110%–147% (other TLS 1.3 servers) and 129%–175% (TLS 1.2 servers), per the post. Chrome, Apple, Mozilla and Microsoft plan to stop trusting P-256 CAs "by March 15, 2027", according to the post.
- Notes: The post says the opt-in defaults are "unchanged for now". The NSA advisory PDF was not opened.

### 4. Paper: AI agents produce machine-checked security proofs for libsignal's compiled Arm code ✅
- Claim: arXiv 2612.26424 ("Formally Verifying Signal's Security at the Machine-Code Level", 16 Dec 2026) introduces AlphaProof Code. Humans and AI agents write specifications in Lean, and autonomous agents write machine-checked proofs about the compiled AArch64 machine code of libsignal. The authors say: "These are the first security proofs for the unmodified compiled code of a widely deployed cryptographic implementation."
- Checked against: [arXiv HTML v1](https://arxiv.org/html/2612.26424v1), [arXiv abstract](https://arxiv.org/abs/2612.26424)
- Numbers: about 4.0 million lines of Lean proofs; about 15,000 lines of human-vetted, Signal-specific specifications plus about 15,000 lines of reusable AArch64 semantics. In an independently written bug suite, the specification caught 21 of 23 triggerable functional bugs (91%) (paper).
- Notes: Authors are from Google DeepMind (Chaudhuri, Ferraiuolo, Kovsharov, Chajed, Sutton, Kohli) and Google (Schlesinger, Seth, Katz). The bug figures come from injected and reintroduced bugs, not new vulnerabilities in libsignal. Not peer-reviewed (preprint).

### 5. Critical Keycloak flaw lets a brokered login take over local accounts, including realm admins (CVE-2026-127227) ✅
- Claim: Red Hat describes the flaw this way. When Keycloak's identity-provider broker login flow finishes, Keycloak records that the flow finished but not which user completed it. A remote attacker with a valid brokered account (and the target's username) can then change the session's user and log in as any local user, including realm administrators, without the victim's password or MFA. Keycloak 26.8.3, released 15 December, lists the CVE under security fixes: "Account takeover in 26.8.2: post-broker login flag is not bound to the user who completed it".
- Checked against: [Red Hat CVE page](https://access.redhat.com/security/cve/CVE-2026-127227), [Keycloak 26.8.3 release notes](https://www.keycloak.org/2026/12/keycloak-2683-released)
- Numbers: CVSS 3.1 9.6, Critical (Red Hat; same score on cve.org). NVD: N/A.
- Notes: Red Hat rates it Critical for Red Hat Build of Keycloak and Red Hat Single Sign-On, but the page has no fixed-version table and no public date. The 15 December date is Keycloak's release date, not a confirmed CVE publication date. The Keycloak notes name only 26.8.2 as affected; do not claim other affected versions. Red Hat's "with external identity brokering" scoping was not seen on the page; use "the identity-broker login flow". RHSA-2026:115617 was not opened. Red Hat says mitigation is "either not available" or does not meet its criteria → patch. Exploitation in the wild is not reported.

### 6. Anthropic publishes "Claude Conjectures", a catalogue of AI-generated biology hypotheses, with up to $100 million in grants ✅
- Claim: According to Anthropic, teams of Claude agents analysed public genomics and protein data over about two months and produced "tens of thousands of candidate discoveries". Anthropic scientists refined the strongest into an open catalogue of "several hundred" conjectures. Examples include genetic codes that may read eight letters at a time and a possible shark olfactory receptor family (GPR139-like). The page says they are backed by evidence but not yet confirmed by experiment; Anthropic reports preliminary lab evidence for four.
- Checked against: [Anthropic](https://www.anthropic.com/conjectures) (17 Dec 2026; update 18 Dec 2026)
- Numbers: per accepted project, $120,000 cash (including up to $20,000 in indirect costs) plus $100,000 in Claude credits through the AI for Science program; program total "up to $100 million" (Anthropic).
- Notes: Eligibility: academic/nonprofit affiliation and access to Claude Enterprise or a Team plan. One grant per conjecture. Results, including null results, must be shared within six months. Review starts in the first week of January. The 18 December update clarifies that the cash and credits are separate. 01's "alternative genetic codes" is fine; be specific ("may read eight letters at a time") only as the page says.

### 7. Thinking Machines opens a limited preview of Inkling Interaction ✅
- Claim: On 17 December Thinking Machines released Inkling Interaction, part of the Inkling 2 family. The model listens, watches video and speaks at the same time, and it forks short-lived branches for agentic tasks. A playground is free in the US for people 18 or older, with up to 15 sessions a day of up to 6 minutes each; payment-method verification is required, though no charge is made. The API is in preview with a small group of design partners and a waitlist.
- Checked against: [Thinking Machines](https://thinkingmachines.ai/news/inkling-interaction/)
- Numbers: about 410B total / about 11.6B active parameters; 86.9 on the Artificial Analysis Speech to Speech Index (87.4 with an Inkling 2 backend). Company-reported.
- Notes: "First public product" is NOT on the primary page; do not use it. "About seven months after first showing it" is TechCrunch's framing (headline); if used, attribute it, and it counts toward TechCrunch's quota. Recommended: cite only the primary page.

### 8. Researchers show a web page can read 1Password autofill data by measuring the suggestion menu ✅
- Claim: Terra (researcher Oren Yomtov) says a malicious page could infer data from the 1Password browser extension's inline autofill menu. The page types guesses into its own field and measures whether the hidden menu shrinks or stays. Data exposed: the saved name/identity label, the first and last four digits of saved cards, and email addresses. 1Password fixed the card leak (8.12.48.25; fix in place 1 December) and the name leak (8.12.50.20; shipped 15 December). For emails it added a setting, "Show emails and usernames in autofill suggestions", which is on by default; users can turn it off.
- Checked against: [Terra Security](https://www.terra.security/blog/1leak-1password-autofill-leak) (17 Dec 2026)
- Numbers: about 15 seconds for the card digits of three cards; under 30 more seconds for a full email address, in the authors' test.
- Notes: The "accept the residual exposure" quote is 1Password's words as relayed by Terra (1 December update), and it concerned name and email field matching. Names were fixed later. Attribute it: "according to Terra". 1Password's own advisory was not opened. Separate incident from #2.

### 9. macOS securityd handed the System keychain master key to local processes; researcher says fixed in macOS 27.3 ✅
- Claim: Researcher Nicolas Seriot reports that calling the legacy CSSM API (`CSSM_DeriveKey` with a null credential) let a local process, "including non-admin and sandboxed callers", obtain the System keychain master key from `securityd` without a prompt. That allows offline decryption of System keychain items such as Wi-Fi/VPN passwords, Active Directory binding credentials and MDM enrolment tokens.
- Checked against: [seriot.ch](https://seriot.ch/security/macos_securityd_system.html), [Apple security notes, macOS Golden Gate 27.3](https://support.apple.com/en-us/150143)
- Numbers: affected macOS 15.7.4 through 27.3 beta 2; reported 6 August 2026; fix 14 December 2026 (researcher's timeline; Apple's notes are also dated 14 December).
- Notes: Apple's notes have **no `securityd` entry and no CVE** describing this bug. Seriot appears in Apple's "Security" acknowledgments (no CVE) and on four unrelated CVEs. So "fixed in macOS 27.3" is the researcher's statement, consistent with Apple's acknowledgment but not described by Apple. Write "the researcher says it was fixed in macOS 27.3". Apple's product name is "macOS Golden Gate 27.3". The researcher's page is undated.

### 10. Follow-up: PHP ships the announced security releases ✅
- Claim: On 17 December the PHP project released PHP 8.2.37, 8.3.38, 8.4.29, 8.5.14 and 8.6.1 as "security releases" and encouraged all 8.2–8.6 users to upgrade.
- Checked against: [php.net news archive](https://www.php.net/archive/2026.php)
- Notes: The 17 December entry lists no CVEs and no severity. "CRITICAL" appears only in the 16 December pre-announcement, which said the CRITICAL issues "require either non-default configuration or uncommon setups". If the severity is mentioned, attribute it to the pre-announcement.

### 11. Magnolia: a free, ACME-based post-quantum certificate authority planned in Europe ✅
- Claim: Geomys announced Magnolia, a CA "operated from Europe" that will issue free Merkle Tree Certificates (MTCs) via ACME. It is still in development, with no general-availability date, and no browser trusts it yet. Testing is possible through Chrome Canary's testing root store.
- Checked against: [Magnolia blog](https://blog.magnolia-ca.eu/hello/) (17 Dec 2026)
- Numbers: an MTC "can be as small as 2,300 bytes", versus about 13.3 kB for an ML-DSA-44 certificate chain with Certificate Transparency (Magnolia).
- Notes: Rome is only the registered office of Geomys Trust and Transparency SRL, not the stated operating site. On Chrome's Quantum Resistant Root Program, the page says Geomys is "eligible to apply" in early Phase 2; it does not say it plans to apply or has applied.

### 12. OpenCode 2.6 replaces Electron with Rune ✅
- Claim: OpenCode's v2.6.0 changelog (17 Dec 2026) says OpenCode Desktop and the embedded Web UI now run on Rune instead of Electron and SolidJS, with "zero Chromium at launch". Old Electron/legacy GUI plugins now run on a new runtime (Psychoscript) and need updates; `server` and `tui` entrypoints keep working.
- Checked against: [OpenCode changelog](https://opencode.ai/changelog/v2.6.0)
- Numbers: "up to 40% smaller installers"; memory "as low as 40 MB CPU / 90 MB GPU" in Windows Task Manager (vendor best-case figures, no test conditions).
- Notes: The page does not define Rune as "Rust-based". It says the team "ditched Electron for Rust on Rune", so do not write "its own Rust-based runtime". When the optional built-in browser is enabled, Desktop downloads a ~134–186 MB browser engine.

### 13. Follow-up (Nvidia chip smuggling): Lutnick says smuggled chips would be "bricked"; senators call Nvidia's board to testify 🟡
- Claim: According to TechCrunch, at a Senate Banking Committee hearing on Thursday 17 December, Commerce Secretary Howard Lutnick said chipmakers would be required to track the location of export-restricted chips, which would "brick" if they reach China. He said "you'll see that over the next month". Also according to TechCrunch, chair Tim Scott and ranking member Elizabeth Warren asked Nvidia chairman Harvey Jones and three members of the board's national security committee (Suzanne Johnson, John Dabiri, Stephen Neal) to testify publicly in January. They also asked six other board members for transcribed interviews.
- Checked against: [TechCrunch – Lutnick](https://techcrunch.com/2026/12/17/lutnick-says-he-will-require-tech-to-brick-chips-and-gpus-smuggled-into-china/), [TechCrunch – Nvidia board](https://techcrunch.com/2026/12/17/nvidias-board-told-to-testify-publicly-about-chip-smuggling-next-year/)
- Notes: No hearing transcript or video is linked. Senator Scott's press release exists (scott.senate.gov, found by search) but returned 403. The search summary describes it as saying the committee is prepared to use "all tools… including subpoenas"; TechCrunch says the senators "will issue subpoenas". Use the softer, attributed wording. The rule is not published, so write "says he will require" / "a rule in progress", not "requires". The Lutnick quote limit is ≤ 15 words.

### 14. Mercor says some customers paused projects after a security incident 🟡
- Claim: According to TechCrunch, Mercor CEO Brendan Foody said on X that an incident affected "limited parts" of Mercor's infrastructure and was contained within a day. He said a few customers temporarily paused "a small subset of projects" and that most should resume as early as this week. Mercor did not say what data, if any, was compromised.
- Checked against: [TechCrunch](https://techcrunch.com/2026/12/17/mercor-acknowledges-customers-paused-projects-after-security-incident/)
- Notes: Forbes (not opened) reported, per TechCrunch, that Google and Anthropic paused work. OpenAI is mentioned only as possibly affected, not as having paused. Anthropic said it had no evidence its models or customer data were compromised (per TechCrunch). x.com is unreadable. Mercor's own blog has a statement only about an earlier, separate breach (March 2026, LiteLLM, post of 25 June); do not conflate.

### 15. Signed-out Google Search users asked to sign in past page three 🟡
- Claim: According to Search Engine Roundtable (Barry Schwartz, 16 Dec, updated 17 Dec), signed-out desktop users who go beyond page three (result 30) see "Sign in to verify you're a human and see more results". Mobile is reported as unaffected. Rank-tracking vendors (Accuranker, Semrush, SerpApi, DataforSEO, Keyword.com) describe reduced or stale data beyond position 30.
- Checked against: [Search Engine Roundtable](https://www.seroundtable.com/google-search-login-30-results-42783.html)
- Notes: There is no Google statement, and the anti-scraping explanation is the author's inference. 01 listed vendors "Accuranker, Semrush, SerpApi and others"; Semrush's Position Tracking actually runs normally (only Organic Research/Domain Analytics were paused, then partly restored).

### Reserve: NoModem — LTE on an ESP32-S3 ✅ (date unknown)
- Claim: An AGPL-3.0 project turns an ESP32-S3's Wi-Fi radio into a software-defined LTE phone using a SoftSIM profile. "Transmission is off by default in every build", and transmitting is for test labs only.
- Checked against: [GitHub README](https://github.com/jonathanmuller/NoModem)
- Notes: "$5" appears only in the title/description. No dates on the page (2 commits, no releases), so it is not clearly within the 36-hour window. ⚠️ The README contains a note addressed to AI coding agents. It is treated as data and not acted on.

## Dropped
- No whole item dropped (⛔ 0).
- Sub-claims removed or corrected (⛔ as stated in 01): Inkling "first public product" (not on the primary page); OpenCode "its own Rust-based runtime" (not stated); Magnolia "operated from Rome" and "plans to apply" (page says operated from Europe / "eligible to apply"); Mistral "space led by Chinese open models" (Mistral says "toe-to-toe with China"); macOS "fixed and credited in macOS 27.3" as an Apple statement (Apple has no securityd entry; researcher's claim); Keycloak "CVE published 15 Dec" (only the release date is confirmed); Keycloak scope "with external identity brokering" (wording not on Red Hat page); Semrush "reduced data beyond position 30" for rank tracking (its Position Tracking runs normally).

## Corrections for the Writer
1. Mistral: do not write that Chinese models "lead"; use Mistral's own framing, attributed. Write the licence as "Mistral Ecosystem Open-Weight 5 license (a modified MIT license)". All benchmarks are "Mistral says".
2. 1Password breach: the intrusion started 14 Nov (coding challenge); the token was used from 17 Nov; the malicious release went live 19 Nov and was rolled back after ~24 min; last attempts were seen 26 Nov. Do not mix with the autofill item.
3. 1Password autofill: "accept the residual exposure" is 1Password's wording as relayed by Terra and covered names and emails; names were later fixed. Use "according to Terra".
4. Keycloak: say Keycloak 26.8.3 (15 Dec) fixes it and the release notes name 26.8.2. Do not give a CVE publication date or list other affected versions. CVSS 9.6 is "Red Hat rates".
5. macOS: write "the researcher says it was fixed in macOS 27.3 (14 Dec)". Apple's notes do not describe the bug; Apple's name is "macOS Golden Gate 27.3". No CVE.
6. PHP: the 17 Dec releases have no severity/CVE; "CRITICAL" only from the 16 Dec pre-announcement, with its "non-default or uncommon setups" caveat.
7. Inkling: drop "first public product"; "seven months after first demo" only as TechCrunch's framing, or omit. A payment method must be verified for the playground.
8. Magnolia: "operated from Europe" (not Rome); "eligible to apply" to Chrome's program (not "plans to apply"); not trusted by any browser yet.
9. OpenCode: "runs on Rune instead of Electron"; do not call Rune Rust-based. Figures are "up to" / "as low as".
10. Nvidia/Lutnick: 🟡, "according to TechCrunch". The rule is not yet issued ("over the next month"). For subpoenas, use the softer wording or attribute to TechCrunch.
11. Mercor: 🟡. Only Google and Anthropic paused (per Forbes via TechCrunch); OpenAI did not. Do not link the March 2026 LiteLLM breach.
12. Google Search: 🟡, "according to Search Engine Roundtable"; desktop only; no Google comment.
13. Publisher limit: TechCrunch is used only for #13 and #14 (2 items). Do not cite TechCrunch on Mistral or Inkling.
14. AlphaProof Code: the authors are Google DeepMind + Google. It is a preprint (not peer-reviewed). Bug-catching figures are for injected/reintroduced bugs.
