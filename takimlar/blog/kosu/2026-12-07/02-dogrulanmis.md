# Verified — 2026-12-07

Tally: ✅ 8 · 🟡 3 · ⛔ 0 whole items (3 sub-claims dropped, see "Dropped").

## Deep Dive candidate
**Item 2: Anthropic says pretraining loss alone can't pace the frontier.** It now has 3 verified sources, 2 of them primary: Anthropic's Dec 4 post, the OpenAI post it answers (Jakub Pachocki, "Perplexity and Intelligence", Nov 22), and METR's independent analysis of the same loss data (Nov 24, updated Dec 4). It is a numbers-backed public disagreement between two labs about how to measure progress, and it follows our earlier coverage of slowing the frontier.

Correction to the Hunter's note: the OpenAI post that Kaplan answers is **"Perplexity and Intelligence" (Nov 22, 2026)**, not a Nov 30 post. I did not use the Nov 30 "People must remain in control of the future" post.

### Deep Dive sources (all read)
1. [Anthropic: Measuring model capabilities for pacing the frontier](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier) (Jared Kaplan, Co-founder and Chief Science Officer, 2026-12-04). Primary ✅
2. [OpenAI: Perplexity and Intelligence](https://openai.com/index/perplexity-and-intelligence/) (Jakub Pachocki, Chief Scientist, 2026-11-22). Primary ✅
3. [METR: Interpreting a recent acceleration in pretraining loss](https://metr.org/blog/2026-11-24-interpreting-a-recent-acceleration-in-pretraining-loss/) (Ajeya Cotra, Jean-Stanislas Denain, Tom Cunningham; 2026-11-24, updated 2026-12-04). Independent analysis ✅

### Verified facts for the Deep Dive
**OpenAI's proposal (source 2)**
- Pachocki argues that perplexity (equivalently, cross-entropy loss) should be used to compare model developers and to inform shared safety standards. OpenAI published its internal pretraining perplexity figures as a first step.
- He proposes developers commit not to cross shared limits, based on perplexity **and other measurements**, until the ability to understand and monitor AI behavior reaches a concrete milestone. One example milestone he gives is a successor to chain-of-thought (CoT) monitors.
- OpenAI log-perplexity on its main internal dataset: GPT-3.5 ~0.99, GPT-4 ~0.91. Recent models are below 0.8, and that range is associated with emerging cybersecurity and math capabilities. About 0.76 was the model that began producing notable math results.
- **Do not write "0.68–0.7" as a proposed cap.** The post says developers should expect further transformative capabilities as models enter a ~0.68–0.7 window. That is a predicted capability range, not a limit. Some secondary sites (e.g. aiweekly) call it a pause threshold, which is wrong.
- Limitations stated by OpenAI itself: different labs use different datasets, so figures can't be compared across labs. Perplexity does not directly measure any task. Chain-of-thought reasoning raises capability without lowering perplexity. Loss has an unknown floor and can't reach zero.

**Anthropic's response (source 1)**
- Kaplan welcomes the proposal, shares Anthropic's own pretraining loss curve, and argues that loss **alone** is a weak basis for limits.
- Claude 3.5, 3.6 and 3.7 Sonnet have "near-identical pretraining losses" but AECI scores of **130, 133 and 140**. The post does not give their numeric loss values.
- GPT-4.5: loss ~**0.876**, AECI **137**. o3: loss ~**0.902**, AECI **149**. Kaplan says a loss-based limit "would have blocked GPT-4.5 before it blocked o3."
- Proposed measures: overall post-training capability (ECI/AECI-style), internal evaluations of models' ability to evade monitors, how much AI speeds up AI R&D and how far humans stay in the loop (the post calls this harder to measure but possibly the most important thing to limit), and **external evaluators with employee-like access** who can audit developers' measures and commitments, which Kaplan calls "one of the most critical things we can do". Loss could still be one check among several.
- Secondary coverage (not primary-checked, use only with "according to"): Kaplan also argues that loss is easy to game and that a pretraining-only cap would push labs toward more RL, which he treats as riskier. 🟡 This was in search summaries; I did not confirm the exact wording in the primary text. Leave it out unless needed.

**METR (source 3)**
- OpenAI published base-model log-perplexity for 13 models trained since GPT-3.5, on a fixed held-out dataset from OpenAI's own codebase.
- Since early 2026, that loss has been falling "several times faster" than in 2022–2025. METR estimates **roughly 4 to 10 times**, depending on how the trend is fit (an earlier version of the post said about seven times). If the pace holds, a drop equal to GPT-3.5 → GPT-4.1 (which took three years) would take well under a year.
- Caveats from METR: the acceleration may be overstated (e.g. overfitting to the held-out set), benchmark scores show no matching acceleration, and METR has no consensus view on what the data means.
- Dec 4 update: Anthropic's loss data also fell faster in 2026, but less sharply than OpenAI's. The two series use different held-out datasets and **can't be compared directly**.

### Term definitions (sourced, for the Writer; do not define beyond these)
- **Perplexity:** how well a model predicts the next token on average; lower is better. *(OpenAI, source 2)*
- **Cross-entropy loss / log-perplexity:** the log of perplexity; the number OpenAI generally tracks. *(OpenAI, source 2)*
- **Pretraining loss:** "measures the ability of raw pretrained LLMs to compress information in text" and does not depend on the RL stage. *(Anthropic, source 1)*
- **RL (reinforcement learning) stage:** described by Anthropic as "the second stage of training", which teaches models things like solving science problems, writing code, and being helpful, honest and harmless. Anthropic gives no formal definition of "post-training". *(source 1)*
- **ECI (Epoch Capabilities Index):** combines many capability benchmarks into one scale. **AECI** is "Anthropic's internal version" of it, meant to capture progress from pretraining, RL and later methods. Caveat in the post: many key benchmarks are becoming saturated. No formula is given. *(source 1)*
- **Held-out dataset:** text the model was not trained on, used to measure loss. Loss can't fall below some floor because "text is never perfectly predictable". *(METR, source 3)*
- **Chain-of-thought (CoT) monitors:** named by OpenAI as an example milestone (a successor to them). I have **no sourced definition**; mention without explaining, or skip.

## Verified items (by importance)

### 1. OpenAI and Anthropic: AI-found cryptography weaknesses "aren't an immediate threat" ✅
- Claim: Joint statement (Dec 5, 2026). Researchers at each company, separately and while testing unreleased models, found weaknesses in the underlying mathematics of some cryptography that protects the internet. The weaknesses "have always existed" in the math. Not an immediate threat to the public. NIST's post-quantum standards are **not** affected. They promptly reported to the US government, which referred to the findings in its Dec 2 announcement. They are not publishing methods or exact discovery timelines, have restricted access to the findings, and are adding safeguards so their models don't help develop new attacks. Both are moving their own systems to post-quantum cryptography by **the first half of 2027** (brought forward from several years out), with critical systems finishing earlier. They support the government's call to speed up the broader post-quantum transition.
- Checked against: [Anthropic](https://www.anthropic.com/news/joint-statement-cryptography), [OpenAI](https://openai.com/index/joint-statement-recent-advances-cryptography/)
- Numbers: H1 2027 migration target (both statements).
- Notes: **No algorithm is named.** Do not write RSA, ECC or "lattice". The statement mentions Anthropic's lattice cryptography papers only to say the weaknesses are **unrelated** to them. Don't say the post-quantum algorithms were broken. I did not confirm the two pages are word-for-word identical, but the content matches. TechCrunch was not needed. Item 6 can go here as one "reportedly" sentence of context.

### 2. Anthropic: pretraining loss alone can't pace the frontier ✅
- Claim: See the Deep Dive section above. Kaplan (Anthropic) answers Pachocki's (OpenAI) proposal for shared limits based on perplexity and other measurements. He publishes Anthropic's loss curve and argues loss alone is a weak basis, proposing a mix of measures.
- Checked against: [Anthropic](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier), [OpenAI](https://openai.com/index/perplexity-and-intelligence/), [METR](https://metr.org/blog/2026-11-24-interpreting-a-recent-acceleration-in-pretraining-loss/)
- Numbers: Sonnet 3.5/3.6/3.7 AECI 130/133/140; GPT-4.5 loss ~0.876, AECI 137; o3 loss ~0.902, AECI 149 (Anthropic).
- Notes: Correct the 01 wording "proposal to pace frontier development by pretraining loss": OpenAI's proposal is "perplexity **and other measurements**". If it goes in the Brief too, keep it short.

### 3. YouTube cuts "fully AI" tracks from subscription payouts ✅
- Claim: YouTube is "currently rolling out" a change that excludes fully AI-generated tracks from subscription payouts. YouTube and YouTube Music now label songs when AI "plays a significant part in making them". YouTube is "starting to roll out" an opt-in tool for artists and their representatives that scans for AI content simulating a participating artist's singing voice, so the artist can request removal or leave it up. It extends the existing face-likeness detection tool.
- Checked against: [YouTube Blog](https://blog.youtube/news-and-events/youtube-ai-music-artist-protections/) (Waleed Diab, Global Head of Recorded Music Business Development, 2026-12-04)
- Numbers: none.
- Notes: "Fully AI" and "significant part" are **not defined**. No effective dates or regions are given. According to TechCrunch, YouTube is not removing AI music and did not say it would demonetize it; ad revenue isn't addressed. 🟡 Tidal context: according to TechCrunch, Tidal banned "fully AI" tracks in November 2026. Use "according to TechCrunch" ([TechCrunch](https://techcrunch.com/2026/12/05/youtube-says-its-cutting-off-fully-ai-tracks-from-subscription-payouts/)).

### 4. TSMC breaks ground on fifth Arizona fab; CEO pledges another $100B 🟡
- Claim: ✅ On Dec 4, 2026, TSMC broke ground on its **fifth** advanced fab in Arizona and dedicated its expanded South Campus in Phoenix ([TSMC press release](https://pr.tsmc.com/english/news/3358)). ✅ TSMC's Arizona page says the investment "has expanded from $12 billion to $265 billion", starting with the 2020 choice of Phoenix ([TSMC Arizona](https://www.tsmc.com/static/abouttsmcaz/index.htm)).
  🟡 The **additional $100B** comes only from CEO C.C. Wei's livestreamed remarks, as reported by [TechCrunch](https://techcrunch.com/2026/12/04/tsmc-adds-100b-to-arizona-factory-because-everyone-is-thirsty-for-chips/) and [Al Jazeera](https://www.aljazeera.com/economy/2026/12/4/trump-joins-tsmc-groundbreaking-for-arizona-chip-campus). TSMC's own Dec 4 release gives **no dollar figure** ("multi-hundred-billion-dollar").
- Numbers: $12B (2020) → $265B total (tsmc.com). $100B additional (Wei, via TechCrunch/Al Jazeera, 🟡). 40,000 construction jobs, 18,000 on-site employees (TSMC release).
- Notes: **The total is disputed.** TechCrunch says TSMC "now puts the total at $265 billion". Al Jazeera reports Trump said the new money brings the total to $365B. But a July 16, 2026 [City of Phoenix release](https://www.phoenix.gov/newsroom/ced-news/tsmc-announces-additional--100-billion-investment-in-arizona.html) already described an "additional $100 billion" that brought the total **to $265B**. It is unclear whether Dec 4 was new money or a restatement. Don't write "$365B", and don't write that $265B includes the new $100B. Safe wording: "TSMC says its Arizona investment totals $265 billion; at the groundbreaking, CEO C.C. Wei said the company would invest another $100 billion, according to TechCrunch." Apple, AMD, Broadcom and Qualcomm CEOs speaking (Cook, Su, Tan, Amon) is from TechCrunch only 🟡. Downgraded the rank because of the ambiguity.

### 5. US banks found sending applicants' data, including hashed SSNs, to ad platforms 🟡
- Claim: According to TechCrunch, Melurna researchers Sam Jadali and Subham Chatterjee found more than half a dozen US banks sharing prospective customers' data with third parties, even when the application was never finished or submitted. The data included email addresses, phone numbers and Social Security numbers, in some cases driver's license numbers. They notified eight banks, and only Northwest Bank removed the code. Northwest's data went to Reddit; CIT Bank's went to X and the analytics firm Acoustic. TechCrunch's own test: a hash of a dummy SSN entered in a CIT Bank draft application matched the hash sent to X.
- Checked against: [TechCrunch](https://techcrunch.com/2026/12/03/us-banks-are-sharing-social-security-numbers-with-advertising-giants-reddit-and-x/) (2026-12-03). Melurna's research page returned **403**, so there is no primary check.
- Numbers: 8 banks notified, 1 removed the code (TechCrunch).
- Notes: ✅ Context: the FTC wrote in July 2024 that hashing does not make data anonymous ([FTC](https://www.ftc.gov/policy/advocacy-research/tech-at-ftc/2024/07/no-hashing-still-doesnt-make-your-data-anonymous)). Northwest said "It is not standard bank practice to share this information" and paused the campaign. Reddit said it bans advertisers from sending sensitive data and that the data is hashed. CIT/First Citizens, X and Acoustic did not respond. Keep "according to TechCrunch" throughout. This is outside the 72h window (Dec 3).

### 6. US Attorney General: no evidence Nvidia committed crimes ✅
- Claim: On NBC's Meet the Press (Dec 6, 2026), Todd Blanche, US Attorney General, said "We don't have evidence that Nvidia is violating our criminal laws" and called Nvidia "a good corporate citizen". Based on watching the hearing, he did not believe Huang or Nvidia broke any laws. He said the department has "multiple investigations" into how customers get Nvidia products into China, allegedly with false paperwork given to Nvidia. The department will keep monitoring Nvidia's compliance program.
- Checked against: [NBC News](https://www.nbcnews.com/politics/justice-department/attorney-general-todd-blanche-evidence-nvidia-ceo-jensen-huang-crimes-rcna613080) (the network's own report of its interview), [TechCrunch](https://techcrunch.com/2026/12/06/attorney-general-todd-blanche-doesnt-think-nvidia-committed-any-crimes/)
- Numbers: none.
- Notes: Title as NBC and TechCrunch give it: "U.S. Attorney General Todd Blanche" (not "acting"). The Face the Nation appearance is via TechCrunch only 🟡. According to NBC, Nvidia was previously subpoenaed as a witness, not a subject, in probes involving Megaspeed and Super Micro. **The Lutnick/CBS sub-claim is dropped** (see below).

### 7. Vibe-coding startup Anything shuts down its AI app builder ✅
- Claim: Anything's closure page: the editor is turned off on December 11 (published apps stay live), hosting stops and apps go offline on January 4, and unexported projects, databases, assets and secrets are "permanently deleted" on March 4. "Move to Replit (recommended)."
- Checked against: [Anything closure notice](https://www.anything.com/docs/closure), [TechCrunch](https://techcrunch.com/2026/12/06/vibe-coding-startup-anything-shuts-down-its-ai-app-builder-a-year-after-reaching-100m-valuation/)
- Numbers: Dec 11, 2026; Jan 4, 2027; Mar 4, 2027 (the years are from TechCrunch; the closure page shows only month and day). 🟡 $11M raised at a $100M valuation in Sept 2025 (TechCrunch).
- Notes: 🟡 Via TechCrunch only: the email quote "It will no longer be an AI app builder"; Skydive winding down Jan 4 (not on the closure page); Rocket's shutdown days earlier. TechCrunch does not link the two shutdowns, so don't imply a trend as fact. Founders and investors didn't comment.

### 8. GitHub will require expiring user tokens for new GitHub Apps and OAuth apps ✅
- Claim: From January 5, 2027, on GitHub.com and GHE.com, newly registered GitHub Apps and OAuth apps support only expiring user access tokens; the opt-out setting goes away. The tokens expire after eight hours and the app uses a refresh token to get a new one. Tokens already issued are not affected.
- Checked against: [GitHub Changelog](https://blog.github.com/changelog/2026-12-04-require-expiring-user-tokens-for-new-github-apps-and-oauth-apps-ga-ga/) (2026-12-04)
- Numbers: 8 hours; Jan 5, 2027.
- Notes: Expiring tokens were already the default for new apps; what changes is that new apps can no longer opt out. The changelog says nothing about existing apps changing.

### 9. NSA reportedly asked AI labs to pause cryptography research 🟡
- Claim: According to The New York Times (as cited by Gizmodo, Dec 3, 2026), the NSA asked Anthropic and OpenAI to pause their cryptography research and to keep future work in small teams that coordinate regularly with the agency.
- Checked against: [Gizmodo](https://gizmodo.com/nsa-asks-ai-labs-to-please-stop-trying-to-break-cryptography-2000848817) (secondary; it links the NYT). Reuters and CS Monitor were not readable (403/blocked).
- Numbers: none.
- Notes: Recommend **merging into item 1** as one "reportedly" sentence rather than a separate item. Gizmodo quotes no NSA, OpenAI or Anthropic response. Its further claims (FT on Anthropic's quantum paper, The Information on OpenAI walling off its work) are third-hand, so don't use them.

### 10. FreeCAD 26.3 ships and moves to three releases a year ✅
- Claim: FreeCAD 26.3 follows 1.1 ("nothing was skipped and nothing was renamed"). It is the first release on a schedule of three releases a year with calendar-based version numbers; the next is 27.1. New features: editing several documents at once, each with its own undo/redo stack; fine-grained background recomputes; a Mass Properties command; 3+2 indexed machining in CAM; builds against OpenCASCADE 8 while keeping OpenCASCADE 7 compatibility.
- Checked against: [FreeCAD release notes (GitHub)](https://github.com/FreeCAD/FreeCAD/releases/tag/26.3)
- Numbers: **published 2026-12-03** (GitHub API `published_at: 2026-12-03T15:07:52Z`, so the year is confirmed).
- Notes: none.

### 11. The race to keep satellites in very low Earth orbit with "air-breathing" engines ✅
- Claim: ✅ DARPA's Otter program aims to demonstrate "air-breathing" electric propulsion, which harvests ambient low-density air, ionizes it and accelerates it to make thrust without carrying conventional propellant. It targets VLEO at 90–450 km and will end with a long-duration (over one year) flight demonstration ([DARPA Otter](https://www.darpa.mil/research/programs/otter)).
  🟡 According to [MIT Technology Review](https://www.technologyreview.com/2026/12/04/1150807/air-breathing-electric-propulsion-race-for-very-low-earth-orbit/) (David Hambling, 2026-12-04): Redwire is building the Otter satellite (test launch planned for 2027, long flight in 2028); Spain's Kreios Space, which has $9M from the NATO Innovation Fund, has an engine cleared for launch but no launch date; India's Bellatrix plans a 2028 launch; China declared VLEO a national scientific priority this year. Conventional thrusters typically use xenon, which runs out.
- Numbers: VLEO is ~100–400 km per MIT TR, while DARPA says 90–450 km. Name the source for whichever range you use.
- Notes: This is a feature article, not a news event. DARPA's page doesn't name Redwire; Redwire's role is secondary only.

## Dropped
- **Item 6 sub-claim: "Reuters (Dec 6) reported that the NSA is weighing restrictions on AI-powered cryptography work"** ⛔. The page is blocked and was never read, so the content can't be checked.
- **Item 6 sub-claim: "none of the three parties has confirmed or denied"** ⛔. It rests only on search summaries. Gizmodo simply quotes no response; write "did not comment in the report" at most, or leave it out.
- **Item 7 sub-claim: CBS/The New Republic report that Lutnick interfered in Commerce probes of Nvidia (and the spokesperson's "completely false")** ⛔. It rests on anonymous sources, second-hand via TNR; TechCrunch and NBC don't mention it. Leave it out.
- (Not an item) The "0.68–0.7 perplexity pause threshold" framing from secondary sites ⛔. It contradicts the primary OpenAI text.

## Writer checklist (corrections vs 01-haberler.md)
1. Item 1: no algorithm names; "lattice" only as "unrelated to Anthropic's lattice cryptography papers" or not at all.
2. Item 2: "perplexity and other measurements", not "pretraining loss" alone; 0.68–0.7 is a predicted capability window, not a cap; the OpenAI post is Nov 22 "Perplexity and Intelligence".
3. Item 3 (TSMC): the headline must not state "$100B added" as fact; attribute it to Wei via TechCrunch, mark 🟡, and don't state the $365B total or that $265B includes it.
4. Item 5: whole item 🟡, "according to TechCrunch"; the FTC line can carry its own link.
5. Item 6 (NSA): merge into item 1 as "reportedly" context; no Reuters claim.
6. Item 7: drop Lutnick/CBS.
7. Item 8: Skydive, the $100M valuation and Rocket are 🟡 via TechCrunch.
8. Item 11: name the source for the altitude range.
