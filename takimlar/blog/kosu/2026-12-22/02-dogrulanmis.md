# Verified — 2026-12-22

Result: 13 ✅ · 2 🟡 · 0 ⛔ (15 candidates). Pages read by the verifier: 22 (+1 domain-limited search).

**Publisher limit (max 2 items per publisher; counted on every item where the link appears):**
- TechCrunch: needed only for #13 (WhatsApp/CCI) and #14 (Slate). Every other item has a read primary source, so **do not use TechCrunch links in #2, #5, #7** → TechCrunch = 2 ✔.
- GitHub (blog.github.com): appears in #1 (Copilot changelog), #6 (GPT-Ada changelog) and #11 (Git 2.98) = 3 ✘. **Drop the GitHub link and the Copilot sentence from #6 (Voyager)**; the date is confirmed by OpenAI's own system card (21 Dec) → GitHub = 2 ✔.
- OpenAI: #2 and #6 = 2 ✔. Google: #8 (DeepMind) and #9 (blog.google) = 2 ✔.
- Single-publisher 🟡 items: #13 (TechCrunch only), #14 (TechCrunch only).

## Deep Dive candidate
**Who gets the cyber-capable models: Anthropic, OpenAI and Microsoft's CEO pull in different directions** — uses items #1, #2, #6 and #7 below (all four ✅, four primary sources: Anthropic launch page, OpenAI GPT-6.2 Cyber post, OpenAI GPT-Ada system card / Voyager page, Nadella essay). On the same weekend Anthropic shipped Opus 5.6 with cyber classifiers and a Cyber Verification Program, OpenAI gave vetted Daybreak customers a model it calls its strongest for exploits and rated GPT-Ada "Critical" for cybersecurity, and Nadella argued labs should put defense ahead of exploit-finding; it continues 21 December's Deep Dive without repeating it.
- Motif suggestion: `lock`.
- Not new (already in the 21 Dec Deep Dive, do not present as news): Anthropic's plan to block LLM-pretraining research help in its next Opus model, announced 18 December.

## Verified items (by importance)

