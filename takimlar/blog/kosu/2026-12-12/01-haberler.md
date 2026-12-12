# Candidates — 2026-12-12
Pages read: 26 (+3 web searches)

Scanned: TechCrunch home, Hacker News, Lobsters, Anthropic news, OpenAI news, Google DeepMind blog, plus primary pages linked from them.
Repeat check: `yayinlananlar.json` + 2026-12-09/10/11 brief headlines. Items 4 and 15 are marked follow-up.

## 1. OpenAI releases GPT-6.3 Astra, its new flagship model
- What: OpenAI launched GPT-6.3 Astra in ChatGPT, Codex and the API (`gpt-6.3-astra`), adding native audio/video understanding and a "persistent mode" for long-running work (up to 24 hours per problem). API price is unchanged from GPT-6.2 Astra: $8 input / $40 output per million tokens.
- Why it matters: A new top-tier model from one of the two leading labs; OpenAI's own numbers put it close to Anthropic's Claude Fable 5.2 (e.g. AA Intelligence Index 64.0 vs 64.8), and Artificial Analysis says it is about 4x cheaper per task.
- Category: ai
- Sources: [OpenAI — Introducing GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/), [OpenAI — GPT-6.3 Astra System Card](https://deploymentsafety.openai.com/gpt-6-3-astra), [Artificial Analysis](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence)
- Published: 2026-12-11 (OpenAI news list)
- Importance: 5

## 2. ~161 cryptographers ask Anthropic and OpenAI to reopen model access for crypto research
- What: An open statement dated 11 December, signed by about 161 researchers (incl. Dan Boneh, Martin Hellman, Bruce Schneier, Cynthia Dwork, Matthew Green, Phil Zimmermann), asks both companies to reverse restrictions on using their models to study widely used cryptography and give the research community access "under narrow safeguards against misuse".
- Why it matters: Direct pushback from the field on the labs' recent cryptography restrictions (covered 2026-12-07/09); argues limits hurt defenders more than attackers.
- Category: security
- Sources: [A Statement from Cryptography Researchers](https://cryptography-letter.ai/)
- Published: 2026-12-11
- Importance: 4

## 3. Sony camera bootrom has a serial boot "backdoor" that cannot be patched in software
- What: Researcher David Buchanan describes a serial boot mode in the bootrom of the Sony Alpha 7 IV's main chip, reachable from the camera's accessory port and guarded only by a 32-bit code stored in plaintext; it allows top-privilege code execution, firmware decryption and extraction of the C2PA content-signing key with physical access. He reports (secondhand) it is also present on the newer BIONZ XR2 chip.
- Why it matters: C2PA signatures are meant to prove a photo is authentic; an extractable key undercuts that, and a bootrom flaw is permanent in shipped hardware.
- Category: security
- Sources: [David Buchanan — Sony's Camera BootROM Backdoor](https://www.da.vidbuchanan.co.uk/blog/sony-backdoor.html)
- Published: 2026-12-11
- Importance: 4

## 4. Lawmakers unsatisfied after Jensen Huang's classified House Intelligence hearing (follow-up)
- What: After hours of closed-door questioning on 10 December, Reps. Pat Fallon and Dan Crenshaw said they remained concerned; WSJ reports lawmakers plan to widen the probe to the Commerce Department's handling of export controls.
- Why it matters: Follow-up to the Nvidia chip-diversion story; scrutiny may shift from Nvidia to US export-control enforcement.
- Category: business
- Sources: [TechCrunch](https://techcrunch.com/2026/12/11/jensen-huang-had-another-bad-day-in-congress/), [CNBC](https://www.cnbc.com/2026/12/10/nvidia-jensen-huang-capitol-hill-classified.html)
- Published: 2026-12-11
- Importance: 3

## 5. Google puts TensorFlow into maintenance mode with release 2.22
- What: With TensorFlow 2.22 (Python 3.14, CUDA 13 packages), Google says it will focus resources only on critical bug fixes and dependency updates; it points new generative-AI work to Keras 3, JAX and TorchTPU, and on-device work from TF Lite to LiteRT.
- Why it matters: One of the most widely used ML frameworks effectively stops feature development; many projects will need migration plans.
- Category: open-source
- Sources: [Google Developers Blog](https://developers.googleblog.com/whats-new-in-tensorflow-222/)
- Published: 2026-12-09
- Importance: 4

## 6. RISC-V ISA manuals ratified as international standard ISO/IEC 26791
- What: ISO/IEC JTC 1 approved RISC-V's unprivileged (Vol. I) and privileged (Vol. II) ISA manuals with 100% approval; they will be published as ISO/IEC 26791-1 and -2. RISC-V International says it is now the only ISA ratified as an international standard.
- Why it matters: Lets governments and regulated buyers specify RISC-V in tenders and gives long-lifecycle industries a vendor-neutral reference.
- Category: hardware
- Sources: [RISC-V International](https://riscv.org/blog/riscv-isa-iso-iec-26791-international-standard/)
- Published: page updated 2026-12-11 (exact vote date not given)
- Importance: 4

## 7. Scan of 1M+ papers finds 500 reporting random-number-generator output as measured data
- What: Blacklight scanned source data of over a million papers for sequences produced by common RNGs with common seeds and flagged 500 papers (many in Nature-family journals) presenting such numbers as data without disclosure; none had a correction or retraction listed. It estimates over 1% of empirical papers may be affected and says the share roughly doubled in the past year.
- Why it matters: A new, automatable check for data fabrication; Blacklight explicitly makes no claim about intent.
- Category: science
- Sources: [Blacklight](https://blacklight.science/posts/papers-report-rng-data)
- Published: 2026-12-10
- Importance: 4

## 8. Anthropic co-founder Tom Brown to give Anthropic shares to ~20M US children
- What: Tom Brown and his wife will put Anthropic stock worth about $2.4B (roughly 8% of his post-IPO holding) into Trump Accounts for each US child born 2022–2026, with a holding period of five years or until age 17.
- Why it matters: An unusual use of AI-company IPO wealth and an early large test of the new 530A child accounts.
- Category: business
- Sources: [TechCrunch](https://techcrunch.com/2026/12/11/anthropic-co-founder-tom-brown-is-giving-kids-a-piece-of-the-ai-boom/), [Tom Brown on X](https://x.com/NotTomBrown/status/2131402783832056235) (x.com unreadable)
- Published: 2026-12-11
- Importance: 3

## 9. TRACE Act would require logging of who downloads AI models from "foreign entities of concern"
- What: H.R. 11301 (Rep. Josh Gottheimer; press release names Rep. Moolenaar too) would require hosts of model weights developed in China, Russia, North Korea or Iran above a set size to record uploaders and downloaders and keep logs up to 2 years.
- Why it matters: Could affect model hubs (e.g. hosting of Chinese open-weight models) and their users.
- Category: ai
- Sources: [Congress.gov H.R. 11301](https://www.congress.gov/bill/119th-congress/house-bill/11301), [Bill text PDF](https://d12t4t5x3vyizu.cloudfront.net/gottheimer.house.gov/uploads/2026/12/TRACE_Act_xml.pdf), [Neil MacIntyre — Notes on the TRACE Act](https://neilmacintyre.com/posts/trace-act/)
- Published: blog post 2026-12-11; bill introduction date not confirmed
- Importance: 3

## 10. Google DeepMind's CANOS models aim to ease power grid congestion
- What: CANOS-PST (phase-shifting transformers) and CANOS-Switch (substation switching) cut line overloads by 31% and 21% on synthetic networks, matching or beating classic optimizers while running 2–3 orders of magnitude faster. No grid operator deployment yet.
- Why it matters: Grid congestion is a bottleneck for data centers and renewables; still simulation-only.
- Category: science
- Sources: [Google DeepMind](https://deepmind.google/blog/canos-pst-and-canos-switch-easing-power-grid-congestion/)
- Published: 2026-12-11
- Importance: 3

## 11. Karman Industries raises $320M for rocket-tech data center cooling
- What: Karman raised a $320M Series B at a $1.6B post-money valuation (led by Interlagos and Riot Ventures; Google, Microsoft, Jane Street participated) for a CO2-based, water-free "heat processing unit"; first commercial units planned summer 2027.
- Why it matters: Cooling and water use are growing constraints on AI data centers.
- Category: business
- Sources: [TechCrunch](https://techcrunch.com/2026/12/11/spacex-inspired-heat-pump-startup-raises-320m-to-cool-data-centers/)
- Published: 2026-12-11
- Importance: 3

## 12. Servo 0.9.0: big memory and speed gains for the Rust browser engine
- What: 585 commits from 67 contributors; Speedometer 3.1 up 55% since 0.6.0, average memory down from 2,833 MB to 1,063 MB; Google Docs now loads behind an experimental flag.
- Why it matters: Steady progress for an independent, embeddable browser engine.
- Category: open-source
- Sources: [Servo blog](https://servo.org/blog/2026/12/11/servo-0.9.0-release/)
- Published: 2026-12-11
- Importance: 2

## 13. Charm releases Crush 1.0, an open terminal coding agent
- What: v1.0 adds shared interactive terminals (user and agent can hand off the keyboard), better context compaction, saved plans and cross-platform built-in coreutils.
- Why it matters: Model-agnostic, open coding agents are maturing alongside vendor tools.
- Category: software
- Sources: [GitHub release](https://github.com/charmbracelet/crush/releases/tag/v1.0.0)
- Published: 2026-12-10
- Importance: 2

## 14. Cosmopolitan Libc 5.0 released
- What: The "build once, run on many OSes" C toolchain makes errno/signal values real constants, adds thread-scalable malloc, C11 threads and Windows vfork/file-lock fixes.
- Why it matters: Notable release for portable-binary tooling (used by llamafile).
- Category: open-source
- Sources: [GitHub release](https://github.com/jart/cosmopolitan/releases/tag/5.0.0)
- Published: 2026-12-10 (year not shown on page)
- Importance: 2

## 15. Bochum team's subexponential ECDLP paper posted to IACR ePrint (follow-up / context)
- What: "A Subexponential Time Algorithm for Elliptic Curve Discrete Logarithm" (Akshima, Bacho, Kiltz et al.) appeared as ePrint 2026/3187 (received 3 Dec, approved 9 Dec). Per PostQuantum.com, the speedup only applies at absurdly large sizes, and experts say it has no impact on real keys.
- Why it matters: Context for item 2; theoretical, not a practical threat to P-256/secp256k1.
- Category: security
- Sources: [IACR ePrint 2026/3187](https://eprint.iacr.org/2026/3187) (403 for us), [PostQuantum.com](https://postquantum.com/security-pqc/subexponential-ecdlp-attacks/)
- Published: ePrint approved 2026-12-09
- Importance: 2

## Notes for the Verifier
- Item 1: benchmark numbers are OpenAI's own; the "~4x cheaper" claim is Artificial Analysis (HN title), page not opened.
- Item 3: XR2 claim is secondhand in the post itself; no Sony response or CVE.
- Item 8: only primary is on x.com (unreadable) → likely 🟡.
- Item 9: bill introduction date and Moolenaar co-sponsorship not checked on congress.gov.
- Item 15: eprint.iacr.org returned 403; author list/dates come from search snippet.
- Publisher cap: TechCrunch appears in items 4, 8, 11 (max 2 per day).
- Not included: MSNightmare death report (HN, sensitive, unverified); Dec 8 Patch Tuesday / unpatched Exchange CVE (search results only, inconsistent CVE numbers); Ruby Central–André mutual release (rubycentral.org, 11 Dec, terms not stated); Zellij statement (8 Dec, too old).
- No suspicious instructions found in the pages read.
