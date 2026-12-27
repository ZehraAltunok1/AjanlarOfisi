# Verified — 2026-12-27

Checked 27 December 2026, between 18:18 and 18:23 Türkiye time. 12 candidates: **8 ✅ · 4 🟡 · 0 ⛔** (item labels follow the main claim; some ✅ items carry 🟡 parts, marked inside).

## Publisher limit (max 2 items per publisher per day)
Counted by every item whose source line would carry that publisher:
- The Next Web: #7, #11 → 2 (at the limit; do **not** use TNW links in #6 or anywhere else, including #1).
- OpenAI: #1 (policy / joint statement, Deep Dive topic), #5 (math repository) → 2 (at the limit).
- Security Affairs (only if linked): #4, #8 → 2 (at the limit).
- Google DeepMind: #1 → 1. NASA: #3 → 1. Japan Digital Agency: #2 → 1. Coinbase: #4 → 1. TechCrunch: #6 → 1. Asahi Linux: #9 → 1. Jean-Baptiste Kempf: #10 → 1. Epoch AI: #12 → 1.
- 🟡 items that rest on one secondary publisher: #7 (TNW, relaying Bloomberg), #11 (TNW; charge date also reported by Reuters).

## 🟡 items and primary links (ANAYASA Madde 2)
| Item | Primary link | What the primary link actually covers |
|---|---|---|
| #6 FaceStealer | **var** ([DOJ, 12 Nov](https://www.justice.gov/opa/pr/justice-department-announces-actions-disrupt-north-koreas-massive-theft-cryptocurrency)) | Operation, FBI name, $400M+. **Not** the named chatbots or Binance workers |
| #7 SB Energy | **yok** | SEC prospectus exists (linked by TNW) but returned 403; not read, do not cite |
| #8 Orlando Health | **var, okunamadı** ([orlandohealth.com/updates](https://www.orlandohealth.com/updates), HTTP 429) | Statement is quoted by two local outlets; the page itself was not read |
| #11 Megaspeed | **var, partial** ([MOF, inspector appointment](https://www.mof.gov.sg/news-resources/newsroom/appointment-of-inspector-to-investigate-megaspeed-international-pte--ltd--and-3-other-companies/)) | The investigation only. **Not** the 28 December charges (court record not read) |

Suggestion: if Bekçi applies the 26 December reading of Madde 2, #7 cannot go in the brief; #8 is weak.