### 1. Anthropic releases Claude Opus 5.6 and Sonnet 5.6; Opus 5.6 requires data retention by default ✅
- Claim: Both models were announced on 21 Dec 2026 as "available today on all platforms" (incl. AWS, Google Cloud, Microsoft Foundry). Opus 5.6 requires data retention by default, directly or via a cloud provider. On the Claude API, ZDR customers who are not eligible to keep ZDR with Opus 5.6 get errors "until you turn retention on". In GitHub Copilot, Opus 5.6 is off by default for all organizations except eligible ZDR-enrolled enterprises; for non-ZDR organizations admins must review a data retention notice before enabling it.
- Checked against: [Anthropic — Introducing Claude Opus 5.6 and Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6), [Claude changelog — Opus 5.6 data retention](https://claude.com/changelog/claude-opus-5-6-data-retention), [GitHub Changelog](https://blog.github.com/changelog/2026-12-21-claude-opus-5-6-and-claude-sonnet-5-6-in-github-copilot/)
- Numbers: Opus 5.6 $4 input / $20 output per million tokens; Sonnet 5.6 $2 / $10 — Anthropic launch page. Self-serve Claude Platform data kept 30 days then deleted, except in limited cases — launch page.
- Notes:
  - Sonnet 5.6 is "the new default model on our Free plan"; both are on all paid Claude app plans — launch page ✅.
  - Safeguards (launch page ✅): biology requests redirected to an earlier model (Opus 5 / Sonnet 5.5); cybersecurity uses the same classifiers as previous models (block tasks like writing exploits), with a Cyber Verification Program for defensive work; an Opus 5.6-only LLM-pretraining-research classifier reroutes to Opus 5.5 and is "not intended to block general coding work"; cryptography/number theory/complexity theory/quantum-algorithm queries can be redirected to Opus 5.5 or Sonnet 5.5; harmful-image blocks (no redirect).
  - The page says Anthropic held back the general release of Opus 5.6 to strengthen safeguards first. It says Opus 5.6 *is* available with ZDR for enterprise customers (eligible ones) — do not write that ZDR is gone for everyone.
  - Copilot plans: Opus 5.6 on Pro+, Max, Business, Enterprise; Sonnet 5.6 on Pro, Pro+, Max, Business, Enterprise.
  - Do NOT use the "HN thread" link: it is a comentr.com mirror, not Hacker News, and the "Defense Access" complaint is an unverified user report. Leave it out.
  - Follow-up: the 21 Dec Deep Dive covered only the *planned* LLM-research block; the release, prices, retention default and Copilot rollout are new.

### 2. OpenAI releases GPT-6.2 Cyber to select Daybreak Red customers and widens Daybreak Blue testing ✅
- Claim: On 21 Dec OpenAI introduced GPT-6.2 Cyber, "our strongest model for finding exploits, patching associated bugs, and redteaming the robustness of its own patches", for select Daybreak Red customers, including through Amazon Bedrock. All Daybreak Red customers get GPT-6.3 Astra "with fewer refusals" (it still restricts certain offensive tasks). A larger set of people and companies are invited to Daybreak Blue to test GPT-6 Astra and GPT-6.1 Sol "with fewer cybersecurity refusals". "Daybreak for Cryptography" is a pilot for extending trusted access.
- Checked against: [OpenAI — Introducing GPT-6.2 Cyber](https://openai.com/index/introducing-gpt-6-2-cyber/)
- Numbers (OpenAI's own benchmark; ExploitBench Plus = share of cases where the model turns a known vulnerability into arbitrary code execution in Chrome's renderer): GPT-6.2 Cyber 82.7%, Gemini Titanium 63.5%, Mythos 5.2 36.5% — OpenAI. OpenAI also says GPT-6.2 Cyber used "more than 5x fewer output tokens" than the Gemini model.
- Notes: The "fewer refusals" apply to GPT-6.3 Astra (Red) and GPT-6 Astra / GPT-6.1 Sol (Blue testers), not to GPT-6.2 Cyber as such. Wider Daybreak Blue access is planned "in the new year". Benchmarks are company-reported — say so. Use the OpenAI link only (TechCrunch not needed).

### 3. W3C discloses an intrusion via its HTML validator service and resets all account passwords ✅
- Claim: An attacker used a vulnerability in the Nu HTML Checker (the service behind W3C's HTML validator) to run commands on its servers on 19 Dec, then over the next 32 hours moved to other internal systems using SSH keys and system passwords found along the way. W3C detected it on 20 Dec (an alert about an access token W3C had not created) and cut access the same day. Treated as exposed: hashed W3C account passwords, internal databases including member and participant records, staff and board mailboxes, internal documents and support tickets, source code, configuration and credentials. W3C reset all account passwords as a precaution and verified the attacker did not change specifications or published documents.
- Checked against: [W3C blog — Security incident of 19–20 December 2026](https://www.w3.org/blog/2026/security-incident-of-19-20-december-2026/) (21 Dec 2026)
- Numbers: 32 hours (lateral movement after initial access); last attacker activity 20 Dec 16:40 UTC — W3C.
- Notes: "32 hours" describes the spread after the initial access, not a measured total intrusion time. Mailboxes are "staff and board". W3C says "no evidence so far" the data has been misused.

### 4. OpenWrt 25.12.7 fixes a critical uHTTPd flaw that allowed unauthenticated root command execution ✅
- Claim: The OpenWrt 25.12.7 service release fixes three uHTTPd advisories. The critical one is heap corruption in the `list` method of the ubus JSON-RPC endpoint (`/ubus`, used by LuCI); the reporter demonstrated running commands as root on 25.12.6 without authentication. uhttpd is enabled by default with LuCI; the default firewall blocks access from the WAN, so an attacker needs LAN access or access from another network allowed to reach the web interface.
- Checked against: [OpenWrt announce list — 25.12.7 Service Release](https://lists.openwrt.org/pipermail/openwrt-announce/2026-December/000092.html) (Sun 20 Dec 2026, 18:17 PST = 21 Dec in Istanbul), [LWN](https://lwn.net/Articles/1115634/)
- Numbers: CVSS 9.8 (critical), 7.5 (DoS), 3.7 (over-read) — OpenWrt announcement.
- Notes: The announce-list page **is readable** (only openwrt.org is behind Anubis). No CVE assigned yet; OpenWrt has requested them from GitHub. The other two fixes: a DoS of LuCI/CGI handlers (new `max_requests_per_source` option) and a low-severity heap over-read. "Fix needs a manual update" and "large number of routers" are not stated in the sources — do not write them.

### 5. FTC, Pennsylvania and Utah sue Roblox and CEO David Baszucki over child safety and COPPA ✅
- Claim: The FTC, Pennsylvania (attorney general) and Utah (Division of Consumer Protection) sued Roblox Corporation and co-founder and CEO David Baszucki in the U.S. District Court for the District of Utah. They allege Roblox put children at risk of online sexual predation by prioritizing engagement, claimed it filters all text chat when text chat is not filtered in numerous places (and voice chat is not filtered), made parental controls hard to use, and collected personal information from children under 13 without notifying parents or getting verifiable parental consent (COPPA).
- Checked against: [FTC press release](https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-states-sue-roblox-putting-children-risk-online-sexual-predation-deceiving-users-about-safety) (22 Dec 2026)
- Numbers: Commission vote 2-0 — FTC. Until November 2024 users of any age could chat with any other user by default — FTC.
- Notes: These are allegations; use "allege". Complaint filed partially under seal. Use the FTC link only (TechCrunch not needed).

### 6. OpenAI opens "Voyager", a selective early-access program, with GPT-Ada as its first model ✅
- Claim: Voyager gives a small group of companies and research organizations early access to emerging capabilities; access is granted by use case. GPT-Ada is the first model, usable in Codex, the API and partner platforms. OpenAI's system card says GPT-Ada "meets the Critical threshold for Cybersecurity", and High (not Critical) for biological/chemical and AI self-improvement.
- Checked against: [OpenAI — Introducing OpenAI Voyager](https://openai.com/index/voyager/), [OpenAI — GPT-Ada system card](https://deploymentsafety.openai.com/gpt-ada) (dated 21 Dec 2026)
- Numbers (OpenAI's internal results): a fleet of ~70 GPT-Ada agents at a time worked over two days (3,000+ cumulative agent-hours) to build a JavaScript engine ("jillclimb"), directed by one engineer — Voyager page. Selected system-card cyber figures: SEC-Bench Pro 91.44% pass@1; ExploitBench V8 100% mean capability credit — system card.
- Notes: The Voyager page has no date; the 21 Dec date is confirmed by the system card. **Drop the GitHub Copilot private-preview sentence and link** (publisher limit; see top). If kept anyway: select Copilot Business and Enterprise customers, by request to their GitHub account team.

### 7. Satya Nadella's essay: AI is making cyber defense a "permanent tax"; labs should favor defense ✅
- Claim: In an essay dated 20 Dec on snscratchpad.com, the author argues AI finds vulnerabilities faster than they can be fixed, that "the floor for cyberattacks has fallen", and that frontier advances raise defense costs for everyone ("a permanent tax on the world"). He wishes labs put more effort into defensive work "such as verification by design, rather than into finding exploits in binaries", and imagines a cyber model system for defenders "priced at the cost of compute".
- Checked against: [Satya Nadella — Scratchpad, "The asymmetry of fire"](https://snscratchpad.com/posts/the-asymmetry-of-fire/)
- Numbers: none.
- Notes:
  - **The fire/extinguisher line is not Nadella's own metaphor**: he quotes Jamie Dimon comparing paying frontier labs for cyber defense to "buying a fire extinguisher from the arsonists". Write it as a quote he cites, not as his claim.
  - The compute-cost model is an aspiration ("Just imagine if…"), not a proposal or plan.
  - The page body does not print his name; it links his X/LinkedIn and speaks of "our own teams at Microsoft", and TechCrunch attributes it to him. Attribution is safe but phrase as "on his personal blog".
  - Do not link the essay to OpenAI's release as cause/response; the essay does not mention GPT-6.2 Cyber. Use the essay link only.

### 8. Google DeepMind details a real-time oversight agent that checks AI agents' actions before they run ✅
- Claim: A hybrid monitor that "makes the majority of decisions in code" (deterministic checks, security tools) and calls an LLM judge only for targeted tasks; each action ends in Allow, Ask or Deny. Rolling out in Google Antigravity's Auto mode (starting with running commands and accessing web links) and for code execution in the Gemini app.
- Checked against: [Google DeepMind blog](https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/) (21 Dec 2026, Pushmeet Kohli and Raluca Ada Popa)
- Numbers: "nearly 3x fewer attacks" in Gray Swan AI third-party testing on a Gemini 3.8 Flash agent (oversight agent + existing safeguards vs existing safeguards alone); ~4x fewer successful attacks than a purely AI-based monitor; automated red-teaming attacks cut in half; ~99% of live internal actions pass without interruption — DeepMind.
- Notes: Say "nearly 3x fewer attacks", not "cut prompt injections by nearly 3x" (the post frames it as attacks). The post does not say it is "the main security problem" for agents — keep that as opinion or drop.

### 9. Gemini Live can now run tasks in the background and keep working after you hang up ✅
- Claim: Gemini Live "now handles multiple requests in parallel"; users can hang up or lock the phone and get a notification when work is ready; it can use camera input (e.g. sorting items into a Google Sheets list) and screen input (e.g. organizing options into a Google Doc); it asks permission before sending an email, editing a shared document or updating a calendar invite. Rolling out free, globally, on Android and iOS, in 70+ languages and dialects, "starting today".
- Checked against: [Google Blog](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-live-agent/)
- Numbers: 70+ languages and dialects — Google.
- Notes: The page shows no date; 22 Dec comes from search results only. Write "announced this week" / "Google said" rather than a specific day. "Very large user base" is not in the source.

### 10. hyper's maintainer: LLM-written security reports are swamping the project ✅
- Claim: Sean McArthur, hyper's maintainer, says the project historically got under 10 security reports a year; it has received 86 in 2026 (with two weeks left), with a peak of 12 in one day. 1 became an advisory, 29 led to bug fixes, the rest were closed as incorrect. He writes that "nearly every report is written by an LLM".
- Checked against: [seanmonstar.com](https://seanmonstar.com/blog/rising-cost-of-hyper-security/) (22 Dec 2026)
- Numbers: <10/year before; 86 in 2026; 12 in a single day; 1 advisory; 29 bug fixes — the blog post.
- Notes: The post does not pin the 12-in-a-day peak to November; write "a peak of 12 in a single day" without the month. "Rest" = 56 by subtraction; better to write "the rest were incorrect" than 56.

### 11. Git 2.98 adds a faster incremental connectivity check and signals that Git 3.0 is approaching ✅
- Claim: Git 2.98 adds an opt-in incremental connectivity check (`transfer.connectivityCheck`; default remains `full`), an experimental `git history squash` subcommand, and reads `.git-blame-ignore-revs` automatically. The jump from 2.56.1 to 2.98.0 is "intended to be a signal that Git 3.0 is approaching". Planned 3.0 changes: SHA-256 and reftable as defaults for new repositories, and Rust required to build from source.
- Checked against: [GitHub Blog — Highlights from Git 2.98](https://blog.github.com/open-source/git/highlights-from-git-2-98/) (21 Dec 2026, Elijah Newren)
- Numbers: "Across all of GitHub, the 95th-percentile check time fell from 147 ms to 58 ms" — GitHub's own measurement, in `auto` mode on its own Git build.
- Notes: The incremental check is opt-in, not the new default. The 3.0 timing "isn't set in stone". GitHub Blog is a secondary-but-authoritative write-up; the Git release notes were not read. GitHub's blame view has honored the file since 2022 (so the novelty is the Git CLI).

### 12. Mistral forms "Mistral Discovery", a science research team ✅
- Claim: Mistral announced Mistral Discovery, an internal research team that "numbers a dozen scientists" and will grow, combining domain scientists, AI researchers and engineers. Named partners: CNRS, INRIA, ASML and Samsung, plus unnamed universities; CERN is a "statement of intent"; École Polytechnique is a collaborator on preprints. Work includes simulation from quantum matter to molecules and materials, and an open mathematical dataset with CNRS and INRIA (in progress).
- Checked against: [Mistral AI — Mistral Discovery](https://mistral.ai/news/mistral-discovery/) (22 Dec 2026)
- Numbers: "a dozen scientists" — Mistral. Benchmarks are self-reported: IMO 2026 42/42 for Mistral 5 Flash at "less than $1"; Putnam (5 Dec 2026) 11 of 12 problems — Mistral.
- Notes: Do not list CERN and École Polytechnique as "partners". The page mixes "Claude Fable 5" and "Claude Fable 5.1" in its comparisons — avoid repeating those comparisons. Mistral 5 Nano/Flash themselves were covered on 18 Dec; only the Discovery team is new.

### 13. Indian nonprofit asks competition regulator to restore rivals' WhatsApp access, or else block Meta's Muse 🟡
- Claim (according to TechCrunch, which reviewed the 505-page complaint): Together We Fight Society filed a complaint with the Competition Commission of India. Its **primary ask is that Meta restore WhatsApp access for third-party AI assistants**; if the CCI declines, it asks the CCI to restrain Meta from "offering or promoting Muse within WhatsApp to users in India" while those assistants are excluded. A person familiar told TechCrunch the CCI acknowledged receipt.
- Checked against: [TechCrunch](https://techcrunch.com/2026/12/22/indian-nonprofit-asks-competition-regulator-to-block-muse-on-whatsapp-unless-rival-ai-assistants-are-allowed/) (secondary; complaint not public, Reuters blocked). Related primary: [UK CMA, 14 Dec 2026](https://www.gov.uk/government/news/cma-orders-meta-to-allow-rival-ai-agents-access-to-whatsapp) ✅ — interim measures requiring Meta to let other AI agents operate on WhatsApp "on the same terms" as before the 9 Dec investigation opened.
- Numbers: 505 pages — TechCrunch. 500 million+ WhatsApp users in India — TechCrunch, unattributed (use only with "according to TechCrunch" or leave out).
- Notes: The headline must carry "reportedly / according to TechCrunch". EU (June interim order) and Brazil CADE details are TechCrunch-only. Meta did not respond.

### 14. Slate Auto starts production of its $24,950 electric pickup, according to TechCrunch 🟡
- Claim (according to TechCrunch): Slate said in a video posted on X on Monday (21 Dec) that "Production is rolling". The basic two-seat truck starts at $24,950. Assembly is at a 1.4-million-square-foot former printing plant in Warsaw, Indiana. Slate has raised about $1.4 billion and expects to reach the plant's 150,000-a-year capacity run rate by the end of 2027.
- Checked against: [TechCrunch](https://techcrunch.com/2026/12/21/slate-auto-starts-production-of-its-low-cost-analog-ev-pickup-truck/) (secondary; X unreadable).
- Numbers: $24,950; ~$1.4B raised; 150,000/year by end of 2027 — all TechCrunch.
- Notes: **Do not use the Slate blog link** ([a-new-chapter](https://www.slate.auto/en/blog/a-new-chapter)): it is dated 12 Nov 2026 and describes pre-production, not the start of production. It does confirm the Warsaw, Indiana former RR Donnelley printing plant (1.4M sq ft). "Unpainted" is not in the sources read — leave it out.

### 15. Aurora Silicon beta claims Linux support for Apple M1–M6 Macs ✅ (company claim)
- Claim: Aurora Silicon, an open-source project "Built on Asahi Linux" and not affiliated with Apple, published "The Aurora Beta is here" on 22 Dec, describing "Linux for Apple silicon Macs, from M1 to M6 and the MacBook Neo". Installers set up Fedora, Arch Linux ARM, Debian and NixOS (plus an Ubuntu-based edition); Omarchy is the flagship distribution.
- Checked against: [Aurora Silicon](https://aurorasilicon.org/)
- Numbers: MacBook Neo (A18 Pro): 31 features working, 3 partial — Aurora Silicon.
- Notes: This verifies that the project *claims* support; there is no per-chip breakdown and no independent test. Write "says" / "claims". "Asahi has lagged on newer Apple chips" is not in the source — do not write it. Low importance; brief only if space.

## Dropped
- None ⛔.
- Removed sub-claims (do not use): the comentr.com "HN thread" and "Defense Access" complaint (#1); Nadella "creating a fire and selling the extinguisher" as his own claim (#7, it is a Dimon quote); "cut prompt injections by nearly 3x" (#8); hyper peak "in November" (#10); "unpainted" and the Slate blog link (#14); "Asahi has lagged" (#15); "fix needs a manual update" (#4).

## Note for the run log
- ⚠️ Haber Avcısı reported a suspicious instruction (banner addressed to AI scrapers) on a Codeberg commit page; the verifier did not open that page. No suspicious instructions were seen on the pages read for this file.
