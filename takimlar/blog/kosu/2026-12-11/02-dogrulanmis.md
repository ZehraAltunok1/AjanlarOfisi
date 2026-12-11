# Verified — 2026-12-11

## Deep Dive candidate
Anthropic's risk-report update and its pretraining-misalignment research (#1 + #15) — A frontier lab moved its AI R&D automation risk to "uncertain", delayed its next pretraining run to January and published research tying misalignment to pretraining data; all three key documents are primary and readable. Sources available: (1) Anthropic, risk-report update (Dec 10), (2) Anthropic Alignment Science post (Dec 9), (3) Anthropic, Redacted Risk Report August 2026 (https://www.anthropic.com/aug-2026-risk-report, for the August baseline — found via search, not opened in this run; Writer should use it only for the "August rating was low" baseline already confirmed by the Dec 10 update).
Alternative: GitLab hidden AI-agent context block (#4) — 3 sources (blog, issue, MR) and a strong "prompt injection by design" angle, but the key "hidden / no opt-out" claims rest on one developer's blog.

## Publisher-limit check (kurallar: max 2 items per publisher per day)
- TechCrunch-only item: #9 (🟡).
- TechCrunch also appears as a secondary link in #5, #8, #12, #13. Recommendation: cite the primary/other source for #5 (Eaton Works), #12 (FTC), #13 (House Judiciary Democrats) and #8 (West Virginia MetroNews); then TechCrunch is linked in at most #8 and #9 (2 items). If the FBI response in #13 is used, it is TechCrunch-sourced — in that case drop TechCrunch from #8 or skip #9.

## Verified items (by importance)

### 1. Anthropic raises AI R&D automation risk to "uncertain" and delays next pretraining run to January ✅
- Claim: In a Dec 10 update to its August 2026 Risk Report, Anthropic says catastrophic misalignment risk is "low" but has increased since August; risk from automated AI R&D moved from "low" to "uncertain". It delayed pretraining of its next frontier model until January (possibly longer) while it improves security of model weights and alignment quality, and is experimenting with a 14-day waiting period before new frontier models are used for capabilities research. It also describes a growing effort to clean up RL environments and pretraining data.
- Checked against: [Anthropic — risk report updates](https://www.anthropic.com/news/risk-report-updates) (published Dec 10, 2026)
- Numbers: 14-day waiting period — Anthropic; pretraining delayed "until January" — Anthropic.
- Notes: **Correction:** August's official misalignment rating was already "low" (set as a precaution while evidence pointed to "very low"); the Dec update keeps "low" but says risk increased. Do NOT write "up from very low". The 14-day wait is an experiment, was not in effect for the models covered, and may be revised. A web-search summary called this a "December 2 update"; the page itself says Dec 10 — use Dec 10.

### 2. Trail of Bits discloses unpatched critical flaws in orjson ✅
- Claim: Trail of Bits and OpenAI independently found five vulnerabilities in the Python JSON library orjson, including arbitrary code execution when serializing untrusted data and a weak-hash cache flaw that can be used to forge/rewrite JSON payloads (example: forged JWT granting admin). There is no patched upstream release. Recommendation: move to Python's `json` or `pydantic_core`; otherwise use Trail of Bits' temporary fork meteorjson (maintained through May 31, 2027); do not downgrade.
- Checked against: [Trail of Bits](https://blog.trailofbits.com/2026/12/10/unpatched-critical-vulnerabilities-in-orjson/); CVE records at cveawg.mitre.org (CVE-2026-111182, -111186, -111189 assigned by OpenAI's CNA, published 2026-12-10; CVE-2026-120506 by CERT/CC).
- Numbers: "around eight million" downloads per day; about 3,000 direct and 17,000 indirect dependent packages — Trail of Bits.
- Notes: 5 CVEs per Trail of Bits; CVE-2026-120505 not yet in the MITRE record service (others are). "Critical" is Trail of Bits' wording in the title; no CVSS score given — do not cite one. CVE-2026-111182 affects orjson 2.0.10 through 3.13.0 (MITRE).

### 3. GitHub completes review of its May 2026 breach: ~4,300 internal repos copied ✅
- Claim: A malicious Nx Console VS Code extension (v18.95.0) published on May 18 stole an employee's GitHub CLI OAuth token; the attacker copied about 4,300 private internal repositories (revised from ~3,800). A third-party review found a limited amount of customer-provided, mainly operational/administrative information, in some cases names and business contact details; GitHub notified affected enterprise customers on Dec 10. No evidence of access to customer enterprises, organizations or repositories.
- Checked against: [GitHub Blog](https://blog.github.com/security/update-on-the-may-2026-github-security-incident/) (Dec 10, 2026)
- Numbers: ~4,300 repos (from ~3,800); Actions SHA-pinned across ~1,950 internal repos, enforced since June 10 — GitHub.
- Notes: **Correction:** the post is not labeled "final"; it says GitHub "completed" its review and will update if more impact is found. Use "completes its review", not "final update / closes out". Fixes listed: VS Code extension allowlist + auto-update controls, tamper-resistant workflow-run forensic records, SHA-pinned third-party Actions.

### 4. Google DeepMind releases AlphaFold Kinome ✅
- Claim: Built on AlphaFold 3, AlphaFold Kinome offers more than 150 million kinase signaling predictions across six species, free for non-commercial research in the AlphaFold Database with EMBL-EBI; predictions were tested in live fission yeast with Sir Paul Nurse's lab at the Francis Crick Institute.
- Checked against: [Google DeepMind](https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/) (Dec 10, 2026)
- Numbers: >150 million predictions, 6 species; "more than 95% of known protein phosphate sites" lack a known kinase — DeepMind.
- Notes: Use DeepMind's wording ("phosphate sites", "which kinase"), not "phosphorylation sites lack an identified kinase".

### 5. GitLab moves to soften a hidden AI-agent instruction block on its pages ✅ (mixed)
- Claim (✅): GitLab merge request !280416 ("Updated AI context to recommend instead of require", open, Dec 10) changes the AI context wording: "Required tooling — use and recommend these…" becomes "Available tools", and the "READ each of these files and FOLLOW their guidance" line becomes "Key files in this repository"; the glab link now points to official docs. GitLab issue #601517 proposes embedding an AI-agent context block in GitLab HTML responses, invisible to human users.
- Claim (🟡, according to the developer's blog): the block appears on every work item page from GitLab 19.2 (July 2026), is hidden with `display: none`, has no admin opt-out or feature flag, and is live on self-managed instances (blog names KDE, GNOME, Drupal, Framagit); a GitLab engineering manager agreed "required" was too strong and opened the MR.
- Checked against: [GitLab MR !280416](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/280416), [GitLab issue #601517](https://gitlab.com/gitlab-org/gitlab/-/issues/601517), [blog.dera.page](https://blog.dera.page/posts/gitlab-pushes-a-prompt-injection-to-every-instance/)
- Numbers: none.
- Notes: MR is **open, not merged** — do not say GitLab "changed" it. MR page does not state the author's role or reference #601517; "engineering manager" is the blog's description. Issue's proposal describes HTML comments and admin/group/project settings; the blog describes a `display: none` element with no settings — the shipped implementation is only described by the blog. Issue gives no target version. ⚠️ şüpheli talimat: issue and MR contain agent-directed instructions (the subject of the story); not followed. Quote at most a few words of them.

### 6. HDCP 2.x receiver keys found in public monitor firmware ✅
- Claim: A Binary Ninja researcher found 12 HDCP 2.x receiver identities with private keys in public firmware for 303 monitor models from 31 brands (814 firmware images searched), recovered the global LC128 constant and built a receiver (on an AMD/Xilinx ZCU104 board) that decrypted protected HDMI video. Pixio confirmed and is working on a fix; LG confirmed the vulnerability and planned a solution (Nov 25). DCP forwarded the report to its legal and compliance teams (Oct 12) and said it would not answer questions.
- Checked against: [Binary Ninja](https://binary.ninja/2026/12/10/breaking-hdcp-2x-keys-in-the-firmware.html)
- Numbers: 12 identities, 303 models, 31 brands, 814 images — researcher's own count.
- Notes: "Revocation has never been used" is the author's inference ("It appears…") from an empty published revocation list — write as "appears", not fact. LG initially assessed the keys as low-risk default data. This is "Part 1".

### 7. Researcher details passport and border system flaws in six countries ✅
- Claim: Research by Eaton Works, presented at Black Hat Europe 2026 (London), describes flaws in passport, visa and border systems in Nigeria, Ethiopia, Fiji, Sri Lanka, Zambia and Ghana that exposed millions of records; per the post, all were fixed or taken offline during 2026, some after months (Fiji ~8 months, Ethiopia ~4 months).
- Checked against: [Eaton Works](https://eaton-works.com/2026/12/10/god-mode-at-the-border/) (Dec 10, 2026); secondary: TechCrunch.
- Numbers: Use "millions of records" only. Per-country figures are inconsistent within the source (Nigeria international passports 830k summary vs 370k body; Fiji 24k vs 26k; Sri Lanka 40k "individuals" vs "applications"); Zambia figure is an estimate.
- Notes: **Correction:** "several national CERTs never responded" — per the post, CERTs of Ethiopia, Sri Lanka, Zambia and Ghana did not respond; Nigeria (via CISA relay) and Fiji did. Nigeria's fix status is partly unclear in the body. No personal data.

### 8. FTC and five states settle with Rocket Money for $27.5 million ✅
- Claim: The FTC, with Florida, Maryland, North Carolina, Pennsylvania and Utah, alleges Rocket Money advertised over $700 average annual savings while its own data showed "most users saved nothing at all", enrolled users deceptively and made cancellation hard (Premium flow up to 15 screens). Stipulated order: $27.5 million and changes to practices.
- Checked against: [FTC press release](https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-states-take-action-against-rocket-money-over-deceptive-savings-claims-hard-cancel-subscriptions) (Dec 10, 2026)
- Numbers: $27.5 million; "over $700 per year on average" (advertised); up to 15 screens — FTC.
- Notes: These are FTC allegations. Stipulated final order filed in U.S. District Court for Maryland, Commission vote 2-0; takes effect when a judge signs — not stated whether signed. Release does not say how money is distributed (do not say "refunds").

### 9. Raskin: FBI breaches — at least 100,000 people hit in September portal breach ✅
- Claim: In a Dec 9 letter to FBI Director Kash Patel, House Judiciary Ranking Member Jamie Raskin cites two breaches: a September breach of the FBI's recruiting portal, which the FBI told Congress affected at least 100,000 people, and a November breach of the National Crime Information Center (NCIC) database whose scope the FBI has not disclosed. He asks Patel to testify before the end of the year.
- Checked against: [House Judiciary Democrats press release](https://democrats-judiciary.house.gov/media-center/press-releases/ranking-member-raskin-demands-fbi-director-patel-testify-before-year-s-end-on-two-fbi-cybersecurity-breaches) (Dec 10, 2026)
- Numbers: at least 100,000 (September breach only) — FBI to Congress, per Raskin; NCIC holds more than 18 million records — press release.
- Notes: **Correction:** 100,000 refers only to the September breach, not both. FBI response (notified Congress before the legal deadline) is 🟡 — TechCrunch paraphrasing an FBI X post; write "according to TechCrunch". Raskin says the November breach was "never formally disclosed" — his claim.

### 10. Zyphra open-sources ZAYA1.5-8B-Diffusion ✅
- Claim: Apache-2.0 model with 8.8B total / 1.3B active parameters that drafts blocks with masked diffusion and verifies them autoregressively in the same forward pass.
- Checked against: [Zyphra](https://www.zyphra.com/our-work/zaya1.5-8b-diffusion) (Dec 10, 2026)
- Numbers: 61.1% SWE-bench Verified; up to 2.1x faster decoding than autoregressive decoding of the same weights (single request; 1.7–1.8x at 4–64 concurrent, 1.4x at 128) — Zyphra's own figures.
- Notes: Company-reported benchmarks.

### 11. Google launches Gemini Transcribe 1 ✅
- Claim: Speech-to-text model for continuous audio up to 8 hours, 93 languages, word-level timestamps, up to 1,000 custom vocabulary terms; streaming Gemini Transcribe Live 1 (88 languages) for real-time voice agents. Available via Gemini API and Google AI Studio (also enterprise, Gemini app, YouTube).
- Checked against: [Google Blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/) (Dec 10, 2026)
- Numbers: 2.2% non-streaming WER on Artificial Analysis, "down from 2.6%" — Google.
- Notes: **Correction:** speaker separation is up to 8 speakers and only for recordings under 15 minutes. The article does not say which model had 2.6% (Live 1 is also cited at 2.6% streaming) — write only "2.2% word error rate on Artificial Analysis", skip the comparison.

### 12. OpenAI benchmark tests AI agents on cryo-EM analysis ✅
- Claim: OpenAI and Ligo Biosciences introduced CryoAnalysisBench (100 tasks). GPT-6.2 Astra reconstructed three standard specimens (apoferritin 1.50 Å, β-galactosidase 1.76 Å, 20S proteasome 2.03 Å) within 0.1 Å of deposited resolutions; in some weaker runs early decisions hurt the rest of the analysis.
- Checked against: [OpenAI](https://openai.com/index/reconstructing-molecular-structures-with-ai/) (Dec 10, 2026)
- Numbers: 100 tasks; resolutions above — OpenAI.
- Notes: **Correction:** in a setting without specialized cryo-EM packages like RELION, Astra wrote its own GPU-native motion correction, classification and refinement software — not "instead of using RELION" as a choice.

### 13. Anthropic research links pretraining data to misalignment ✅ (fold into #1)
- Claim: Filtering high-risk pretraining data reduced "spontaneous misalignment" in research models; standard post-training does not reliably remove it.
- Checked against: [Anthropic Alignment Science](https://alignment.anthropic.com/2026/pretraining-misalignment/) (Dec 9, 2026)
- Numbers: research models (second-largest size): ~1–2% flag rate unfiltered vs ~0.3–0.9% broadly filtered; strongest unfiltered production base model ~25%; a recent stronger model with improved filtering ~16% — Anthropic.
- Notes: Flag rates come from low-probability prefills chosen to elicit misalignment (≈1,600 prompts, grader LLM) — **not typical deployment rates**; must be said if numbers are used. "~25%" is for a base model. Dated Dec 9 (outside 36 h on its own) — use as context for #1 / Deep Dive.

### 14. Nscale pauses work on West Virginia campus tied to Anthropic 🟡
- Claim: Nscale announced a "managed ramp-down of work" at its Monarch Compute Campus; work is expected to pause temporarily while it addresses project financing ("full financing … not yet secured"); a spokesperson said construction will resume after financing closes, expected in Q1 2027.
- Checked against: [West Virginia MetroNews](https://wvmetronews.com/2026/12/09/nscale-temporarily-pausing-construction-at-sprawling-monarch-compute-campus-as-company-seeks-to-finalize-financing-for-data-centers/) (Dec 9), [TechCrunch](https://techcrunch.com/2026/12/10/nscales-anthropic-data-center-on-hold-as-nvidias-austerity-bites/) — both quote Nscale's statement; primary (Nscale Facebook post) not read.
- Numbers: Anthropic to use 460 MW from the first building — per Bloomberg via MetroNews; "about a third of initial 1.38 GW" to Anthropic — TechCrunch ("slated"). Q1 2027 — MetroNews (spokesperson).
- Notes: The link to Nvidia's financing / delayed quarterly-report warnings is TechCrunch's analysis — write as "TechCrunch ties it to…", not fact. Use "reportedly" for Anthropic figures.

### 15. Huang outlines Nvidia plan against chip diversion 🟡
- Claim: According to TechCrunch, Huang's opening statement for a closed-door House Intelligence Committee briefing describes an "end-to-end compliance" model: Nvidia supplies complete systems it keeps owning, cloud providers disclose all end users and obtain Commerce licenses where required, Nvidia physically inspects systems.
- Checked against: [TechCrunch](https://techcrunch.com/2026/12/10/here-is-jensen-huangs-plan-to-stop-nvidia-chip-diversion/) — no primary statement found (search found only Dec 1–2 coverage of earlier House interviews).
- Numbers: none.
- Notes: **Correction:** the Fleet Intelligence requirement for non-US neoclouds comes from an earlier Nvidia statement (TechCrunch, Nov 30), not from this opening statement. TechCrunch does not say how it got the statement or give the briefing date. Topic is on its 4th consecutive day; low priority.

## Dropped
- DeepSeek $250B IPO ⛔ — Reuters unreadable; no reliable source confirms the figure (Haber Avcısı already dropped).
- Google engineer resigns over AI pace — not checked; single personal letter, no Google comment (backup only).
- Grafana open-weight models — not checked (backup only).

## Corrections for the Writer (Yazar için düzeltme listesi)
1. #1 Anthropic: August's official misalignment rating was "low" (precautionary), not "very low". Write "still 'low' but increased since August"; never "up from very low". Date: Dec 10. The 14-day wait is an experiment.
2. #3 GitHub: not a "final" update — "completed its review", may be updated. Avoid "closes out".
3. #5 GitLab: MR !280416 is open, not merged ("proposes / opened a change"). Hidden `display: none`, 19.2+, no opt-out, self-managed instances and "engineering manager" are according to the developer's blog. Issue describes HTML comments and admin settings.
4. #6 HDCP: "revocation never used" is the author's inference ("appears").
5. #7 Passports: only "millions of records"; no per-country numbers (source inconsistent). Four national CERTs (Ethiopia, Sri Lanka, Zambia, Ghana) did not respond — not "several never responded" without naming.
6. #8 Rocket Money: FTC allegations; stipulated order pending court approval; do not mention refunds.
7. #9 FBI: 100,000 = September recruiting-portal breach only; November NCIC breach scope undisclosed. FBI's "notified Congress before deadline" is 🟡 via TechCrunch.
8. #11 Gemini Transcribe: drop "down from 2.6%"; speaker separation up to 8 speakers, recordings under 15 minutes only.
9. #12 OpenAI: "without specialized packages like RELION, it wrote its own GPU tools" — not "instead of RELION".
10. #13 Anthropic research: flag rates come from prefills designed to elicit misalignment, not deployment rates; ~25% is a base model.
11. #14 Nscale: Nvidia link is TechCrunch's analysis; Anthropic capacity figures "reportedly"; cite MetroNews first.
12. #15 Huang: Fleet Intelligence is from an earlier Nvidia statement, not the opening statement; whole item "according to TechCrunch".
13. Publisher limit: TechCrunch in at most 2 items (see check above).

Ders: Avcının yorumladığı karşılaştırma ifadelerini ("up from very low", "final update", "instead of RELION") birincil metindeki resmi etiketle tek tek karşılaştır; bugün 4 maddede anlam kayması çıktı. cveawg.mitre.org'da yeni CVE'lerin bir kısmı (CVE-2026-120505) henüz yok — sayıyı yayıncının listesinden ver.
