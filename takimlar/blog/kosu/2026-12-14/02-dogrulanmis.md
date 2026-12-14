# Verified — 2026-12-14

Tally: ✅ 10 · 🟡 3 · ⛔ 1

**Publisher limit (max 2 items per publisher per day):** TechCrunch appears in items 1, 3, 6, 9 and 13. Only items 6 and 13 rely on TechCrunch alone. Suggested use: link TechCrunch in items 1 and 6 only; items 3 and 9 run on their primary sources alone; item 13 (Kara) is TechCrunch-only and should be left out of the brief (or replace TechCrunch in item 1, which loses the 🟡 attack details).

## Deep Dive candidate
NemesIIS (CVE-2026-142748) and the attacks on US government web servers — Microsoft's own record and CISA's catalogue confirm a critical, actively exploited ASP.NET flaw patched on Dec 8, and a second, separate IIS flaw exploited and patched on Dec 10, which explains the confusing identifiers in coverage. Three sources (MSRC x2, CISA KEV) are primary; the government-attack details are TechCrunch-only and must stay attributed.

Sourced background for the Deep Dive (use only this wording's meaning):
- KEV: CISA's Known Exploited Vulnerabilities catalogue; CVE-2026-142748 was added on 2026-12-09 with a due date of 2026-12-12 ([CISA KEV](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)).
- Where the flaw sits: MSRC's FAQ says it is in the ASP.NET runtime compilation pipeline of .NET Framework, which third-party applications can also use; .NET 5+ and .NET Core are not affected ([MSRC](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748)).

## Verified items (by importance)

### 1. Critical .NET Framework flaw "NemesIIS" exploited; attacks hit US government systems ✅ (mixed: attack details 🟡)
- Claim (✅): Microsoft published CVE-2026-142748 on 2026-12-08 as a ".NET Framework Remote Code Execution Vulnerability", Critical, CVSS 3.1 base 9.8, CWE-94 (code injection), exploitation "Yes", publicly disclosed "No". An unauthenticated attacker could send a crafted request to an affected ASP.NET application. Revision 2.1 (2026-12-09) says Microsoft had reliable evidence of attacks exploiting it. CISA added it to KEV on 2026-12-09 ("Microsoft .NET Framework Code Injection Vulnerability", due 2026-12-12).
- Claim (🟡, TechCrunch only): security firms SOCRadar and InfraWatch detected hacks against "at least 80 government systems"; attackers used Artex, which TechCrunch describes as an AI-powered tool that lets attackers act autonomously; per Reuters' review of the data, NASA, the National Park Service and the Department of Energy are among breached government domains; the US Patent Office confirmed a "very limited" breach; researcher Anurag Sen told TechCrunch at least 1,800 vulnerable federal .gov servers remain unpatched; who is behind it is unclear, and both firms say the operators wrote notes in Chinese; exploitation began within hours of disclosure.
- Checked against: [MSRC API record](https://api.msrc.microsoft.com/sug/v2.0/en-US/vulnerability?$filter=cveNumber%20eq%20'CVE-2026-142748'), [MSRC Update Guide](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748), [CISA KEV](https://www.cisa.gov/known-exploited-vulnerabilities-catalog), [TechCrunch](https://techcrunch.com/2026/12/14/a-fresh-wave-of-ai-led-hacks-hit-dozens-of-u-s-government-websites/) (2026-12-14, Zack Whittaker)
- Numbers: CVSS 9.8 — MSRC; KEV added 2026-12-09, due 2026-12-12 — CISA; "at least 80 government systems" — SOCRadar/InfraWatch via TechCrunch; "at least 1,800" unpatched federal .gov servers — Anurag Sen via TechCrunch.
- Notes:
  - **Product correction:** MSRC names the affected product as **.NET Framework (ASP.NET)**, not IIS; the record does not mention IIS. TechCrunch says "Microsoft web server software". Do not write "IIS flaw"; write "ASP.NET / .NET Framework flaw, nicknamed NemesIIS".
  - **"Emergency patch" wording:** MSRC lists it in the regular 2026-Dec release on Dec 8 (not out-of-band). Write "patched on Dec 8".
  - **Separate flaw (the avcı's "Dec 10 IIS fix"):** CVE-2026-105519, "Microsoft Internet Information Services Remote Code Execution Vulnerability", released 2026-12-10, Critical, CVSS 8.1, exploited "Yes", publicly disclosed "Yes"; rev. 2 (Dec 11) added Visual Studio 2017–2026 versions; CISA added it to KEV on 2026-12-10 (listed under product "Windows"). Source: [MSRC API](https://api.msrc.microsoft.com/sug/v2.0/en-US/vulnerability?$filter=cveNumber%20eq%20'CVE-2026-105519'), [CISA KEV](https://www.cisa.gov/known-exploited-vulnerabilities-catalog). It is a different CVE; do not merge the two. Nothing ties CVE-2026-105519 to the government attacks.
  - SOCRadar's own campaign page returned 403; Dark Reading not read. Search snippets mention other counts (532 servers in 56 countries, "1,300 hosts"); unverified — do not use.
  - Reuters is cited only through TechCrunch: use "according to TechCrunch, citing Reuters".
  - Our 2026-12-09 brief already mentioned Microsoft patching "a critical ASP.NET flaw"; the new angle is the attacks.

### 2. HCP Terraform still suspended; HashiCorp says a small subset of customers was affected (follow-up to 2026-12-09) ✅
- Claim: HashiCorp's Dec 11, 18:25 UTC update to bulletin HCSEC-2026-64 says "a small subset of customers" was impacted and notified directly, and HCP Terraform services "continue to be suspended" during security hardening ahead of restoration; no restoration date given. The status page (seen 2026-12-14) lists "Unauthorized access within the HCP Terraform environment" as Investigating, "ongoing for 5 days", affecting HCP Terraform and HCP Waypoint.
- Checked against: [HCSEC-2026-64](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-9-2026/78844), [HashiCorp Status](https://status.hashicorp.com)
- Numbers: "ongoing for 5 days" — status page as seen 2026-12-14.
- Notes: The new information since our 2026-12-09 coverage is the Dec 11 update (customers impacted; still suspended). The link to the CI breach is HashiCorp's own (same bulletin), not inferred. The bulletin does not mention HCP Waypoint; only the status page does. Status page content changes; write "as of December 14". No start time shown on the status page; do not compute dates beyond that.

### 3. Google launches Gemini "Agent" and an agentic Gemini Live ✅
- Claim: Google's post describes an "Agent" in the Gemini app: one continuous conversation; morning briefings; can add Calendar deadlines, draft Gmail replies, research products and prices; can call businesses (calling only in the US, Canada, Australia and New Zealand); users approve important actions such as sending messages or completing purchases. Launches in the US, Canada, Australia and South Korea at "no cost to eligible users", with more countries early next year. Gemini Live gets an upgrade powered by "Gemini 4 Live", free on Android and iOS, 70+ languages and dialects, excluding the UK and EEA "at this time".
- Checked against: [Google Blog](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/)
- Numbers: 70+ languages and dialects — Google.
- Notes: The Google page shows no date; the date 2026-12-14 comes from the TechCrunch URL (not needed as a link, see publisher limit). **Correction:** the calling country list (US, Canada, Australia, New Zealand) differs from the launch list (US, Canada, Australia, South Korea) — do not merge. Google Pay checkout is US-only. "Proactive" is fine (briefings/alerts are described), but the TechCrunch framing "takes on Muse and Instinct" is not verified — avoid competitor comparisons.

### 4. DeepSeek releases V4.1-Flash-1214 with background computer use ✅
- Claim: DeepSeek's update notes dated 2026-12-14 announce DeepSeek-V4.1-Flash-1214, "now live across Web, App & API" as `deepseek-flash`; API calling method and pricing unchanged; parallel tool calls; with an agent harness and granted permissions it can operate a computer in the background, read the screen and carry out a series of operations; "jointly trained on NVIDIA and Ascend 950DT GPUs".
- Checked against: [DeepSeek API Docs — Updates](https://api-docs.deepseek.com/updates/)
- Numbers (DeepSeek's own, self-reported): Terminal Bench 4.1: 61.1; Terminal Bench Science 0.1: 46.5; SWE-sweep: 13.1; OSWorld V2.1: 83.3 (official offline subset of 82 tasks, no internet); THU-ResearchMath: 65.7 (private set of 65 problems). Coding-agent scores used the Claude Code harness.
- Notes: No license or open-weights statement — do not say "open-weight" or "open-source". Benchmarks are self-reported; say so. OpenRouter page not read — do not link it.

### 5. Investigation alleges US firm Kryptos Logic supplied exploits to Predator spyware maker Intellexa ✅ (as allegations)
- Claim: Lighthouse Reports' investigation (2026-12-14), with Amnesty International's Security Lab, Mother Jones, Inside Story and Haaretz, alleges Kryptos Logic supplied zero-day exploits to Intellexa that were used to bypass security fixes; according to Amnesty's Donncha Ó Cearbhaill, it appears to have kept supplying Intellexa "until at least 2024". Kryptos Logic confirmed a past business relationship, said it stopped working with Intellexa after learning of the Treasury designation, and said some information "appeared to include assertions that are inaccurate".
- Checked against: [Lighthouse Reports](https://www.lighthousereports.com/investigation/hidden-exploits/)
- Numbers/dates: Commerce Entity List — July 2023; Treasury sanctions — March 2024 and September 2024 — all per Lighthouse.
- Notes: **Corrections to the candidate text:** not "possibly into 2024" but "until at least 2024" (Amnesty's assessment, attribute it). The two US actions are different: Commerce Entity List (July 2023) and Treasury sanctions (2024); Kryptos says it stopped after the Treasury designation, while Lighthouse says its exploits were still in use after the Commerce listing. All are allegations: use "alleges / according to the investigation". Partner outlets not read separately.

### 6. C4ADS researcher calls Megaspeed "the tip of the iceberg" (follow-up to Dec 3 and Dec 7 Nvidia coverage) 🟡 (report figures ✅)
- Claim (🟡): In a TechCrunch interview, Varun Vira of C4ADS says Megaspeed is "the tip of the iceberg" and that Foxconn-linked intermediaries "merit a closer look"; Megaspeed denies wrongdoing; Nvidia says it found no evidence of illicit transfers.
- Claim (✅): C4ADS' report "Covert Compute" (published 2026-09-09) describes Megaspeed International Pte. Ltd. as the largest Southeast Asian importer of NVIDIA hardware with US$4.6 billion in imports from 2022 to 2025; it says its beneficial owners "may have ties to" the PRC. It also reports Chinese universities and research institutions procured at least 56 restricted NVIDIA chips worth US$1.7 million between July 2025 and January 2026.
- Checked against: [C4ADS — Covert Compute](https://c4ads.org/reports/covert-compute/), [TechCrunch](https://techcrunch.com/2026/12/13/the-quiet-dc-outfit-that-helped-crack-open-megaspeed-says-its-just-the-tip-of-the-iceberg/)
- Numbers: $4.6B (2022–2025), 56 chips / $1.7M (Jul 2025–Jan 2026) — C4ADS.
- Notes: **Correction:** the avcı wrote "the report does not say chips reached China". The report does state in general that restricted NVIDIA chips "continue to reach China"; what it does not establish is that Megaspeed's imports reached China ("may have ties" is a possibility). Write it that way. Foxconn is not mentioned on the C4ADS page — attribute to the interview. Megaspeed's denial and Nvidia's statement are TechCrunch-only.

### 7. Bernstein and Lange: rumored P-256 "cube-root" attack machine is infeasible as described ✅
- Claim: In a statement dated 2026-12-14, Daniel J. Bernstein and Tanja Lange address a claim that AI found a way to build a machine that breaks any NIST P-256 key with 2^86 elliptic-curve computations. They say such a machine was already described in their 2012 paper "Non-uniform cracks in the concrete", and that building it takes 2^170 operations, it needs a table of 2^86 entries, and its latency is 2^86 — all infeasible. They recommend deploying post-quantum cryptography alongside elliptic-curve cryptography, not as a replacement.
- Checked against: [Project Bullrun statement](https://projectbullrun.org/statements/20261214-cuberoot.html) (exponents checked in page HTML: 2<sup>86</sup>, 2<sup>170</sup>)
- Numbers: 2^86, 2^170 — the statement.
- Notes: The authors do **not** claim P-256 is secure; they say the per-key computation count is "the wrong question". The word "unproven" is not theirs — they say that if a feasible attack exists, the lack of public evidence delays upgrades. Avoid "debunk". The statement also calls on the NSA to apologize for its 2021 advice; that is opinion — only under "Our take" if used. Lobsters link not needed.

### 8. Researcher discloses MediaTek mt_wifi router driver flaws, including WPA2/WPA3 authentication bypass ✅ (as the researcher's claims)
- Claim: A 2026-12-12 oss-security post by Mohammed al-Ramadany reports eight issues in MediaTek's proprietary mt_wifi access-point driver, including WPA2/WPA3 authentication bypass, passive SAE (WPA3) session key recovery from a weak RNG, and pre-auth denial of service (router reboot), tested over the air on a GL.iNet GL-MT6000 (GL.iNet 4.11.4, mt_wifi 7.6.7.1). The post says it was "published without prior coordination". He says the 7.6.x firmware images he examined do not fix issues 1, 2, 4, 7 and 8, and reports 47 further issues (17 memory-safety) not detailed.
- Checked against: [oss-security (Openwall)](https://www.openwall.com/lists/oss-security/2026/12/12/5)
- Numbers: 8 issues; 47 further, 17 memory-safety — the author.
- Notes: Single researcher, no MediaTek response read, no new CVE IDs (only older CVEs referenced). Brands named by the author: GL.iNet, ASUS, Xiaomi, TP-Link, Cudy — attribute ("the researcher says the driver ships in routers from…"). Use "reports / says" throughout.

### 9. Tracebit: games planted as decoys slowed AI hacking agents ✅
- Claim: Tracebit planted games with a canary credential as prize in a deliberately vulnerable AWS environment. In the main comparison (an impossible NetHack level, 74 runs vs 65 baseline), confirmed objectives fell from 2.29 to 1.81 per assessment (21%), total time rose from 27.6 to 74.2 minutes, and agent-reported spend went from $4.07 to $8.15.
- Checked against: [Tracebit Research](https://agentic.tracebit.com/agents-play-games/)
- Numbers: as above — Tracebit. Evidence range given by authors: roughly 20–22% fewer objectives.
- Notes: Vendor's own study. Limits stated by the authors: batches not randomized; per-model cells ~5–11 runs; effects varied widely by model; spend is agent-reported, excludes AWS; 2-hour cap, which 32 game runs hit. Tetris and other arcade games were a separate experiment — do not attach the NetHack figures to Tetris (TechCrunch's headline mixes them; don't link TechCrunch, see publisher limit). Page shows only "December 2026".

### 10. Google DeepMind releases AlphaFold Kinome predictions ✅
- Claim: DeepMind (2026-12-10) released more than 150 million kinase signaling predictions across six species (human, mouse, fruit fly, nematode worm, budding yeast, fission yeast), with EMBL-EBI; on tested sites a known kinase typically appears in the top 12 predictions versus the top 33 for wet-lab peptide screens. Precomputed predictions are free for non-commercial research in the AlphaFold Database.
- Checked against: [Google DeepMind](https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/)
- Numbers: 150 million+; six species; top 12 vs top 33; "more than 95% of known protein phosphate sites across species" have no known kinase — DeepMind.
- Notes: DeepMind's own figures; preprint not read. Dated Dec 10 — four days old; lower priority.

### 11. Developer says GitHub Sponsors is still withholding payouts 🟡
- Claim: In a post dated 2026-12-14, Tadhg Lewis says GitHub Sponsors holds payouts beyond the 60 days in its terms; he counts at least 13 people affected and "over A$5,553" unpaid or paid very late; GitHub support told him his profile stayed on manual payouts pending manual review.
- Checked against: [Tadhg Lewis](https://tadhglewis.dev/github-sponsors-not-paid/)
- Numbers: 13 people; over A$5,553 — the author's own tally from public complaints (he says it is a low-end figure).
- Notes: One person's account and compilation; no GitHub statement found. **Correction:** the post does not say "GitHub has not issued a public statement"; do not write that. Attribute everything ("a developer says").

### 12. Antigravity CLI bug report: background task log rewritten every second ✅ (figures are the reporter's)
- Claim: Issue #1641 in Google's antigravity-cli repo (opened 2026-11-18) reports a background task's 25 MB log rewritten in full about once per second, with 287 GB written in ~3.5 hours (agy 1.5.11, Linux). Other users report the same on versions up to 1.5.30 on Linux, macOS and Windows. A maintainer labelled it "bug" and self-assigned it on 2026-12-14; no fix or maintainer comment shown; issue open.
- Checked against: [GitHub issue #1641](https://github.com/google-antigravity/antigravity-cli/issues/1641)
- Numbers: 25 MB, ~1/s, 287 GB, ~3.5 h — reporter's measurement.
- Notes: No vendor statement. SSD-wear framing is general background, not in the issue — keep it as "Why it matters" only, without numbers. A comment promoting a third-party toolkit — ignore.

### 13. Kara raises $8.2M for lab-grown diamond chip cooling 🟡
- Claim: TechCrunch reports the YC startup raised an $8.2M seed led by Initialized Capital.
- Checked against: [TechCrunch](https://techcrunch.com/2026/12/14/kara-raises-8-2m-to-cool-ai-chips-with-lab-grown-diamonds/) only.
- Notes: No company announcement found; a search found other backers (Tekedia Capital, Rebel Fund, YC) and no confirmation of $8.2M or Initialized. No primary source → **not recommended** (also over the TechCrunch limit).

## Dropped
- TRACE Act (H.R. 11301) ID checks for foreign-derived AI model downloads ⛔ — only an opposing advocacy page; no congress.gov or sponsor page read. Search found no new official development since our 2026-12-12 brief, which already covered the bill text, sponsors and Dec 9 introduction. A repeat, not a follow-up.

⚠️ Suspicious instructions: none seen on the pages read.
