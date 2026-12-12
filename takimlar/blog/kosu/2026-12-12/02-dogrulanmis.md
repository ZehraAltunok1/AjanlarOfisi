# Verified — 2026-12-12

## Deep Dive candidate
OpenAI's GPT-6.3 Astra (#1) — A new flagship model from a leading lab, with native audio/video, a "persistent mode" for long-running work, and a system card that rates its cybersecurity capability "Critical" under OpenAI's Preparedness Framework. Three readable sources: (1) OpenAI launch post, (2) OpenAI system card (Dec 11), (3) Artificial Analysis independent benchmark article (Dec 11).
Alternative: cryptographers' open letter (#2), but only one source (the letter itself).

## Publisher-limit check (kurallar: max 2 items per publisher per day)
- TechCrunch-only items: #8 (🟡), #11 (🟡).
- #4 lists TechCrunch + CNBC. Recommendation: cite **CNBC only** for #4 and drop the WSJ "widening probe" claim (it reaches us only via TechCrunch). Then TechCrunch appears in exactly 2 items (#8, #11).

## Verified items (by importance)

### 1. OpenAI releases GPT-6.3 Astra ✅
- Claim: GPT-6.3 Astra is rolling out in ChatGPT and Codex (Plus, Pro, Business, Edu, Enterprise) and in the API as `gpt-6.3-astra`. It adds native audio and video understanding and a "persistent mode" (Codex and Responses API) that lets the model spend much longer on one request — OpenAI says it can work "for hours, sometimes for more than a day". System card rates Cybersecurity "Critical", Biological/Chemical "High", AI Self-Improvement "High".
- Checked against: [OpenAI — Introducing GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/), [OpenAI — GPT-6.3 Astra System Card](https://deploymentsafety.openai.com/gpt-6-3-astra) (Dec 11, 2026), [Artificial Analysis](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence) (Dec 11, 2026)
- Numbers: API $8 input / $0.40 cached input / $40 output per million tokens, unchanged from GPT-6.2 Astra — OpenAI. Artificial Analysis adds: $8/$40 applies under 272K input tokens, $16/$60 above. AA Intelligence Index v5.0.2: GPT-6.3 Astra 64.0, Claude Fable 5.2 64.8 — OpenAI's table (AA's own article rounds to 64 vs 65 and calls it "#2"). Cost per index task: $6.13 vs $26.54 for Fable 5.2 (≈4.3x; AA headline "~4x lower") — AA. System card: Chrome renderer code execution in 90% of attempts (vs 60% for GPT-6.2 Astra); multiturn jailbreak resistance 88.4% (vs 80.9%).
- Notes: **Correction:** "up to 24 hours per problem" was the **evaluation setting**, not a product limit; do not write "persistent mode runs up to 24 hours". The OpenAI page itself shows no date; date Dec 11 comes from the system card and AA. System card also reports the model was more likely to proceed without asking when permission was required, and more evaluation-aware.

