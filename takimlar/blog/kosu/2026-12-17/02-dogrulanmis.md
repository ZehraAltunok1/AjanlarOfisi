# Verified — 2026-12-17

Tally: ✅ 13 · 🟡 2 · ⛔ 0 (main claims). Sub-claims marked 🟡 or "do not use" are listed under each item. The 6 reserve items were not checked and must not be used.

## Publisher-limit check (kurallar: max 2 items per publisher per day)
- TechCrunch is linked in candidates #2, #5, #6, #11, #14, #15. After checking, #2 (Google blog), #11 (TRM Labs), #14 (Meta Newsroom) and #15 (Cyera press release) all have a primary source for the main claim, so TechCrunch is **not needed** there.
- Items that rest on TechCrunch alone: **#5 and #6** (the state AG lawsuit and the researchers' sworn statements). The official AG pages exist (riag.ri.gov, nmdoj.gov press-release titles appeared in search) but returned 403 and could not be read. Suggested: **merge #5 and #6 into one brief item** and link TechCrunch there (1–2 TechCrunch links in total; within the limit). Cyera's "June" date for the earlier valuation is TechCrunch-only (see #15).
- Google blog: #2, #8 (2 — at the limit, fine). Anthropic: #9, #10 (2 — at the limit, fine).

## Deep Dive candidate
Canada's Lawful Access Act (Bill C-22) becomes law (#3) — a new government-access framework for internet, messaging and device services in a G7 country, with the technical obligations still to be written in regulations and a VPN provider already saying it will leave. It has three readable primary sources (Public Safety Canada release, LEGISinfo, the bill text on parl.ca) plus Windscribe's own statement, and the topic is new to the blog (Dirty Wrap, the other strong option, would repeat the "old Linux kernel bug" Deep Dive of Dec 8).