## Already published by Noonwire (compared with yayinlananlar.json and earlier 03/04 files)
- 7 December: the OpenAI–Anthropic joint statement. 9 December: Anthropic's Claude restriction. 12 December: the cryptographers' letter (then "about 160" signatures). 21 December: Anthropic's Opus 5.6 safeguards article. For #1 these are **background**; the new items are Google's 27 December safeguards and (not found in earlier briefs) OpenAI's 17 December policy change and the IACR statement of 21 December.
- 3 December: the eight-company post-quantum statement.
- 26 December: the spacewalk as planned (#3 is a follow-up).
- #2, #4–#10, #12: not found in earlier briefs or articles.

## Deep Dive candidate
**Google restricts Gemini for cryptanalysis: three large AI labs now limit research that could break widely used encryption (#1)** — it is today's strongest verified news, with many primary sources. It has a real open disagreement (the labs' safety case versus the cryptography research body IACR, an open letter and EFF).

Disclosure for Yayın Yönetmeni / Zehra: Anthropic, one of the three labs, makes the model these agents run on.

## Verified items (by importance)

### 1. Google DeepMind adds safeguards against using Gemini to break widely used cryptography ✅
- Claim: On 27 December 2026 Google DeepMind said it has **started rolling out** safeguards on its latest Gemini models ("presently Carbon and Neon") meant to stop their use to break widely used cryptographic schemes, weaken the hardness assumptions underlying cryptography, or reduce the gap between computational complexity classes in ways that affect cryptography. It also says it **will update** its Generative AI Prohibited Use Policy.
- Checked against: [Google DeepMind, 27 Dec](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/) (primary, full text read)
- Notes: The policy wording is not yet published; no date is given. See the Deep Dive pack below. How well the safeguards work is Google's own expectation, not tested.

### 2. Japan says data of about 300,000 people may have leaked from a Mynaportal application system ✅
- Claim: Errors found on 19 December led to the discovery of unauthorized access to an application system reachable through Mynaportal, the government's online portal. Application data may have leaked.
- Checked against: [Digital Agency, 25 Dec](https://www.digital.go.jp/en/press/20261225_01) (primary)
- Numbers (all Digital Agency, may change): about 300,000 potentially affected; My Number 9,000; account numbers 11,000 (deposit amounts not leaked). Email addresses and phone numbers still being counted.
- Notes: Say "may have leaked". The data is from local-government and one-stop service applications that had been stopped before completion. Online applications and one-stop company-incorporation services were suspended on 19 December; the agency aims to restore them in January 2027. No misuse confirmed so far. The notice says people can still use Mynaportal to check their own information, such as health insurance cards; it does not say in words that other systems were untouched.

### 3. Astronauts start a second spacewalk to replace the station's failed cooling pump ✅
- Claim: Anil Menon (NASA) and Joshua Kutryk (CSA) began U.S. spacewalk 103 at 7:14 a.m. EST on 27 December. The plan: disconnect the last two of four fluid lines and the power, remove and temporarily stow the failed pump, and install the spare **if time allows**.
- Checked against: [NASA, spacewalk begins](https://www.nasa.gov/blogs/spacestation/2026/12/27/second-spacewalk-begins-to-replace-failed-pump-module/), [NASA station blog](https://www.nasa.gov/blogs/spacestation/)
- Numbers: Loop B shut down 21 December (NASA). Loop A operating normally.
- Notes: **Outcome unknown at 18:23 Türkiye time.** NASA's blog had no result. Write "began"; do not write that the pump was removed or replaced. Re-check the NASA blog right before publishing. On 24 December the first spacewalk disconnected two of the four lines.

### 4. Coinbase says a deposit bug was exploited to take company cash ✅
- Claim: Coinbase's chief security officer Jeff Lunglhofer wrote on 25 December that a deposit processing bug was exploited to take "a small amount of our corporate cash", that the bug is patched and that customer funds are not affected. Coinbase Support said there was no access to Coinbase systems or accounts.
- Checked against: [Jeff Lunglhofer on X](https://x.com/JLunglhofer/status/2136448524996812950), [Coinbase Support on X](https://x.com/CoinbaseSupport/status/2136434487609184487) (primary; text read through X's official embed endpoint, which truncates the end of each post), [Security Affairs](https://securityaffairs.com/206468/cyber-crime/attackers-exploit-coinbase-software-flaw-to-steal-85-million.html)
- Numbers: 🟡 **$85.6 million is Lookonchain's estimate** (Security Affairs), not Coinbase's. MLM Onchain first flagged about $80 million in withdrawals.
- Notes: Everything about cause and customer impact is the company's own account. Coinbase has not confirmed any figure, nor that all flagged withdrawals were part of the attack. Do not put $85.6M in the headline as fact.

### 5. OpenAI publishes preprints claiming the full Birch and Swinnerton-Dyer formula ✅ (the claim exists; the mathematics is **not** verified)
- Claim: OpenAI's math repository has a 25 December edition (committed on 27 December, UTC) of preprints claiming the leading-coefficient formula for every elliptic curve over the rationals, and for abelian varieties over number fields, with Lean formalizations (Lean: a language in which a computer checks proof steps).
- Checked against: [paper](https://github.com/openai/math/blob/main/preprints/The-strong-Birch-and-Swinnerton-Dyer-conjecture-for-elliptic-curves-over-Q-December-25-2026/paper.pdf) (abstract and introduction read), [release history](https://github.com/openai/math/blob/main/history.md), [repository README](https://github.com/openai/math/blob/main/README.md), [Lean scope document](https://github.com/openai/math/blob/main/lean/docs/387.md)
- **What is verified:** OpenAI published this claim.
- **What is not verified:** that the mathematics is right. No peer review; no independent check of the 25 December results was found. The Lean code was not run by Noonwire.
- Independent reaction found: (a) [The Decoder](https://the-decoder.com/openai-says-its-ai-has-now-solved-the-stronger-version-of-a-millennium-prize-problem/) says both the weaker and stronger proofs still need independent review; it quotes mathematician Abhishek Saha, who is positive about the results (🟡). (b) [Clay Mathematics Institute, 23 Dec](https://www.claymath.org/news/millennium-prize-problems-update-2/), about the **19 December** rank claim only: it calls it a proposed solution with formal verification and says the road to "rigorous human understanding" will be arduous. Clay's page still lists the problem as "Active". (c) [Andrew Sutherland's page at MIT](https://math.mit.edu/~drew/openai-bsd/) checked the Lean proofs of the **19 December** results (rank conjecture and related), **not** the 25 December formula.
- Numbers: the repository itself says about 42% of its top-line results are formalized (whole collection, not this paper).
- Notes: Write "claims", never "proves" or "solves". The $1M Clay problem concerns the rank statement, claimed on 19 December; the new paper is the stronger formula. Do not use any count of checks for the earlier claim.

### 6. North Korean hackers reportedly used US chatbots in a crypto theft campaign 🟡
- Claim: The Wall Street Journal reported, from the hackers' own server data, that they used Gemini, Claude, ChatGPT and Grok at "nearly every stage", alongside social engineering (tricking people, here with fake video calls). At least five Binance workers had computers compromised.
- Checked against: [TechCrunch, 26 Dec](https://techcrunch.com/2026/12/26/north-korean-crypto-hacks-are-reportedly-powered-by-ai-and-social-engineering/) (secondary; WSJ not read). Primary for the background: [US Justice Department, 12 Nov](https://www.justice.gov/opa/pr/justice-department-announces-actions-disrupt-north-koreas-massive-theft-cryptocurrency)
- Numbers: more than $400 million stolen over 18 months, FBI (DOJ, primary ✅). More than 1,400 victims' data on the server, WSJ via TechCrunch (🟡). At least five Binance workers (🟡).
- Notes: The new part (tool names, Binance workers) is 🟡. **No link** between these intrusions and Binance's October theft (reported as $6 billion or $6.3 billion): TNW's account of the WSJ says a separate North Korean team carried it out and the Journal found no connection. Safest: leave the October theft out. TNW also reports that Anthropic and OpenAI told the Journal they had closed linked accounts, and that Google said it bans such use (🟡, do not cite TNW because of the publisher limit). Claude is Anthropic's product.

### 7. SoftBank has reportedly put SB Energy's IPO on hold 🟡
- Claim: Bloomberg reported on 25 December, citing unnamed people, that SoftBank paused the listing of SB Energy, which is building a $500 billion data-center campus in Ohio for OpenAI.
- Checked against: [The Next Web](https://thenextweb.com/news/sb-energy-ipo-pause-softbank-ohio-data-centre) (secondary; says it has not verified the report)
- Numbers: $5–7 billion IPO target, $500 billion campus (TNW).
- Notes: SoftBank declined to comment. An unnamed SB Energy executive told Bloomberg the company still wants to list when conditions allow. "A sign that funding AI data centers is getting harder" is interpretation not supported as fact; drop it or label it "Why it matters" opinion. **Primary link: yok.**

### 8. Orlando Health says it took systems offline against an AI-enabled hacking tool 🟡
- Claim: In a Christmas Day statement the Florida hospital group said it was "actively defending select systems against Artex, an AI-enabled hacking tool". Patients and some staff lost access to medical records that week; MyChart access was partly restored.
- Checked against: [Spectrum News](https://spectrumlocalnews.com/orlando/news/2026/12/25/orlando-health-confirms-it-defended-against-cyberattack), [ClickOrlando, 26 Dec](https://www.clickorlando.com/news/local/2026/12/26/orlando-health-says-cyberattack-contained/) (both secondary, quoting the statement)
- Notes: The attribution to Artex is the organization's own claim, not independently confirmed. A later statement, "we believe the incident is contained" (based on investigation to date), is reported by [Security Affairs](https://securityaffairs.com/206556/ai/orlando-health-confirms-artex-ai-cyberattack-behind-hospital-it-outage.html); systems are not fully restored. Whether data was taken is not said. **Primary link: var, okunamadı.**

### 9. Asahi Linux reports progress on Apple chips with Linux 7.4 ✅
- Claim: Playback at higher sample rates is now enabled on most supported machines; video-decoding pipeline work (conversion support) was done; hardware-accelerated virtual machines work on all M3-series chips (patches submitted upstream, shipped in Asahi's kernel); initial M5 DeviceTrees were submitted, enough to boot to a basic screen image (framebuffer).
- Checked against: [Asahi Linux, 27 Dec](https://asahilinux.org/2026/12/progress-report-7-4/) (primary)
- Notes: **The report does not say "M4 and newer are not supported".** Its only M4 mention is a conference talk about an obstacle to reverse engineering M4 and newer hardware. Do not write the "not supported" sentence. "Submitted" is not "merged".

### 10. dav1d 1.6.0 speeds up AV1 decoding with many threads ✅
- Claim: The new release of dav1d, VideoLAN's AV1 video decoder, has a mostly lock-free scheduler and uses less memory.
- Checked against: [Jean-Baptiste Kempf, release post](https://jbkempf.com/blog/2026/dav1d-1.6.0/) (primary)
- Numbers (developers' own measurements): about 12% faster with 32 threads, about 40% faster with 64, 2–3% with 4 or 8; 6–17% less memory at 1080p.
- Notes: The speed figures are for the new scheduler on a 1080p clip, not all content. Lower memory use is measured with frame threading. Most of the release work was by Henrik Gramner.

### 11. Megaspeed is due to be charged in Singapore on Monday, 28 December 🟡
- Claim: Court records (seen by CNA and Reuters) show Megaspeed is to face two charges over handling criminal proceeds.
- Checked against: [The Next Web](https://thenextweb.com/news/singapore-megaspeed-criminal-charges-proceeds-nvidia) (secondary). Background, primary: [Singapore Ministry of Finance](https://www.mof.gov.sg/news-resources/newsroom/appointment-of-inspector-to-investigate-megaspeed-international-pte--ltd--and-3-other-companies/) (inspector appointed 20 December; police and customs investigating since February 2025)
- Notes: **Not yet charged**; nothing new on 27 December. The charges are not about chip exports. Megaspeed has denied wrongdoing. Better held for 28 December.

### 12. Older: Epoch AI estimates Nvidia's AI chips use 6–9% of world EUV capacity ✅ (the estimate is Epoch's)
- Claim: Epoch AI estimates Nvidia's AI chips used 6–9% of the world's EUV lithography capacity in 2026, up from about 1% in 2023. EUV machines, made only by ASML, print the finest chip features.
- Checked against: [Epoch AI, 22 Dec](https://epoch.ai/data-insights/nvidia-euv-capacity-share) (primary)
- Notes: Model estimate; more than half of the 2026 total also rests on Epoch's projection of 2027 sales. Dated 22 December, outside the window. Low priority.

## Deep Dive pack (#1) — facts for the writer, each with its source
Use dates, not "this week" or "last week".

### Timeline
- 5 November 2026: Google DeepMind and academic co-authors date a [working paper](https://storage.googleapis.com/deepmind-media/papers/Fan_Factories_Multiple_Number_Fields_in_Factorization_Factories_and_Batch_NFS.pdf) on AI-assisted improvements to factoring many numbers (factoring is the problem RSA encryption rests on). By its leading-order estimate, after a large precomputation each further 1024-bit number costs about 1/58 of the standard method (NFS). It is an estimate; no such system has been built. The authors write that the results do **not** threaten deployed systems using 2048-bit or larger RSA, and that they show how quickly AI-assisted research can move a field. One AI model generated the proofs and a second verified them.
- 2 December: The Office of the National Cyber Director, NSA and CISA issue a [joint statement](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities): US AI companies disclosed discoveries that affect the security of some cryptography in use; the current assessment is that recent AI advances do not present an "immediate and widespread threat" to it; systems should be upgraded quickly.
- 2–3 December: Google, with seven others (Amazon, Anthropic, Apple, Cloudflare, Microsoft, OpenAI, Oracle), [signs a statement](https://blog.google/innovation-and-ai/technology/safety-security/post-quantum-cryptography-statement/) backing faster migration to NIST's post-quantum standards.
- 5 December: OpenAI and Anthropic [say](https://openai.com/index/joint-statement-recent-advances-cryptography/) their researchers separately found weaknesses in some internet cryptography while testing unreleased models; not an immediate threat; NIST's post-quantum standards not affected; methods not published; both are increasing safeguards. ([Anthropic copy](https://www.anthropic.com/news/joint-statement-cryptography))
- 8 December: Anthropic [updates its Usage Policy](https://claude.com/changelog/cyber-safeguards-cryptanalysis): no using Claude to develop new or improved methods to break widely used cryptography, or to solve the math problems its security relies on. Applies to all customers, including its Cyber Verification Program. Anthropic expects less than 0.006% of Opus sessions to be affected (its own figure) and says some legitimate work may be blocked.
- 11 December: Cryptography researchers publish an [open letter](https://cryptography-letter.ai/) asking **Anthropic and OpenAI** (not Google) to give the community access to state-of-the-art models under narrow safeguards. Their argument: adversaries can use other models, so restricting defenders can give attackers an advantage. The page listed 347 names on 27 December (209 academic, 75 industry, 63 students and postdocs; counted from the page's HTML). Named there: Martin Hellman, Bruce Schneier, Joan Daemen, Vincent Rijmen, Dan Boneh.
- 16 December: the Electronic Frontier Foundation [backs the letter](https://www.eff.org/deeplinks/2026/12/cryptography-research-ban-openai-and-anthropic-doesnt-make-us-safer) and calls on OpenAI and Anthropic to change course.
- 17 December: OpenAI's [usage policies](https://openai.com/policies/usage-policies/) add a ban on developing or improving attacks on widely used cryptography, including math that directly and materially advances such an attack. It does not apply to explaining published work, using cryptography, designing new schemes or unrelated math.
- 21 December: The board of the International Association for Cryptologic Research (IACR) adopts a [statement](https://www.iacr.org/policy/ai_statement.html): broad restrictions and automated safeguards cannot reliably tell design, security evaluation and vulnerability discovery apart from single queries or tasks; safeguards should be narrow, transparent and developed with the cryptographic community; restrictions cannot be assumed to stop adversaries. It names Anthropic's policy among its references; it is a general statement, not a reply to Google.
- 21 December (release of Opus 5.6 and Sonnet 5.6): Anthropic [says](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) their classifiers will redirect most research queries on cryptography, number theory, complexity theory and quantum algorithms to earlier models, and that it is working on a staged disclosure and access framework.
- 27 December: Google's [announcement](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/).

### What Google says (all from the 27 December post)
- Reason: recent progress in cryptanalysis shows some widespread schemes are less secure than thought against an attacker using AI or a quantum computer; AI use is rapidly increasing the risk.
- Taken after discussions with defenders and engagement with the US government; consistent with existing restrictions on cyberattacks and CBRN (chemical, biological, radiological, nuclear) misuse.
- Still allowed: porting code to post-quantum cryptography; securing software with cryptographic libraries; security reviews, hardening rewrites, defensive operations; educational and textbook study; generating and checking math proofs (Google's example: formally verifying the Signal protocol with AlphaProof Code); broader math and science queries.
- Expects the guardrails to affect a limited number of very specific requests; admits they can occasionally cause unnecessary refusals; says it keeps refining them. It mentions continued work with cyberdefenders, including its Fairwind Program.

### Google's policy pages (checked 27 December)
- The [current policy](https://policies.google.com/terms/generative-ai/use-policy) was last modified 17 December 2024 and does not mention cryptography.
- A [preview of the version taking effect 5 January 2027](https://policies.google.com/terms/generative-ai/use-policy/update) does not mention cryptography either. It keeps a clause allowing exceptions for educational, documentary, scientific or artistic reasons, or where public benefit substantially outweighs harm; no request procedure is described there.
- So: do **not** write that the policy now bans it, or that the 5 January text adds the ban.

### Term definitions (sourced)
- Cryptanalysis: the field studying attacks on cryptographic schemes (Google DeepMind post).
- Post-quantum cryptography: encryption methods meant to withstand attacks by both conventional and quantum computers ([NIST](https://www.nist.gov/cybersecurity-and-privacy/what-post-quantum-cryptography)).
- Hardness assumption: the assumption that certain math problems take too long to solve; schemes' security depends on it (IACR statement: provable security depends on mathematical assumptions; plain wording is general meaning).
- RSA: a widely used public-key system whose security rests on the difficulty of factoring large numbers (basis: the DeepMind factoring paper).
- Usage / prohibited use policy: a provider's rules on what its models may not be used for (Google policy page).

### Open questions
- When will Google publish the new policy wording, and what will it say?
- Is there any access route for academic cryptographers? Google's post describes none; the letter and IACR ask for one.
- How often will legitimate work be refused? Google gives no rate (Anthropic gives an estimate for Opus sessions only).
- Which algorithms did OpenAI and Anthropic find weak? Undisclosed.
- Can the safeguards stop adversaries who use other models? Disputed (letter, IACR).
- Is there an appeal path for blocked researchers? IACR asks for one; Google's post does not mention one.
- Google had not responded to these criticisms in anything read today; no reaction from cryptographers to Google's 27 December step was found in a primary source.

### Do not claim
- That Google acted at the NSA's or government's request (Google says "engagement with the U.S. government"; reports of an NSA request concern other accounts and were not verified).
- That the letter, EFF or IACR were responding to Google.
- That any deployed encryption has been broken.
- That the three policies are identical.

## Dropped
- None (⛔ 0).
- Not added as reserve: SHA-512 collision preprint (ePrint 2026/3595): not re-checked; the publisher refused the collector's fetch and no other copy was sought. S. 6088: still no report of a signature found on 27 December.

## Corrections for the writer (statements in 01 that are wrong or risky)
- 01 #1 "is updating its prohibited-use policy" → "says it will update". Current and 5 January texts do not mention cryptography.
- 01 #2 (spacewalk) → no result as of 18:23; write "began", spare installation only "if time allows".
- 01 #3 "central portal and the health-insurance card system were reportedly not affected" → use only: people can still use Mynaportal to check their own information, such as health insurance cards.
- 01 #4 Coinbase's statement **is** readable (links in #4 above). "A software flaw appears to have allowed large withdrawals" → Coinbase calls the amount small; the large figure is an outside estimate.
- 01 #5 "a preprint" → several preprints (eight manuscripts in the 25 December entry) with Lean formalizations; committed 27 December UTC. "the page shows no outside check" holds for the 25 December results. The earlier rank claim has an outside Lean check (MIT page), so do not write that nothing from OpenAI on this problem was ever checked.
- 01 #6 Do not write "$6.3 billion hack" next to these intrusions; no connection found.
- 01 #7 "Just outside the window; began around 20 December" → systems were taken offline on the evening of 20 December (Security Affairs, 🟡).
- 01 #11 "M4 and newer are not supported" → **not in the report; remove**. "M5 patches" are initial DeviceTrees only.
- 01 #8/#9 "The Next Web says/reports" → attribute the underlying claims to court records (CNA, Reuters) and to Bloomberg.
- The 12 December brief said "about 160" signatures; the letter page now lists 347. If mentioned, give the date of the count.

No suspicious AI-directed instructions were seen in the pages read.