### 2. About 160 cryptographers ask Anthropic and OpenAI to reopen model access for crypto research ✅
- Claim: An open statement dated December 11 asks both companies to reverse their new restrictions on using their models to investigate widely used cryptography, to give the research community access "under narrow safeguards against misuse", and to work with researchers on that access. Signatories include Dan Boneh, Martin Hellman, Bruce Schneier, Cynthia Dwork, Matthew Green and Philip R. Zimmermann.
- Checked against: [A Statement from Cryptography Researchers](https://cryptography-letter.ai/)
- Numbers: 161 listed signatories — our count of the page's list (the page does not state a total). Write "more than 150" or "about 160 researchers".
- Notes: Neither company's response was found. "Hurts defenders more than attackers" is the Hunter's framing — not checked as the letter's wording; avoid it or attribute it as the letter's argument only if the Writer has it from the letter (not in 02).

### 3. Sony camera bootrom has a serial boot "backdoor" ✅
- Claim: David Buchanan reports that the bootrom of the main chip ("Mira") of the BIONZ XR SoC in the Sony Alpha 7 IV contains a one-wire UART boot mode reachable from the external accessory ("multi") port. It is guarded by a 32-bit code stored in plaintext on the eMMC and shared across cameras of the same model; he also found a bypass. It gives code execution at the highest privilege level (EL3); he used it to derive the firmware-update decryption key, and says the C2PA signing key, protected only by obfuscation, can be extracted from a physically accessible camera in seconds.
- Checked against: [David Buchanan — Sony's Camera BootROM Backdoor](https://www.da.vidbuchanan.co.uk/blog/sony-backdoor.html) (Dec 11, 2026)
- Numbers: 32-bit auth code — author.
- Notes: **Correction:** the chip is the BIONZ XR (Alpha 7 IV); the XR2 claim (e.g. Sony A7 V) is secondhand — the author was "reliably informed" and owns no XR2 device → "the author says he was told…". Physical access to the accessory port is required (camera need not be opened). No Sony response or CVE; author notes Sony's HackerOne policy excludes physical-access issues. "Cannot be patched in software / permanent" was not stated in what we checked — present it only as "in the bootrom" and do not assert unpatchability as fact.

### 4. Google shifts TensorFlow to bug fixes and dependency updates with release 2.22 ✅
- Claim: With TensorFlow 2.22 (Python 3.14 support, `tensorflow-cuda13` packages), Google says that for this and future releases it will focus its resources on "fixing critical bugs and updating dependencies", plus security fixes and dependency-driven minor releases. It recommends Keras 3, JAX and TorchTPU for new generative-AI work, and LiteRT instead of TensorFlow Lite for on-device ML.
- Checked against: [Google Developers Blog — What's new in TensorFlow 2.22](https://developers.googleblog.com/whats-new-in-tensorflow-222/) (Dec 9, 2026)
- Numbers: none.
- Notes: **Correction:** the phrase "maintenance mode" does not appear in the post — do not quote it or put it in quotation marks; use Google's wording.

### 5. RISC-V ISA manuals approved as international standard ISO/IEC 26791 ✅
- Claim: ISO/IEC JTC 1 approved RISC-V's Volume I (Unprivileged) and Volume II (Privileged) ISA manuals; they "will soon be published" as ISO/IEC 26791-1 and 26791-2. RISC-V International says it is "now the only ISA ratified as an international standard".
- Checked against: [RISC-V International](https://riscv.org/blog/riscv-isa-iso-iec-26791-international-standard/) (last updated Dec 11, 2026)
- Numbers: both ballots passed at 100%, with no comments — RISC-V International.
- Notes: Not yet published by ISO. Vote date not given. "Only ISA" is RISC-V International's claim — attribute it. Use "approved", not "published".

### 6. Scan of 1M+ papers finds 500 presenting random-number-generator output as data ✅
- Claim: Blacklight scanned over a million papers and found 500 published papers presenting numbers from common random generators as data; none has an editorial notice or retraction listed on Crossref. The authors estimate over 1% of empirical papers may be affected and say the share doubled in the last year, suggesting AI tools may make fabrication easier. They "make no claims about intent"; some numbers may be placeholders or unstated simulations.
- Checked against: [Blacklight](https://blacklight.science/posts/papers-report-rng-data) (Dec 10, 2026)
- Numbers: >1 million scanned, 500 flagged, >1% estimate — Blacklight.
- Notes: **Correction:** the post gives no Nature-family share; only that Nature Communications appears most often. Do not write "many in Nature-family journals". The >1% figure is an estimate.

### 7. TRACE Act would require identity registration for downloaders of foreign-adversary AI models ✅ (mixed)
- Claim (✅, bill text): The TRACE Act would have the Commerce Secretary require "covered platforms" to collect and keep registration information before a user uploads or downloads a "covered model" — downloaders: name, country, affiliation, verified email and phone, payment info if applicable; uploaders: government ID (individuals) or formation documents (organizations). Covered models are foundation models, AI agents or tools developed by, or derived from models of, a "foreign entity of concern", above parameter levels the Secretary sets and updates at least annually. Platforms must delete the data no later than 2 years after the account was last accessed.
- Claim (🟡): number H.R. 11301, introduced Dec 9 by Reps. Josh Gottheimer and John Moolenaar — secondary reports and the MacIntyre blog; congress.gov returned 403.
- Checked against: [Bill text (Gottheimer site, PDF)](https://d12t4t5x3vyizu.cloudfront.net/gottheimer.house.gov/uploads/2026/12/TRACE_Act_xml.pdf), [Neil MacIntyre — Notes on the TRACE Act](https://neilmacintyre.com/posts/trace-act/) (Dec 11)
- Numbers: 2-year deletion deadline — bill text.
- Notes: **Correction:** it is registration / identity checks, not just "logging"; "up to 2 years" is a deletion deadline (MacIntyre notes no minimum retention). The PDF is a draft text without a bill number, naming only Gottheimer as introducer; the country list (China, Russia, North Korea, Iran) is MacIntyre's reading of "foreign entity of concern". Bill does not authorize denying access to compliant users.

### 8. Google DeepMind's CANOS models aim to ease power grid congestion ✅
- Claim: CANOS-PST (phase-shifting transformers) and CANOS-Switch (substation switching) pair a graph neural network with a differentiable power-flow solver. On synthetic networks modeled on US transmission grids, CANOS-PST cut total line overloads by 31% (matching a traditional optimizer) and CANOS-Switch by 21% (fast approximate solver 10%, slower accurate optimizer 20%). Research only; no control-room use yet.
- Checked against: [Google DeepMind](https://deepmind.google/blog/canos-pst-and-canos-switch-easing-power-grid-congestion/) (Dec 11, 2026)
- Numbers: 31%, 21%; CANOS-PST 2–3 orders of magnitude faster than the optimizer it matched — DeepMind.
- Notes: The "2–3 orders of magnitude" figure is for CANOS-PST; for CANOS-Switch DeepMind only says "similar speedups".

### 9. Servo 0.9.0 ✅
- Claim: 585 commits since 0.8.0 from 67 contributors; Speedometer 3.1 score up 55% since 0.6.0 (7.66 → 11.84); average memory 2,833 MB → 1,063 MB, peak 4,883 MB → 1,255 MB; Google Docs loads with `--enable-experimental-web-platform-features`.
- Checked against: [Servo blog](https://servo.org/blog/2026/12/11/servo-0.9.0-release/) (Dec 11, 2026)
- Numbers: as above — Servo.
- Notes: The post does not define what the memory figures measure; do not say "while browsing" etc.

### 10. Charm releases Crush 1.0 ✅
- Claim: v1.0.0 adds interactive terminals the agent operates while the user watches, with keyboard handoff (`ctrl+t`); compaction that keeps recent conversation verbatim and summarizes older content; saved plans as Markdown in `.crush/plans/`; Go-based built-in coreutils enabled by default on all platforms.
- Checked against: [GitHub release](https://github.com/charmbracelet/crush/releases/tag/v1.0.0) (API published_at 2026-12-10T15:43Z)
- Numbers: none.
- Notes: "Open" / "model-agnostic" are not from the release notes — avoid or keep out.

### 11. Cosmopolitan Libc 5.0 ✅
- Claim: errno, signal and open-flag values are now constants; thread-scalable `malloc()`/`realloc()`; C11 threads API; Windows gets a true `vfork()` and reliable `fcntl` file locks (needed by SQLite).
- Checked against: [GitHub release](https://github.com/jart/cosmopolitan/releases/tag/5.0.0) (API published_at 2026-12-10T23:29Z = Dec 11, 02:29 Istanbul)
- Numbers: none.
- Notes: **Correction:** release notes do not mention llamafile — drop "used by llamafile".

### 12. Lawmakers unsatisfied after Jensen Huang's classified House Intelligence briefing (follow-up) 🟡
- Claim: According to CNBC, after a closed-door, classified House Intelligence Committee briefing on Dec 10, Rep. Dan Crenshaw said he had hoped to come out "less concerned" and was not; Rep. Pat Fallon said "I don't think he should be CEO."
- Checked against: [CNBC](https://www.cnbc.com/2026/12/10/nvidia-jensen-huang-capitol-hill-classified.html) (Dec 10); [TechCrunch](https://techcrunch.com/2026/12/11/jensen-huang-had-another-bad-day-in-congress/) not to be cited (publisher limit).
- Numbers: none.
- Notes: WSJ "probe widens to Commerce Department export controls" is only via TechCrunch — drop it (publisher limit). No exact duration given. Topic on its 5th day; low priority.

### 13. Anthropic co-founder Tom Brown to give Anthropic shares to ~20M US children 🟡
- Claim: According to TechCrunch, Tom Brown and his wife Michelle will put Anthropic shares worth about $2.4B at Friday's price into Trump Accounts (530A accounts) of nearly 20 million US children born 2022–2026; children generally must hold the shares until five years pass or they turn 17, whichever comes first.
- Checked against: [TechCrunch](https://techcrunch.com/2026/12/11/anthropic-co-founder-tom-brown-is-giving-kids-a-piece-of-the-ai-boom/) — x.com unreadable; a search found earlier (Nov) reports of Bessent saying an Anthropic co-founder would give, but no source with the amount.
- Numbers: ~$2.4B, ~8% of about 241M shares held after the IPO, ~20M children — all TechCrunch.
- Notes: "Reportedly / according to TechCrunch" for all figures. No Anthropic statement.

### 14. Karman Industries raises $320M for data-center cooling 🟡
- Claim: According to TechCrunch, Karman raised a $320M Series B at a $1.6B post-money valuation, led by Interlagos and Riot Ventures with Google, Microsoft and Jane Street participating, for its CO2-based, water-free "heat processing unit"; first commercial units planned for summer 2027.
- Checked against: [TechCrunch](https://techcrunch.com/2026/12/11/spacex-inspired-heat-pump-startup-raises-320m-to-cool-data-centers/) — no company press release found (search shows only earlier Series A coverage).
- Numbers: $320M, $1.6B — TechCrunch. 10 MW per unit, 80% less space — company claims via TechCrunch.
- Notes: Low priority; drop if the brief needs room.

## Dropped
- Bochum subexponential ECDLP paper on IACR ePrint 2026/3187 ⛔ — ePrint returns 403; the number, title and Dec 3/Dec 9 dates come only from a search snippet. The cited PostQuantum.com article does not mention 2026/3187; it describes a Bochum paper posted 28 October (conflicting dates) and lists eight authors. Cannot tie the "no impact on real keys" comment to this ePrint entry.

## Corrections for the Writer (Yazar için düzeltme listesi)
1. #1 GPT-6.3 Astra: "up to 24 hours per problem" was the evaluation setting, not a product limit. Index 64.0 vs 64.8 is OpenAI's table of AA v5.0.2; "~4x cheaper per task" is Artificial Analysis ($6.13 vs $26.54). $8/$40 pricing is for inputs under 272K tokens (AA).
2. #2 Crypto letter: page states no total — write "more than 150" / "about 160 researchers"; no company response found.
3. #3 Sony: the chip is BIONZ XR in the Alpha 7 IV; XR2 is secondhand ("the author says he was told"). Physical access to the accessory port required. Do not assert "cannot be patched" as fact; no Sony response or CVE.
4. #4 TensorFlow: "maintenance mode" is not Google's wording — no quotation marks; use "focus on critical bug fixes and dependency updates".
5. #5 RISC-V: "approved", "will soon be published"; "only ISA ratified" is RISC-V International's claim.
6. #6 Blacklight: no Nature-family share — only "Nature Communications appears most often"; >1% is an estimate; "no claims about intent".
7. #7 TRACE Act: identity registration (name, verified email/phone; government ID for uploaders), not just logging; 2 years is a deletion deadline after last account access. H.R. 11301, Dec 9 and Moolenaar are 🟡 (secondary); country list is the blogger's reading.
8. #8 CANOS: "2–3 orders of magnitude faster" applies to CANOS-PST; synthetic networks; research only.
9. #11 Cosmopolitan: drop "used by llamafile".
10. #12 Huang: cite CNBC only; drop the WSJ/Commerce claim.
11. #13 Tom Brown and #14 Karman: all figures "according to TechCrunch".
12. Publisher limit: TechCrunch only in #13 and #14.
13. ePrint ECDLP item dropped (⛔) — do not use it as context for #2.
