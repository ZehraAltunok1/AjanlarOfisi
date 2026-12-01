# Verified — 2026-12-01

Pages read: 23 fetches + 5 web searches = 28 (cap 30). 1 fetch failed (x.com → HTTP 402).

## Deep Dive candidate
**Two labs ask to "pace the frontier" on the same day (items #1 + #4)** — Anthropic and OpenAI both published pacing proposals on 30 Nov, and both primary texts were read in full, so the article can rest on ✅ material. The contrast writes itself: Amodei asks for binding law (mandatory testing, embedded evaluators, a 60–90 day "speed limit") and backs it with a concrete delay, while OpenAI proposes capability thresholds measured by "perplexity" and leaves the enforcement question to "society".
(Runner-up: #2, the AI-found quantum attack on module lattices — strong, primary sources read, but harder to explain in 700–1100 words.)

## Verified items (by importance)

### 1. Anthropic delays its next frontier pretraining run; Amodei calls for laws to pace AI ✅
- Claim: Amodei's essay proposes legislative principles: risk assessments at the start of training / internal deployment of each new frontier model plus public disclosure of serious incidents; mandatory testing by government agencies or licensed third parties (biology, cyber, loss of control, national security), with power to block releases; embedded evaluators with "roughly employee-like access"; a waiting period "perhaps 60 to 90 days initially" before a much more capable model may be used to improve future frontier models (an agency could extend it); and blocking models past capability thresholds without matching safety/security gains. Anthropic has delayed pretraining of its next model by at least six weeks (November → January), says the delay is proactive (not due to an incident), and is running a voluntary 14-day experiment: no capabilities research with a newly trained frontier-advancing model for its first 14 days (safety work still allowed).
- Checked against: [Dario Amodei — We Must Pace the Frontier, Part 2](https://darioamodei.com/post/we-must-pace-the-frontier-part-2); date from [TechCrunch](https://techcrunch.com/2026/11/30/anthropic-delays-its-next-ai-model-as-amodei-calls-for-laws-to-slow-the-frontier/) (30 Nov 2026, 07:59 PST)
- Numbers: 6+ weeks delay — essay · 60–90 days — essay · 14 days — essay · staff: "dozens" already moved in recent months, "over 100 more" now being moved — essay
- Notes: Essay page only says "November 2026"; use 30 Nov from TechCrunch. **Staff wording: use the essay** ("dozens moved, over 100 more being moved"); TechCrunch's "more than 100" is a simplification. TechCrunch adds that smaller internal R&D continues — 🟡, attribute if used.

### 2. Anthropic's AI-found results include a "galactic" quantum attack on module lattices; CIRG says ML-KEM/ML-DSA stay safe ✅
- Claim: Anthropic published a Lean 4 formalization of four papers on lattice problems; the repo says the results were discovered by an internal research Claude model and formalized by AI models. Paper 1 gives quasi-polynomial ("galactic") quantum algorithms for module lattices, e.g. solving search Module-LWE for fixed rank. CIRG (assessment dated 30 Nov; results shared with members 16 Nov) says the attack affects some Ring-LWE/Module-LWE variants, costs far more than existing (already impractical) attacks, and matters asymptotically when ring degree n grows; ML-KEM/ML-DSA fix n = 256 and scale rank k instead, so it does not directly apply. No improvement to classical attacks or to quantum attacks on unstructured lattices. CIRG recommends: continue the PQC transition, use the highest security level, hybrids, crypto-agility, standardize more diverse schemes, and have AI labs share findings (including failed attacks).
- Checked against: [Anthropic formal-math repo — lattices](https://github.com/anthropics/formal-math/tree/main/lattices), [CIRG statement](https://cirg.org/statements/1/)
- Numbers: 4 papers — repo · running time n^poly(k)·log n (n^O(log n) for fixed k) — CIRG · ML-KEM/ML-DSA n = 256 — CIRG · 16 Nov / 30 Nov dates — CIRG
- Notes: The repo itself says the algorithms are "not practical" for ML-KEM/ML-DSA parameter sets. The repo names Module-LWE; "Ring-LWE" comes from CIRG — attribute it. The repo gives no publication date. Do not write "breaks post-quantum crypto". Repo is marked unmaintained research artifact.

### 3. Follow-up: Canada and the UK take services offline after attacks; Canada says AI-enabled tools appear to be involved ✅ (UK AI attribution 🟡)
- Claim (Canada, ✅): On 30 Nov the Office of the CIO said malicious activity "appears to be the result of malicious cyber threat actors using AI-enabled tools" and that the government may temporarily take some public-facing pages and services offline while patches are applied. Global Affairs Canada's minister said its NEXCOL system (New Export Controls Online) was breached, GAC learned of it on 25 Nov, took it offline and fully restored it on 28 Nov.
- Claim (UK): DWP online services are unavailable after what DWP confirms was a cyber-attack ("not accidental"; "an attempt to gain unauthorised access"); benefit and pension payments continue, some new online claims are blocked (✅). The AI attribution is 🟡: per TechCrunch, Prime Minister Andy Burnham told a parliamentary oversight committee the activity "does indicate" an AI-enabled attack. The DWP page does not mention AI.
- Checked against: [Government of Canada — OCIO statement](https://www.canada.ca/en/treasury-board-secretariat/news/2026/11/statement-from-the-office-of-the-chief-information-officer-of-the-government-of-canada-on-cyber-threat-activity.html), [Global Affairs Canada — Minister statement](https://www.canada.ca/en/global-affairs/news/2026/11/statement-by-minister-of-foreign-affairs-on-cyber-security-breach.html), [GOV.UK — DWP](https://www.gov.uk/government/news/temporary-disruption-to-some-dwp-online-services); secondary [TechCrunch (UK)](https://techcrunch.com/2026/11/30/uk-says-cyberattack-on-welfare-department-was-ai-enabled/)
- Numbers: 25 Nov discovery, 28 Nov restore — GAC · DWP page first published 27 Nov, updated 29 Nov — GOV.UK
- Notes: Canada says "appears" — keep that hedge. The OCIO statement names **no departments**; "several federal departments" is not supported — drop it. "Export-permit system" is not in the source; say "its export-controls system (NEXCOL)". UK: Burnham spoke to "a parliamentary oversight committee", not "told Parliament". Avoid "first governments to attribute…" (unverified).

### 4. OpenAI's Altman and Brockman propose "evolving limits" on superintelligence ✅
- Claim: Post by Sam Altman, Greg Brockman and OpenAI (30 Nov) proposes limits on how far superintelligence exceeds people that loosen as safety/alignment confidence grows, and evidence of safeguards before passing each capability threshold (first threshold focused on monitorability). It calls perplexity its closest proxy for "model IQ", says it will publish its perplexity progress over time, states "We would rather never build superintelligence than build it in a way that surrenders humanity's control over its own future", and says OpenAI paused training and evaluation of its most capable models in September for safety and security work.
- Checked against: [OpenAI — People must remain in control of the future](https://openai.com/index/people-must-remain-in-control-of-the-future/)
- Numbers: none
- Notes: No specific government role is assigned; standards are framed as developer work and a question "society must answer". "Hours after Amodei" is from TechCrunch's timestamps (🟡) — fine as "the same day".

### 5. Amazon releases Ergo, an open-weight model for coding and agents ✅
- Claim: Amazon's model card describes Ergo as a frontier open-weights model for software engineering and agentic workflows, released 1 Dec 2026: mixture-of-experts, 1.1T total / 55B active parameters, 1M-token context, day-one SGLang and vLLM support, also on Amazon Bedrock. 400+ output tokens/s on Bedrock; a Turbo mode at 2,200 tokens/s is in limited preview (pricing TBA). License: "Amazon Ergo Open-Weights License" — free, allows commercial use, fine-tuning and redistribution subject to an acceptable-use policy.
- Checked against: [Hugging Face — Amazon-FMR/Ergo model card](https://huggingface.co/Amazon-FMR/Ergo), [HF collection](https://huggingface.co/collections/Amazon-FMR/amazon-ergo); secondary [TechCrunch](https://techcrunch.com/2026/12/01/amazon-releases-its-first-open-weight-model-ergo-to-protect-enterprise-exhaust/)
- Numbers: 1.1T total / 55B active — model card · 1M context — model card · 400+ tok/s, 2,200 tok/s Turbo — model card (TechCrunch attributes Turbo figure to AWS VP Ron Diamant; Trainium3 link is TechCrunch's, 🟡)
- Notes: **Size discrepancy resolved:** use "1.1 trillion total parameters (55B active)"; the HF "598B" label is a Hub metadata figure for the packed MXFP4 default repo and is not explained by Amazon — don't use it. License is custom with use restrictions → say **"open-weight"**, never "open-source". "First" is TechCrunch's phrasing ("first internally developed open-weight model") — 🟡, attribute or drop. No separate Amazon press release found; the model card is the primary source.

### 6. Google DeepMind releases CellGemma, an open model that predicts how cells respond to treatments ✅
- Claim: Built on Gemma 4 E4B, trained on 564M+ cell states, predicts responses to drugs, cytokines, CRISPR perturbations and real-world patient tumor treatments; the only model in Google's study to beat the population average on all 32 benchmark evaluations; in thyroid cancer cell lines, drugs it suggested raised GPNMB levels so that GPNMB CAR-T cells could eliminate tumor cells they otherwise couldn't. Apache 2.0, runs on a single workstation GPU.
- Checked against: [Google Blog — CellGemma](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/)
- Numbers: 564M+ cell states · 32/32 evaluations · "nearly 50% more true biological signal" than a simple average · ~1/6 the size of last year's 27B model — all Google blog
- Notes: Lab cell-line results, not patients — say so. HF model page not read. Benchmark claims are Google's own.

### 7. OpenAI and AWS expand partnership at re:Invent, with cyber-defense models on Bedrock ✅
- Claim: Eligible AWS customers get GPT-6 Cyber via "Daybreak Red" and GPT-6 Sol/Luna via "Daybreak Blue" (GPT-6.2 Cyber "coming soon" to Bedrock); integration with AWS Continuum, which uses a customer's AWS environment evidence to confirm which vulnerabilities are exploitable; up to $25M in OpenAI-funded AWS credits, $50K per eligible essential-services customer, expiring 31 Mar 2027; Codex on Bedrock; Bedrock Managed Agents for OpenAI in public preview.
- Checked against: [OpenAI — OpenAI and AWS expand partnership at re:Invent](https://openai.com/index/openai-aws-reinvent-2026/)
- Numbers: $25M total, $50K per customer, expiry 31 Mar 2027 — OpenAI
- Notes: Write "Daybreak Red / Blue", not just "Daybreak".

### 8. Astral ships ty 1.0, a Rust-based Python type checker ✅
- Claim: Astral recommends ty "for production use, for all users"; 1.0 adds a novel generics solver, bidirectional inference, built-in Pydantic/Django/pytest/attrs support and `ty check --fix`. ty is "the default and most widely-deployed type checker at OpenAI"; OpenAI's migration cut median check time 24x and peak memory 73%.
- Checked against: [Astral blog — ty 1.0](https://astral.sh/blog/ty-1.0)
- Numbers: 24x median, −73% peak memory — Astral (vendor's own figures, from OpenAI's internal migration)
- Notes: The "Rust-based" detail was not re-checked on this page; it is well-established for Astral tools but treat it as background, not a sourced claim, or omit.

### 9. GitHub: private vulnerability reports up 8.4x, untriaged backlog at 40,440 ✅
- Claim: 85,520 private vulnerability reports Jan–Aug 2026 vs 10,147 in all of 2025 (8.4x); 40,440 (37.6%) untriaged at end of August; 1,891,639 eligible public repos had the feature enabled at end of August.
- Checked against: [GitHub Blog](https://blog.github.com/security/vulnerability-research/private-vulnerability-reporting-is-reshaping-open-source-security-on-github/) (30 Nov)
- Numbers: all above — GitHub
- Notes: "1.9M+" is OK ("more than 1.90 million" as of 3 Sep), but these are *eligible* repos active in the last six months. **GitHub does not measure the AI-assisted share** — do not say the surge is AI-driven; at most "comes as AI tools make bug-hunting faster" framed as context, or drop.

### 10. Meta lists IRL, an app for finding local events ✅
- Claim: App Store listing by Meta Platforms, Inc. for "IRL: Discover local events" — aggregates local events (live music, markets, trivia), lets users see what friends are interested in, filter, share and plan; expected 27 Apr 2027; free.
- Checked against: [App Store listing](https://apps.apple.com/us/app/irl-discover-local-events/id6795373936); secondary [TechCrunch](https://techcrunch.com/2026/12/01/metas-next-social-app-irl-is-designed-to-get-people-offline/)
- Numbers: 27 Apr 2027 — App Store ("Expected")
- Notes: "Gen Z–oriented" and "alternative to Facebook Events" framing is TechCrunch's — 🟡, attribute or drop.

### 11. Follow-up: Huang defends selling limited chips to China ahead of closed-door congressional session 🟡
- Claim: Per TechCrunch, Huang's five-page written statement argued restricting US suppliers would give Huawei "a protected home market"; he said Nvidia complied with export laws, didn't knowingly sell to diverters, and to his knowledge Megaspeed did not divert chips.
- Checked against: [TechCrunch](https://techcrunch.com/2026/12/01/huang-defends-china-chip-strategy-denies-national-security-violations/) only — written statement not found on committee sites.
- Notes: Use "reportedly"/"according to TechCrunch". Search results describe the session as transcribed closed-door interviews (Axios, via search snippet) rather than a hearing — say "closed-door session". A search snippet also reports Huang resigned as Nvidia CEO on 12 Nov (unverified here) — **do not give him a title**; write "Jensen Huang". The "new Nvidia chip controls with tracking on 30 Nov" sub-claim is ⛔ (see Dropped).

### 12. Google fixes Authenticator iOS bug that locked some users out 🟡
- Claim: Per TechCrunch citing Google's X post: v5.2.2 hit a "small set" of iOS 27 users, rollout halted, v5.2.3 fixes it, codes remain intact; number affected not disclosed.
- Checked against: [TechCrunch](https://techcrunch.com/2026/12/01/google-fixes-authenticator-bug-that-locked-iphone-users-out-of-their-accounts/); Google's [X post](https://x.com/NewsFromGoogle/status/2127620422330126639) returned HTTP 402 (not readable).
- Notes: "Crashed on launch" isn't confirmed — TechCrunch says Google didn't describe the bug. Say "a bug that locked some iPhone users out".

### 13. Researcher reports 19 fake "Meta Ads Manager" apps that passed App Store review 🟡
- Claim: Hussein Saleh says 19 apps (released 18–30 Nov, separate developer accounts) showed reviewers a decoy, then a server-side switch enabled a fake Meta login that opens the real facebook.com in an in-app browser to read session cookies (bypassing 2FA); two held Apple's paid search-ad slot for "ads manager" on 30 Nov and 1 Dec; all 19 live on 1 Dec.
- Checked against: [Hussein Saleh — investigation](https://husseinsaleh.com/2026/12/01/fake-meta-ads-manager-apps-pass-app-store-review-apple-ads/) (single independent author)
- Numbers: 19 apps; 3 analyzed in depth — author
- Notes: No Apple response to the 2026 apps. Use "a security researcher says/reports". Don't name the apps as malware definitively beyond what he reports.

### 14. Colossal announces two more engineered "dire wolf" cubs 🟡
- Claim: Per TechCrunch's interview with CEO Ben Lamm: Baer (born early Sept) and Ghost (born late Oct) come from a different donor cell line than Romulus, Remus and Khaleesi; edited gray-wolf cells, cloning, dog surrogates.
- Checked against: [TechCrunch](https://techcrunch.com/2026/12/01/colossal-biosciences-unveils-two-new-dire-wolf-cubs-as-part-of-its-de-extinction-project/) only; Colossal's news page newest item is 13 Nov, no announcement.
- Notes: Keep quotes around "dire wolf"; scientists dispute the label. Low priority.

## Dropped
- **Nvidia "new chip controls incl. tracking requirements announced 30 Nov"** (sub-claim of #11) ⛔ — TechCrunch gives no detail, only a link to another TechCrunch piece; no primary Nvidia announcement found; search found only a 6 Nov report on monitoring for Southeast Asian cloud partners and a 17 Nov board committee, neither dated 30 Nov. Must not appear in the brief.
- **"Several federal departments breached" (Canada, #3)** ⛔ — not in the OCIO statement, which names no departments.
- **"Export-permit system" wording (#3)** — not ⛔ as a fact, but unsupported phrasing; use "export-controls system (NEXCOL)".

## Corrections for the Yazar
1. #1 staff: "dozens moved, over 100 more being moved" (essay), not "100+ moved".
2. #2 don't say the attack breaks PQC; say ML-KEM/ML-DSA are not directly affected per CIRG; "Ring-LWE" attributed to CIRG.
3. #3 drop "several departments" and "told Parliament"; UK AI attribution 🟡 "according to TechCrunch, PM Andy Burnham said…"; keep Canada's "appears".
4. #5 Ergo: "1.1T total / 55B active", "open-weight" (custom license), not "open-source"; drop 598B; "first" only attributed to TechCrunch.
5. #9 don't claim the report surge is AI-driven — GitHub doesn't measure that.
6. #11 no CEO title for Huang; "closed-door session"; nothing about 30 Nov tracking controls.
7. #12 not "crashed on launch" — Google didn't describe the bug.
8. Publisher cap: TechCrunch is the only source for #11, #12, #14 — at most 2 TechCrunch-sourced items per day (kurallar.md). Suggest dropping #14 (lowest importance) from the brief.
9. Source lines: #3 is ✅ (Canada primaries) with UK AI claim in "according to" language; #10 ✅ via App Store; #11–#14 · 🟡.

⚠️ No suspicious instructions encountered in pages read this run (Cloudflare page flagged by Haber Avcısı was not re-read).

Ders: TechCrunch'ın kendi iç linklerine dayanan alt iddialar (ör. "30 Kas Nvidia tracking") birincil kaynak taşımıyor; x.com 402 veriyor, X'teki şirket açıklamaları için ikincil kaynağa düşmek gerekiyor — bütçe harcama.
