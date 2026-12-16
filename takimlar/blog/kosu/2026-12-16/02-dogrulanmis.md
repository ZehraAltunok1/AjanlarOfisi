# Verified — 2026-12-16

Tally: ✅ 15 · 🟡 0 · ⛔ 0 (main claims; items 7, 9 and 15 carry TechCrunch-only 🟡 sub-claims). The 5 reserve items were not checked and must not be used.

## Publisher-limit check (kurallar: max 2 items per publisher per day)
TechCrunch is linked in candidates 1, 2, 3, 7, 8, 9, 10, 11. After checking, every one of them has a primary source that carries the main claim, so TechCrunch is optional everywhere. Claims that rest on TechCrunch alone: item 1 (Reuters-named agencies, Patent Office, 1,800 servers — but these were already published on Dec 14), item 8 (Instinct), item 11 (Tesla's rollout timing). Suggested: link TechCrunch in at most items 8 and 11; run all others on primary sources only. OpenAI is the primary source for items 5 and 9 (2 items — at the limit; fine).

## Deep Dive candidate
Decision models: Google's Gemini Decision 2 and Nvidia's Nemotron 3.5 Decision (items 6 + 7) — on the same day two large vendors shipped models that return probability scores for fixed options instead of generating text, one closed and cheap, one open-weight and small. Three primary sources (Google blog, NVIDIA developer blog, Hugging Face model card) carry every figure, and the topic is new to the blog (the other candidate cluster, AI-driven attacks, would repeat our Dec 14 NemesIIS Deep Dive).

Sourced background for the Deep Dive (use only this wording's meaning):
- Decision model (Google's description): you send an input plus fixed questions (yes/no, multiple-choice, rubric) and it returns a probability score for each option in one step, without generating text; it can answer hundreds of questions against one input ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/)).
- Nvidia's description: the model returns a probability for each option "without generating any text"; a fast mode reads the state once for all questions, an accurate mode reads the state together with each question ([NVIDIA](https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents/)).
- Gemini Decision 2 is the successor to Gemini Decision 1; existing users are told to switch the model code to `gemini-decision-2` (Google).
- Nemotron's base model is Nemotron-Labs-Diffusion-8B, governed by the NVIDIA Nemotron Open Model License; the decision model itself is under OpenMDW 1.1 ([Hugging Face](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16)).

## Verified items (by importance)

### 1. Allstate tells the SEC it now believes its November outage came from AI-driven cyberattacks ✅
- Claim: In a Form 8-K (Item 8.01) filed 2026-12-15, Allstate says that beginning November 18, 2026 it identified suspicious activity, activated incident response, engaged outside forensic experts, "took applications offline and suspended access to certain systems" (disrupting customer service, agent support and new business sales), and that these were what it "now believes were artificial intelligence-driven cyberattacks". Based on information currently available, it does not believe the incident has had, or is reasonably likely to have, a material impact on its financial condition or results. Full scope, nature and impact are not yet known; investigation ongoing; law enforcement notified.
- Checked against: [Allstate Form 8-K, SEC EDGAR](https://www.sec.gov/Archives/edgar/data/899051/000089905126000166/all-20261215.htm) (accession 0000899051-26-000166, filed 2026-12-15)
- Numbers: Nov 18, 2026 start date — 8-K.
- Notes:
  - Form type is **8-K, Item 8.01** (not a 10-Q). Use "SEC filing" or "8-K".
  - The filing says "believes" — keep the hedge. Do not write "admits" or "confirmed" (TechCrunch's headline says "finally admits"; the filing's verb is "believes").
  - The filing does not say whether customer data was accessed. Do not imply a breach of data.
  - The CEO "necessary" quote in 01 is not in the filing; not verified — do not use.
  - EDGAR full-text search did not index this filing yet (0 hits); found via EDGAR submissions list.

### 2. "AI-Hulud" worm spreads through coding-agent config files ✅
- Claim: AIR Security (10 Dec) calls AI Hulud "a new variant of the Shai-Hulud worm" that reuses that family's public code with its own operator, server and delivery method. It uses stolen GitHub tokens to commit agent configuration files (for Claude Code, Gemini CLI, Cursor, VS Code) into repositories victims already own; opening the folder in an AI agent or editor runs a roughly 7 MB loader that targets credentials (GitHub tokens, cloud and registry logins, SSH keys, browser data, wallets). It also creates a delivery GitHub Action and adds a step to victims' workflows.
- Checked against: [AIR Security](https://www.air.security/blog-posts/ai-hulud) (2026-12-10)
- Numbers: ~385 repositories across ~50 hijacked accounts (introduction) and "more than 400 repositories in about 50 accounts" by Dec 10 (later section) — both AIR; the report does not reconcile them. On the night of Dec 7: 345 repositories across 39 accounts in about 44 minutes — AIR.
- Notes: Give both counts with "AIR says"; do not pick one. Do not reproduce file names, hooks or workflow contents. AIR advice (for "Why it matters" only): review agent config changes, rotate credentials, avoid opening affected repos. TechCrunch (Dec 15) not needed.

### 3. OpenAI shows GPT-6 Cyber adapting an NGINX exploit at runtime ✅
- Claim: OpenAI (Dec 15) says an exploit built by GPT-6 Cyber against CVE-2026-123007 (an NGINX heap overflow) achieved code execution in every trial, while a conventional, hardcoded exploit consistently failed / stopped in every observed run on a heavily loaded Rocky Linux test server. Ikotas Labs, a Japanese security research firm, found the bug using Codex. F5 released fixes in NGINX Open Source 1.31.9 and 1.30.7. OpenAI advises defenders to add AI-assisted testing to vulnerability triage and to raise CVSS scores when evidence shows a flaw is more exploitable than its score reflects.
- Checked against: [OpenAI](https://openai.com/index/dynamic-weird-machine-programming/) (2026-12-15)
- Numbers: fixed versions 1.31.9 and 1.30.7 — OpenAI.
- Notes: The "HTTP/2" detail in 01 was not confirmed on the page read — do not use. The F5 fix is stated by OpenAI; F5's own advisory was not read (fine for the brief, write "OpenAI says F5 has fixed…" or "F5 has released fixes, according to OpenAI").

### 4. Researcher publishes unpatched iOS sandbox-escape chain "hotd0g" ✅ (as the researcher's claims)
- Claim: A GitHub repository (created 2026-12-11) publishes what its author calls an unpatched iOS sandbox escape. Per the README: a `siriactionsd` XPC method resolves caller-supplied bookmark data without the access check a sibling method applies, then a path traversal in `PhotosFileProvider` reaches app containers and Media (plus a similar route via LocalStorage to `/private/var/mobile/Library`), giving read/write to mobile-owned data under Containers, Media and Library. Not exposed per README: Keychain, TCC and live Health data.
- Checked against: [hotd0g README (GitHub)](https://github.com/lostfnm/hotd0g), [GitHub API repo metadata](https://api.github.com/repos/lostfnm/hotd0g) (created_at 2026-12-11T20:58:48Z)
- Numbers: iOS 15.0 through 27.3 (RC) — README (researcher's claim); reported to Apple 24 July 2026 — README (researcher's claim).
- Notes:
  - **Date resolved:** repo created and last pushed on 2026-12-11 (UTC). Write "published on December 11"; the HN age reflects a later front-page appearance.
  - Version range, Apple report date and "no progress" (the README says a "Fall 2026" fix estimate disappeared) are the researcher's claims; Apple's response was not found. Use "the researcher says".
  - The README says the author has not shared the exploit but at least two other people have it — researcher's claim; "publishes exploit code" in 01 is therefore imprecise: the README describes the chain; do not write "public exploit code" unless qualified.
  - Gridinsoft not needed.

### 5. Google releases Gemini Decision 2 ✅
- Claim: Google's Gemini Decision 2 (Dec 15), successor to Gemini Decision 1, returns probability scores for fixed yes/no, multiple-choice or rubric questions in one step instead of generating text; it takes text, images, audio, video and PDFs up to 256K tokens per request.
- Checked against: [Google blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/) (2026-12-15)
- Numbers: Artificial Analysis Decision Index 79, tying for the top spot — Google; $0.10 per 1M input tokens, $0 output — Google; 256K tokens — Google. No-cost tier in Google AI Studio for prototyping — Google.
- Notes: The index score is Google's statement; Artificial Analysis's own page was not read — write "Google says".

### 6. Nvidia releases Nemotron 3.5 Decision, its first decision model (8B, open weights) ✅
- Claim: NVIDIA calls it "The first decision model from NVIDIA", an open, customizable 8B model; weights on Hugging Face in BF16 and NVFP4; it returns a probability for each option without generating text. Released Dec 15 on Hugging Face and the NVIDIA API Catalog.
- Checked against: [NVIDIA developer blog](https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents/), [Hugging Face model card](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16)
- Numbers: median ~18 ms per decision on one NVIDIA RTX PRO 6000, on the Decision Index — NVIDIA blog (the model card names the hardware but gives no timing); 8.49B total parameters — model card ("8B" is the marketing size); license OpenMDW License Agreement 1.1 — model card ✅.
- Notes: "Scores options in one forward pass" (01) is not the source's wording — write "without generating text". NVFP4 recommended on Blackwell, BF16 on Hopper (model card).

### 7. UK CMA orders Meta to let rival AI agents keep operating on WhatsApp ✅
- Claim: On 14 December the CMA imposed interim measures requiring Meta to let other AI agents operate on WhatsApp "on the same terms as immediately before the CMA opened its investigation" (opened 9 December). No end date; the measures stay while the investigation continues and do not prejudge its outcome. The CMA cites "Meta's imminent threat to remove rival AI agents" and says Meta may already be blocking some.
- Checked against: [GOV.UK / CMA](https://www.gov.uk/government/news/cma-orders-meta-to-allow-rival-ai-agents-access-to-whatsapp) (2026-12-14)
- Numbers: investigation opened 9 December — CMA.
- Notes:
  - **Instinct** is not named by the CMA. TechCrunch only: Instinct's founder Noah Shinn said Meta restricted it from messaging users on WhatsApp; Instinct had to stop serving WhatsApp users after December 14 but says it remains on WhatsApp in Europe, Brazil and Turkey. 🟡 — "according to TechCrunch". Meta criticised the move (TechCrunch).
  - **"Second regulator" is wrong — do not use.** The European Commission did impose interim measures on Meta to preserve free WhatsApp access for rival AI assistants — [EC press release IP/26/1276](https://ec.europa.eu/commission/presscorner/detail/en/ip_26_1276) (title confirmed; PDF dated 9 June 2026) — but search snippets also mention Italy's competition authority imposing interim measures in December 2025 (not verified). Safe wording: "The European Commission imposed similar interim measures in June." No ordinal.

### 8. Go project sets rules for LLM-assisted contributions ✅
- Claim: The Go team (Dec 14) says contributors must self-review all contributions (code, commit messages, docs, bug reports) and be able to explain every changed line; AI tools cannot be listed as co-authors (only humans can accept accountability and sign the CLA); maintainers may close non-compliant contributions without review, and repeat violators may be banned. The project is exploring an `AGENTS.md` file to state expectations to LLMs, and is considering self-attestation for new contributors.
- Checked against: [Go blog](https://go.dev/blog/llm-era) (2026-12-14)
- Notes: Short quote available (≤15 words): "Accountability for contributions to Go rests with people, not AI or other tools."

### 9. EU member states back EU-wide recognition of Tesla's assisted-driving system ✅
- Claim: Germany's Federal Ministry of Transport (press release 118/2026, 15 Dec) says EU member states voted in the Technical Committee on Motor Vehicles (TCMV) for EU-wide recognition of an exemption permit for "Tesla Assisted Driving" (TAD), renamed from "Full Self-Driving (FSD) Supervised". The Dutch authority RDW granted the original provisional permit in April 2026 (Article 39, Regulation (EU) 2018/858). Next: the European Commission can adopt an implementing act letting RDW issue an EU-wide type approval; no date given.
- Checked against: [German Federal Ministry of Transport (BMV)](https://www.bmv.de/SharedDocs/DE/Pressemitteilungen/2026/118-bilger-wichtiger-schritt-fuer-die-mobilitaet-der-zukunft-in-europa.html) (German, 2026-12-15)
- Numbers: speed offset capped at 10 percent — BMV; RDW provisional permit April 2026 — BMV.
- Notes:
  - **Conditions (correct the 01 wording "speed limits"):** adjustable speed offset capped at 10%; driver confirms activation before each trip; extra confirmation/information for the "Contextual Max Speed" function; additional driver-monitoring measures. The ministry stresses it is a driver-assistance system; the driver stays responsible and traffic rules stay fully in force.
  - It is not yet a final approval: the Commission's implementing act is still to come. Write "voted to back" / "cleared the way", not "approved for sale".
  - Tesla's rollout timing ("once the European Commission publishes its approval") and "27 member countries voted" — TechCrunch only 🟡; vote count not in BMV release.

### 10. OpenAI launches Skydive, voice-driven computer use in the ChatGPT Mac app ✅
- Claim: Skydive (Dec 14) lets ChatGPT see the screen and click, type and navigate apps by voice or text in the ChatGPT desktop app on macOS; it can start acting before the user finishes talking. Rolling out to Pro (100/200/500) and Business Premium; not for Pro users in the EEA, UK and Switzerland for now (Business Premium seats can use it there); not in Plus or Business Standard. Windows "coming soon".
- Checked against: [OpenAI](https://openai.com/index/meet-skydive/), [OpenAI Help Center](https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac)
- Numbers: about 2 minutes per task versus 11 with existing ChatGPT computer use (GPT-6.1 Terra, Fast tier), on OSWorld 2.1, with similar accuracy — OpenAI; response time ~17× faster (Default) / ~26× (Fastest) — OpenAI; macOS 26 or later — Help Center.
- Notes: The 2 vs 11 minutes figure is a benchmark (OSWorld 2.1), not general use — say so. The EEA/UK/Switzerland exclusion applies to Pro, not to Business Premium (01 lumps them).

### 11. Claude can now build home-screen widgets on iOS and Android ✅
- Claim: Anthropic's changelog (dated **Dec 14**) says users can ask Claude in chat to create a personal Home Screen widget in the Claude app for iPhone, iPad and Android; beta; Pro, Max and Ultra plans; iOS/iPadOS 26.4+ and Android 12+. A widget can use a connector or websites; asking Claude counts toward usage limits.
- Checked against: [Claude changelog](https://claude.com/changelog/home-screen-widgets-from-claude), [Claude Help Center (iOS)](https://support.claude.com/en/articles/18999074-make-your-own-home-screen-widgets-with-claude-for-ios)
- Numbers: 30 requests per widget per day on each device — Help Center (iOS) ✅; then it shows "Daily limit reached".
- Notes: Date is Dec 14 per the changelog (01 says Dec 15). Each widget can use one connected app; some apps can't be used (most finance, health, fitness apps) — Help Center. The 30/day limit is confirmed on the iOS article only.

### 12. comma.ai releases openpilot 1.0 ✅
- Claim: comma says that in openpilot 1.0, for the first time, steering, acceleration and braking are all handled by a single driving model trained end-to-end on human driving, ten years after openpilot 0.1 alpha.
- Checked against: [comma.ai blog](https://blog.comma.ai/openpilot1.0/)
- Numbers: about 10 million minutes of human driving footage — comma; 335 supported cars from 26 brands — comma.
- Notes: The post shows no calendar date; do not give a release date.

### 13. TRM Labs: North Korea took 83% of crypto stolen in hacks in 2026 ✅
- Claim: TRM Labs (Dec 14) reports nearly $9 billion stolen in crypto hacks in 2026 through December 7, with North Korea-linked hackers taking $7.41 billion (83%), most of it from the $6.36 billion Binance theft that began on October 29.
- Checked against: [TRM Labs](https://www.trmlabs.com/resources/blog/a-record-year-for-crypto-hacks-with-nearly-usd-9-billion-stolen) (2026-12-14)
- Numbers: nearly $9B (through Dec 7); $7.41B / 83%; $6.36B Binance, October 2026 — all TRM.
- Notes: "Most of it from" Binance is arithmetic (6.36 of 7.41) consistent with TRM's figures; fine. UPI not needed.

### 14. AI-generated preprint claims a subexponential elliptic-curve discrete-log algorithm ✅ (as the authors' claims)
- Claim: A 37-page preprint (Version 1, dated 16 December 2026) claims worst-case time L_q[1/2, c] for elliptic-curve discrete logarithms (Theorem 1.1, with a Lean 4 proof the README says covers the complete machine) and L_q[1/2, √12] (Theorem 1.2, paper proof only). Kaiyi Zhang (Tsinghua University) set the research objective; OpenAI Codex contributed substantially to algorithm design, arguments, formalization, experiments and writing.
- Checked against: [Preprint repository (GitHub)](https://github.com/kzoacn/math/tree/main/preprints/Elliptic-Curve-Discrete-Logarithms-in-L-half-Time-December-16-2026)
- Numbers: 37 pages — README.
- Notes: The README says the preprint is "primarily AI-generated", that no part has been both checked and understood by a human, and that experiments are not a working implementation of the full algorithm; estimates are asymptotic. No mention of P-256 or secp256k1. Use "claims" throughout; no link to the Dec 14 P-256 item; no implication that current cryptography is broken.

### 15. Follow-up: InfraWatch details the NemesIIS intrusions on US government servers ✅ (mixed: TechCrunch/Reuters details 🟡, mostly already published)
- Claim (✅): InfraWatch (published 11 Dec) reports 81 US government servers with working web shells across 65 government entities, full system-level control on 31, with intrusions between **9 and 10 December**. Breakdown: federal agencies and courts 10 entities / 11 servers / 7 full control; state agencies 10 / 16 / 5; cities, counties, towns 45 / 54 / 19. It says the actor "highly likely" used ARTEX, an AI-based agentic offensive framework; the agent carried out at least 928 tasks in about 13 hours. Notes in the actor's register were "written partly in Chinese". Microsoft's record (MSRC API) still lists CVE-2026-142748 as a .NET Framework RCE, exploited "Yes".
- Claim (🟡, TechCrunch only, **already in our Dec 14 brief and Deep Dive**): Reuters-named agencies (NASA, National Park Service, Department of Energy), Patent Office "very limited" breach, 1,800 unpatched .gov servers (Anurag Sen), Artex described as open source.
- Checked against: [InfraWatch](https://infrawatch.com/blog/artex-us-government-servers-nemesiis) (2026-12-11), [MSRC API record](https://api.msrc.microsoft.com/sug/v2.0/en-US/vulnerability?$filter=cveNumber%20eq%20'CVE-2026-142748'), [TechCrunch](https://techcrunch.com/2026/12/14/a-fresh-wave-of-ai-led-hacks-hit-dozens-of-u-s-government-websites/)
- Numbers: 81 servers / 65 entities / 31 full control; 928 tasks in ~13 h — InfraWatch.
- Notes:
  - **Not much is new.** Our Dec 14 brief and Deep Dive already ran "at least 80 government systems", Artex, Chinese notes, NASA/NPS/DOE, Patent Office and 1,800 servers. The only new material is InfraWatch's own breakdown above. Ranked low for that reason; skip unless the brief needs it.
  - **Date conflict:** 01 says attacks were on 12–13 December; InfraWatch says 9–10 December; TechCrunch says "over the weekend". Use InfraWatch's dates or none.
  - InfraWatch names no agencies (categories only). SOCRadar page returned 403.
  - Product: ASP.NET / .NET Framework, nicknamed NemesIIS — not "IIS flaw".

## Dropped
- (none of the 15 candidates dropped)
- Reserve items (Oracle Q2 FY27, TRACE Act follow-up, Goodfire, Apple Group Purchases, FreeBSD 15.2) — not checked; enough items verified. Do not use without a separate check. TRACE Act was already dropped on Dec 14 as a repeat.

## Corrections for the Writer (Yazar için düzeltme listesi)
1. **Allstate (#1):** filing is an **8-K (Item 8.01)**, filed Dec 15. Keep "now believes"; do not write "admits/confirmed". No data-access claim. Do not use the CEO "necessary" quote (not verified).
2. **AI-Hulud (#2):** give both AIR counts (about 385 repos / ~50 accounts, and more than 400 by Dec 10) with "AIR says"; no file names or code.
3. **NGINX (#3):** do not write "HTTP/2" (not confirmed). Fixes 1.31.9 / 1.30.7 per OpenAI.
4. **hotd0g (#4):** published **Dec 11** (repo creation). Version range, Apple report date and "no progress" are the researcher's claims ("the researcher says"). Do not say "public exploit code" — the README describes the chain and says the author has not shared the exploit.
5. **Nemotron (#6):** license OpenMDW 1.1 ✅ (model card); 18 ms is a median on one RTX PRO 6000, per NVIDIA's blog; say "without generating text", not "one forward pass".
6. **CMA (#7):** **do not call the CMA the "second regulator"**; write "The European Commission imposed similar interim measures in June." Instinct only via TechCrunch ("according to TechCrunch").
7. **Tesla (#9):** member states **voted to back EU-wide recognition** in the TCMV; the Commission's implementing act is still pending — not "approved for sale across the EU". Conditions: speed offset capped at 10%, activation confirmed each trip, extra driver monitoring (not "speed limits"). Tesla's rollout timing and "27 countries" are TechCrunch only.
8. **Skydive (#10):** 2 vs 11 minutes is on the OSWorld 2.1 benchmark; EEA/UK/Switzerland exclusion applies to Pro users only.
9. **Claude widgets (#11):** changelog date is **Dec 14**, not Dec 15. 30 requests per widget per day per device ✅.
10. **comma (#12):** no release date on the page; do not give one.
11. **ECDLP preprint (#14):** "claims" language throughout; no link to the Dec 14 P-256 item.
12. **NemesIIS (#15):** attacks on **9–10 December** per InfraWatch (not 12–13). Artex/agencies/80/1,800 were already published Dec 14 — not new. Product is .NET Framework (ASP.NET), not IIS.
13. **Publisher limit:** TechCrunch link in at most 2 items (suggested: #7 CMA and #9 Tesla, only if the TechCrunch-only parts are used).

⚠️ Suspicious instructions: none seen on the pages read.