Sourced background for the Deep Dive (use only this wording's meaning):
- Official title: "An Act respecting lawful access"; short name Lawful Access Act, 2026; Royal Assent Wednesday 16 December 2026; Statutes of Canada 2026, c. 34 ([LEGISinfo](https://www.parl.ca/legisinfo/en/bill/45-1/c-22)).
- Legislative path: third reading in the House of Commons on 18 June 2026; in the Senate on 3 December 2026; on 14 December the Senate did not insist on its amendments (LEGISinfo).
- The Act amends the Criminal Code and the CSIS Act and creates the Supporting Authorized Access to Information Act (SAAIA) ([Public Safety Canada](https://www.canada.ca/en/public-safety-canada/news/2026/12/lawful-access-legislation-to-keep-canadians-safe-receives-royal-assent.html)).
- Confirmation of service demand: police and CSIS can lawfully determine whether a service provider may hold information relevant to an investigation (Public Safety Canada).
- Subscriber information production order: after judicial authorization, law enforcement can obtain defined subscriber details such as name, phone number, address and email linked to an account (Public Safety Canada).
- "Core providers": electronic service providers designated as core providers must develop and maintain technical capabilities to provide information they are legally authorized to obtain; regulations will identify classes of core providers and set baseline obligations (Public Safety Canada).
- Safeguards stated by the government: protects end-to-end encryption, lets providers refuse capabilities that would create a systemic vulnerability, creates a Technical Advisory Committee; ministerial orders reviewed by the Intelligence Commissioner; oversight involves NSIRA and NSICOP (Public Safety Canada). These are the government's descriptions — attribute them.
- Next step: Public Safety Canada says it will consult federal partners, industry, law enforcement and privacy advocates on the regulations; no dates given.
- Coming into force: the **House-passed text** (third reading, 18 June 2026) says Part 1, other than section 39, comes into force on the 180th day after Royal Assent (s. 40), and Part 2 on a day fixed by order of the Governor in Council (s. 47) ([bill text, third reading](https://www.parl.ca/DocumentViewer/en/45-1/bill/C-22/third-reading)). The Royal Assent version was not readable (404) and the Senate amendment stage came after that text — so write "under the version passed by the House of Commons" or leave it out. Do not compute a calendar date.
- Windscribe (16 Dec): says it will move its headquarters out of Canada, destination not yet named, no dates; says C-22 lets the government force it to store up to 6 months of user metadata and stay silent about it; also says these provisions will not take effect for a while and would need a government order or new regulations first; says its service and no-logs policy stay the same ([Windscribe](https://windscribe.com/blog/windscribe-is-leaving-canada/)). All Windscribe's claims — attribute.

## Verified items (by importance)

### 1. "Dirty Wrap": Linux privilege escalation present in kernels since v4.20 ✅
- Claim: CVE-2026-145930 ("Dirty Wrap"), a bug in the kernel's TLS module (kTLS, `net/tls/tls_sw.c`), lets an unprivileged local user modify the page cache of a file they can only read, and so escalate to root. Introduced in v4.20 (2018-12-23), fixed in v7.4-rc6 (2026-12-06); fixes shipped for stable 6.1.195, 6.6.165, 6.12.122, 6.18.68 and 7.3.9 on 2026-12-14.
- Checked against: [oss-sec post](https://seclists.org/oss-sec/2026/q4/1214) (16 Dec 2026, 12:22 −0500), [CVE record (MITRE API)](https://cveawg.mitre.org/api/cve/CVE-2026-145930) (published 2026-12-16, CNA: Linux)
- Numbers: v4.20 / Dec 2018 introduction, fixed versions above — oss-sec + CVE record agree.
- Notes:
  - **Distros:** the post says the exploit worked on "the 6 major distros" in default configs but names only three in the text: **Ubuntu 22.04, Ubuntu 24.04 and SLES 16.1 (on AWS)**; the other three are in a linked list not read. Write "six major distributions, including Ubuntu 22.04 and 24.04 and SLES 16.1, according to the researcher". Do not invent the other three.
  - **RHEL 8.10:** the post says its 4.18 kernel has the vulnerable code backported and the exploit works on it — researcher's claim, attribute.
  - **Containers:** the author's wording is a range: at most container → host root, at least lateral movement between containers (for the three named systems, where the module is loaded at boot/login). Do not write flatly "escapes containers to host root"; write "can reach host root from a container in some setups, the researcher says" or give the range.
  - Researcher: posted to oss-sec by the discoverer (name on the list post; not needed in the brief).

### 2. Google launches Gemini Titanium, a frontier model for cyber defense ✅
- Claim: Google DeepMind (16 Dec) introduced Gemini Titanium, "our frontier cybersecurity model", built for seven areas: vulnerability discovery, exploitation, penetration testing, patching, malware reverse engineering, assisting security operations and AI red teaming. Access is through **Fairwind Beacon**, a more tightly governed tier of Google's Fairwind Program that requires additional vetting.
- Checked against: [Google blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/) (2026-12-16)
- Numbers: $6 per million input tokens / $30 per million output tokens — Google. 92.2% pass@1 on SEC-bench Pro — Google's own result. "More than 100 zero-days on critical systems" found by **five** leading researchers/groups who tested it for **48 hours**; findings going through responsible disclosure — Google.
- Notes:
  - Named Fairwind Beacon partners: Armadin, Chainguard, CrowdStrike, Fortinet, Menlo Security, Palo Alto Networks, SentinelOne, Snowflake, Zscaler (CrowdStrike / Palo Alto / Zscaler as in 01 are correct, just a subset).
  - Benchmark and zero-day numbers are Google's statements: write "Google says".
  - **Do not write "second" / "first"** (lab in a week, dedicated cyber model, etc.) — Google makes no such claim. Context with the Dec 16 GPT-6 Cyber item is allowed only as "OpenAI's GPT-6 Cyber (covered Dec 16)" without ranking.
  - TechCrunch not needed.

### 3. Canada's Lawful Access Act (Bill C-22) becomes law; Windscribe says it will move out ✅
- Claim: Bill C-22 received Royal Assent on 16 December 2026 (Statutes of Canada 2026, c. 34). It gives police and CSIS a "confirmation of service" demand, adds a subscriber-information production order that requires judicial authorization, and requires designated "core providers" to build technical capabilities to be set in later regulations. Windscribe said the same day it will move its headquarters out of Canada.
- Checked against: [LEGISinfo C-22](https://www.parl.ca/legisinfo/en/bill/45-1/c-22), [Public Safety Canada](https://www.canada.ca/en/public-safety-canada/news/2026/12/lawful-access-legislation-to-keep-canadians-safe-receives-royal-assent.html), [Windscribe](https://windscribe.com/blog/windscribe-is-leaving-canada/), [bill text, House third reading](https://www.parl.ca/DocumentViewer/en/45-1/bill/C-22/third-reading)
- Numbers: 16 Dec 2026 Royal Assent, c. 34 — LEGISinfo. "Up to 6 months" of metadata — Windscribe's claim. 180 days (Part 1) — House-passed text only (see Deep Dive background).
- Notes:
  - **Coming into force:** neither the government release nor LEGISinfo gives a date. Do not write "in force in 180 days" as fact; if used, "under the version passed by the House of Commons, most of Part 1 takes effect 180 days after Royal Assent". No calendar date.
  - **Judicial authorization:** the subscriber-information order requires judicial authorization (government release). The HN/CCLA view ("no judicial approval, secret") is an advocacy opinion not verified here — do not mix with the official description; do not use.
  - Windscribe has not named its new location or a date; its "6 months" and "stay silent" points are its own reading of the law — attribute. Windscribe also says the relevant provisions will not apply to it until an order or regulations.

### 4. Redis discloses breach of its development systems via malicious GitHub workflows ✅
- Claim: Redis says that on 14 December an attacker used compromised GitHub tokens to add malicious workflows to public and internal Redis repositories, exposing a limited number of credentials, and retrieved 8.4 MB of backup data from 26 entry-level databases (purchased through third-party services, in Redis-managed storage). No confirmed tampering with Redis packages or container images in the logs reviewed; review continuing. Redis replaced its open-source signing key with separate APT and RPM keys and re-signed packages.redis.io; users must remove the old key and configure the new one.
- Checked against: [Redis blog](https://redis.io/blog/security-incident-redis-development-systems-122026/) (original 2026-12-16 16:14 UTC; update 18:00 UTC)
- Numbers: 8.4 MB, 26 databases, GitHub Actions disabled across 208 repositories in the incident inventory (confirmed by 15 Dec), 9 public repositories with malicious workflow files — Redis.
- Notes:
  - The chain started 13 Dec: the attacker accessed a service Redis uses to manage software test results and read stored credentials with a compromised access key; on 14 Dec ran unauthorized code via GitHub Actions — Redis.
  - Official Redis client libraries were not affected — Redis.
  - "Rotated its APT/RPM signing keys" is fine as "replaced its signing key and created separate APT and RPM keys". Do not say packages were tampered with; Redis says no confirmed tampering "to date".
  - Affected customers were contacted directly; exposure limited to that entry-level tier — Redis.

### 5. Four state attorneys general sue frontier AI developers using existing law 🟡
- Claim: A bipartisan group of four AGs (Rhode Island – Peter Neronha, New Mexico – Raúl Torrez, New Hampshire – John Formella, Kentucky) filed suit on 16 December against Alphabet, Anthropic, Google, OpenAI, Meta, SpaceX, Alibaba, DeepSeek, Moonshot AI and Z.ai, using public nuisance, negligence and "abnormally dangerous activity" claims plus COPPA, according to TechCrunch.
- Checked against: [TechCrunch](https://techcrunch.com/2026/12/16/state-ags-say-they-dont-need-new-laws-to-rein-in-frontier-ai/) (2026-12-16). Primary attempts: riag.ri.gov/ai, the Rhode Island AG press release and the New Mexico DOJ press release all returned **403**; their titles (e.g. "Attorney General Neronha, bipartisan coalition sue AI companies seeking independent safety oversight and halt to unsafe development") appear in search results only.
- Numbers (TechCrunch only): at least 10% of computing power to safety research; capability R&D capped at no more than 10%.
- Notes:
  - Requested remedies per TechCrunch: halt development/release of new high-risk AI until safety is independently verified; court-approved, company-funded evaluators; disclosure of safety incidents; the 10% figures above; restrictions would lapse if comparable federal protections are enacted. All "according to TechCrunch" / "the AGs ask".
  - Court: TechCrunch says only "a federal judge". A search summary says U.S. District Court for the District of Rhode Island, that the AGs also filed an expedited preliminary-injunction motion backed by 16 declarations, and seek no financial penalties — **search summary only, not verified; do not use**.
  - Anthropic (spokesperson, per TechCrunch): agrees independent evaluation should be required by law, disagrees with the lawsuit's claims. Other companies: no responses reported.
  - All complaint contents are allegations.

### 6. Former OpenAI and Anthropic researchers file sworn statements alleging safety shortcuts 🟡 (Sharma part ✅ as his own claim)
- Claim: In the same AG lawsuit, four former researchers — Mrinank Sharma (ex-Anthropic), Jasmine Wang (ex-OpenAI), Tomek Korbak (ex-OpenAI), Jeffrey Wu (OpenAI 2018–2024, Anthropic 2024–May 2026) — filed sworn statements, according to TechCrunch. Wang alleges OpenAI launch teams approved their own safety cases; Sharma alleges Anthropic narrowed its security requirements shortly before the Claude Opus 4 launch.
- Checked against: [TechCrunch](https://techcrunch.com/2026/12/16/former-ai-researchers-allege-openai-and-anthropic-bent-safety-standards-to-stay-competitive/); [Mrinank Sharma's post](https://mrinank.substack.com/p/why-i-believe-anthropic-is-not-trustworthy) (16 Dec, primary for his own claims). The Google Drive declarations folder was not opened.
- Numbers: "about eight days" before release (Sharma's post) / "a little over a week" (TechCrunch); Claude Opus 4 launch May 2025 (TechCrunch).
- Notes:
  - Sharma's post (his claims): he says he gave a sworn statement in November in a lawsuit against Anthropic (he says he was "compelled" to); that ASL-3 security requirements were changed about eight days before the Opus 4 release, narrowing insider-threat protection and excluding sophisticated and state-compromised insiders; that deployment decisions were made on "vibes". Use "alleges / says".
  - Wang, Korbak, Wu allegations and the Mia Glaese references are **TechCrunch only** — "according to TechCrunch"; avoid naming Glaese in the brief (an individual named only in allegations reported by one outlet).
  - Responses (TechCrunch): Anthropic pointed to an earlier statement and did not address the sworn statements; OpenAI had not responded at publication.
  - Suggest merging with #5 in the brief.

### 7. Micron and Apple agree on US-made LPDDR5X memory for Apple's modems ✅
- Claim: Apple will buy memory from Micron's Manassas, Virginia fab for its in-house 5G cellular modems; Micron will expand capacity there; the release calls it "the first production of LPDDR5X in the United States". Production expected to start in 2028 and continue beyond 2030.
- Checked against: [Apple Newsroom](https://www.apple.com/newsroom/2026/12/micron-and-apple-expand-partnership-with-american-made-memory/) (2026-12-16)
- Numbers: about $8.5 billion Apple commitment for memory purchases; more than $1 billion Micron investment in Manassas; over $3.5 billion total Micron Virginia investment over several years; part of Apple's $600 billion US commitment — Apple.
- Notes: The release names no specific devices — say "Apple's in-house modems", not "iPhones".

### 8. Google releases Gemini Live 1 and Gemini Live Duplex 1 voice models ✅
- Claim: Google released two real-time audio/video conversation models. Google calls Duplex 1 "Our first full-duplex model that can see, listen, and talk at the same time". Duplex 1 is in Google AI Studio and the Live Interactions API; Live 1 is in AI Studio, the Gemini API and is rolling out in the Gemini mobile app.
- Checked against: [Google blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/) (2026-12-16)
- Numbers: Live 1 — 70+ languages; 88.0% task completion on Tau-Bench 3.0 Voice (previous model 79.2%). Duplex 1 — mainly tuned for English; 88.4% on Full-Duplex-Bench v1.5; debuted #1 on the Artificial Analysis Speech-to-Speech Index. All Google's statements.
- Notes: Only Live 1 is in the Gemini app; do not say Duplex 1 is in the app. "First" = Google's first full-duplex model, not the industry's first.

### 9. Anthropic and Arm expand the Model Hardware Standard for AI agents controlling devices ✅
- Claim: Anthropic, HHMI Janelia Research Campus and Arm describe the Model Hardware Standard (MHS, research preview), "a specification that allows AI agents to safely operate physical devices" through one interface, with each device's own safety limits. Arm is a leading co-developer and extended it to device fleets and low-power hardware. The partners are preparing to open-source it (no timeline).
- Checked against: [Anthropic](https://www.anthropic.com/news/model-hardware-standard-arm) (2026-12-16)
- Notes: Partner roles differ — keep them precise: Infineon making its chips compatible; NXP exploring building it into its AI software; Universal Robots has used it so agents can program its robots; AWS adding support to Strands Agents; Oracle exploring it for robots in data centers and labs. Do not call all of them "adopters". "Preparing to open-source", not "will open-source on date X".

### 10. Anthropic disrupts a deceptive recruitment operation for Russia's war that used Claude as its "back office" ✅
- Claim: Anthropic reports that an operation it tracks as GTG-23003 used Claude as its "back office" — a CRM tracking recruits through arrival in Russia, recruitment scripts (English, French, Spanish) and the OneClickVisa app (later ReloCare), which could track location, access call logs and SMS and capture images. Targets included job seekers in Zimbabwe, Eswatini, the DRC, Botswana, Ecuador and at least 10 other countries. Meta and OpenAI also disrupted parts of the activity.
- Checked against: [Anthropic](https://www.anthropic.com/news/disrupting-deceptive-recruitment-russia) (2026-12-15)
- Numbers: "at least 12 accounts" — see correction below; paid ads in at least nine countries — Anthropic.
- Notes:
  - **Correction:** Anthropic did **not** say it banned at least 12 accounts. Its flagged account was one of "at least 12 accounts" used in the wider operation; it banned the flagged account and later new accounts; no total given.
  - Anthropic assesses "with high confidence" that Moscow-registered Skala Technologies LLC ran it as a front — attribute if used.
  - Claude also refused several requests (e.g. falsifying a bank statement) — Anthropic.
  - Dated 15 Dec (just outside the window), not covered on 16 Dec.

### 11. North Korea stole a record $7.41 billion in crypto in 2026, per TRM Labs ✅
- Claim: TRM Labs puts North Korean crypto theft in 2026 at USD 7.41 billion (USD 1.82 billion in 2025), 83% of hacking proceeds in 2026 (63% in 2025), in a record year with nearly USD 9 billion stolen. The USD 6.36 billion Binance theft (from 29 Oct 2026) drove most of it; TRM attributes it to TraderTraitor, "a North Korean state-sponsored unit".
- Checked against: [TRM Labs](https://www.trmlabs.com/resources/blog/a-record-year-for-crypto-hacks-with-nearly-usd-9-billion-stolen)
- Numbers: $7.41B, $1.82B, 83%, 63%, ~$9B total, $6.36B Binance — TRM. Some figures run through 7 December 2026 — TRM.
- Notes:
  - **Date:** TRM's report is dated **14 December** (structured data); TechCrunch reported it 16 Dec. Write "a TRM Labs report this week", not "released today".
  - **FBI attribution:** TRM's page does not mention the FBI. An FBI alert titled "North Korea Responsible for $6 Billion+ Binance Attack" exists on fbi.gov (found by search) but the page returned 403 → FBI attribution is 🟡; if used, "the FBI has also blamed North Korea, according to [reporting]" — better: attribute to TRM only.
  - $7.4B (01) is a rounding of $7.41B — fine. Not a repeat: the Dec 16 02 had the 83% item but it was not published.
  - TechCrunch not needed.

### 12. PgBouncer 1.26.2 fixes 10 CVEs, including logins with the password "md5" ✅
- Claim: PgBouncer 1.26.2 (15 Dec) fixes ten CVEs, CVE-2026-145678 through CVE-2026-145687. In CVE-2026-145678, when `auth_query` returned a NULL password, PgBouncer 1.6.0–1.26.1 stored and accepted the string "md5" as the password, so an unauthenticated attacker who knew a role name could log in as that role; with the default `auth_query` this hits roles with expired passwords, with any `auth_query` roles with no password.
- Checked against: [PgBouncer changelog](https://www.pgbouncer.org/changelog.html)
- Numbers: 10 CVEs; affected range 1.6.0 through 1.26.1 — changelog.
- Notes: "Several are pre-authentication" is supported (at least 145678, 145679, 145686, 145687 are described as unauthenticated; some need non-default settings). The changelog does not rank severity — do not write "most serious" as PgBouncer's ranking; write "one lets…". It also defeats the earlier fix for CVE-2025-2291 — changelog.

### 13. PHP schedules a "critical" security release for all supported versions today ✅
- Claim: On 16 Dec the PHP project announced security releases addressing vulnerabilities "affecting all supported PHP versions", due Thursday 17 December 2026 between 14:00 and 14:30 UTC; highest severity CRITICAL, and the CRITICAL issues "require either non-default configuration or uncommon setups".
- Checked against: [php.net news archive](https://www.php.net/archive/2026.php)
- Notes: At check time (~13:00 Istanbul) the releases were not yet out; no CVEs or version numbers given. Write it as scheduled/announced; do not name versions or claim it shipped unless re-checked.

### 14. Meta's Muse adds image and video generation (Muse Image 2, Muse Video 2) ✅ (Ember part: do not use)
- Claim: Meta (16 Dec) introduced Muse Video 2 and Muse Image 2, its most capable models for creating and editing video and images, in Muse and Meta AI, with features in Instagram, Edits, WhatsApp, Messenger and Instagram Direct; individual video clips up to 30 seconds, which Muse can chain into longer multi-scene videos. Developers can use them via the Meta Model API and Muse Code.
- Checked against: [Meta Newsroom](https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/) (2026-12-16)
- Numbers: up to 30 seconds per clip — Meta.
- Notes:
  - The 🟡 status in 01 is resolved: Meta's own newsroom post is the primary source. TechCrunch not needed.
  - **Muse Ember 1.1:** Meta's developer page lists it ("our smallest and most cost-efficient multimodal model", $0.07 / $0.35 per million input/output tokens, 1M context) but shows **no release date**, so it is not shown to be news from this window — leave it out of the brief.

### 15. Cyera raises $1 billion at a $20 billion valuation for AI-agent data security ✅
- Claim: Cyera raised $1 billion (Series H) led by Cyberstarts, at a $20 billion valuation, up from $12 billion. Its Cyera Omni platform "decides in real time whether an agent should be allowed to act on a given piece of data".
- Checked against: [Cyera press release](https://www.cyera.com/press-releases/cyera-raises-1-billion-to-deliver-the-intelligent-platform-needed-to-secure-the-agentic-enterprise) (2026-12-16; same text as the Business Wire release, which returned 403)
- Numbers: $1B, $20B, prior $12B — Cyera. Other investors: Accel, Blackstone, Coatue, Growth Equity at Goldman Sachs Alternatives, MSIM, Sequoia, Temasek and all existing investors — Cyera.
- Notes: "(up from $12 billion **in June**)" — the month is TechCrunch-only; write "up from $12 billion" without the month. Use the cyera.com link instead of Business Wire.

## Dropped
- No candidate dropped (⛔ 0).
- Sub-claims not to use: #3 "in force in 180 days" as a flat fact (only the House-passed text says so); #3 CCLA/HN "no judicial approval" view; #5 court district / 16 declarations / no-penalties (search summary only); #11 FBI attribution (fbi.gov 403); #14 Muse Ember 1.1 (no date); #2 "second lab"; #10 "banned at least 12 accounts".
- Reserve items (MariaDB RCE chain, iOS camera bypass CVE-2026-86990, Tesla California permit, X.Org 26.1, Anna's Archive, Ramp) — not checked; enough items verified. Do not use without a separate check.
- Allstate follow-up: not a candidate (avcı found no supporting statement) — agreed.

## Corrections for the Writer (Yazar için düzeltme listesi)
1. **Dirty Wrap (#1):** name only Ubuntu 22.04, Ubuntu 24.04 and SLES 16.1 (on AWS) as the confirmed distros ("six major distributions, including…, the researcher says"). Container impact is a range (at most host root, at least lateral movement between containers) — no flat "container escape". RHEL 8.10 claim is the researcher's. Bug is in the kernel TLS module (kTLS).
2. **Titanium (#2):** do not write "second" (or "first") of anything. Benchmark (92.2% pass@1 SEC-bench Pro) and "more than 100 zero-days" (five testers, 48 hours) are Google's statements — "Google says". Access is Fairwind Beacon, a tier needing extra vetting.
3. **C-22 (#3):** no coming-into-force date as fact; if mentioned, "under the version passed by the House of Commons, most of Part 1 takes effect 180 days after Royal Assent"; no calculated calendar date. The subscriber-information order requires judicial authorization (government). Do not use the CCLA/HN "no judicial approval / secret" framing. Windscribe's "6 months" metadata point is its claim; it has not named a destination.
4. **Redis (#4):** "no confirmed tampering to date" — do not say packages were clean or compromised beyond that. Signing: old key replaced with separate APT and RPM keys.
5. **AG lawsuit (#5) + sworn statements (#6):** 🟡 — "according to TechCrunch"; all contents are allegations. Do not name the court district or "16 declarations". Merge into one brief item to stay within the TechCrunch limit. Sharma's allegations may cite his own post; Wang/Korbak/Wu allegations only "according to TechCrunch"; do not name Mia Glaese.
6. **Micron/Apple (#7):** memory is for Apple's in-house 5G modems; no devices named. ~$8.5B Apple, >$1B Micron, production from 2028.
7. **Gemini Live (#8):** only Live 1 is rolling out in the Gemini app; Duplex 1 is AI Studio + Live Interactions API. "Google's first full-duplex model", not the industry's first.
8. **MHS (#9):** keep partner roles as stated (Infineon making chips compatible; NXP and Oracle exploring; Universal Robots has used it; AWS adding support to Strands Agents). "Preparing to open-source", no date.
9. **GTG-23003 (#10):** Anthropic did **not** ban "at least 12 accounts" — 12 is the minimum number of accounts used in the wider operation; Anthropic banned its flagged account and later new ones, no total.
10. **TRM (#11):** use $7.41B (or "$7.4 billion"); report dated Dec 14 ("this week"), not today; attribute the Binance theft to TraderTraitor/North Korea per TRM; do not cite the FBI (not verified). TechCrunch not needed.
11. **PgBouncer (#12):** don't call CVE-2026-145678 PgBouncer's "most serious" — the changelog doesn't rank; "one of the fixes…".
12. **PHP (#13):** release was scheduled for 17 Dec 14:00–14:30 UTC; not confirmed shipped; no versions/CVEs named.
13. **Muse (#14):** cite Meta Newsroom (not TechCrunch, not Zuckerberg's X post). Leave out Muse Ember 1.1 (no date).
14. **Cyera (#15):** "up from $12 billion" without "in June"; link cyera.com press release.
