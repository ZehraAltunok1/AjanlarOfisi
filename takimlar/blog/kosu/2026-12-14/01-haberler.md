# Candidates — 2026-12-14
Pages read: 28 (plus 2 web searches; window widened to ~48h because no run on 2026-12-13)

## 1. AI-driven hacks hit dozens of US government websites through the "NemesIIS" IIS flaw
- What: TechCrunch reports that SOCRadar and InfraWatch say at least 80 government systems were targeted over the weekend with an autonomous AI hacking tool called Artex, exploiting NemesIIS (CVE-2026-142748) in Microsoft's IIS web server software; Microsoft released an emergency patch on Dec 8. Reuters is cited for NASA, the National Park Service and the Department of Energy among breached domains; the US Patent Office confirmed a "very limited" breach.
- Why it matters: A patched flaw was mass-exploited within hours of disclosure by an automated tool, which shows how short the patching window has become.
- Category: security
- Sources: [TechCrunch](https://techcrunch.com/2026/12/14/a-fresh-wave-of-ai-led-hacks-hit-dozens-of-u-s-government-websites/), [Dark Reading](https://darkreading.com/vulnerabilities-threats/critical-microsoft-nemesiis-flaw-active-exploitation) (search snippet only; page returned 403)
- Published: 2026-12-14
- Importance: 5
- Note for verifier: no Microsoft primary page read. Look for the MSRC entry for CVE-2026-142748 (api.msrc.microsoft.com/sug/v2.0/...). Search snippets also mention a separate out-of-band IIS fix on Dec 10 and CISA KEV listing on Dec 9; identifiers disagreed between sources and are unverified. The "at least 80" and "1,800 servers" figures come only through TechCrunch.

## 2. DeepSeek releases V4.1-Flash-1214 with background computer use
- What: DeepSeek's update notes (dated 2026-12-14) describe a new Flash model, available on web, app and API as `deepseek-flash`, with parallel tool calls and the ability to operate a computer in the background. The page says API method and pricing are unchanged and that it was trained jointly on NVIDIA and Ascend 950DT GPUs; benchmarks listed are self-reported (e.g. Terminal Bench 4.1: 61.1).
- Why it matters: A major lab's cheap tier moves toward agentic computer use, and the notes mention training on both US and Chinese chips.
- Category: ai
- Sources: [DeepSeek API Docs](https://api-docs.deepseek.com/updates/), [OpenRouter listing](https://openrouter.ai/deepseek/deepseek-v4.1-flash-1214)
- Published: 2026-12-14
- Importance: 4
- Note for verifier: the page does not state a license or whether weights are open; do not call it open-weight. The OpenRouter page was only seen as a Hacker News link, not read.

## 3. Google launches a proactive Gemini "Agent" tab and agentic Gemini 4 Live
- What: Google's blog says the Agent tab (one continuous conversation across Gmail, Calendar and the web, can call businesses, asks confirmation before sending or buying) is rolling out in the US, Canada, Australia and South Korea, free for eligible users. Gemini Live gets agentic features on a new Gemini 4 Live model, available in 70+ languages excluding the UK and EEA.
- Why it matters: It is a direct consumer-assistant move against competing agents, bundled into an app many people already have.
- Category: ai
- Sources: [Google Blog](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/), [TechCrunch](https://techcrunch.com/2026/12/14/googles-new-gemini-agent-takes-on-muse-and-instinct/)
- Published: 2026-12-14 (blog page shows "today", no explicit date)
- Importance: 4

## 4. HCP Terraform stays suspended for a fifth day after HashiCorp CI breach (follow-up to 2026-12-09 Deep Dive)
- What: HashiCorp's status page lists an investigation "ongoing for 5 days," citing unauthorized access within the HCP Terraform environment; services remain suspended while security hardening continues. It says a small subset of customers was affected and notified, and points to bulletin HCSEC-2026-64.
- Why it matters: A hosted infrastructure-as-code service used for deployments has been unavailable for days, a concrete cost of the earlier CI breach.
- Category: software
- Sources: [HashiCorp Status](https://status.hashicorp.com), [Hacker News thread](https://news.ycombinator.com/)
- Published: ongoing; page seen 2026-12-14
- Importance: 4
- Note for verifier: exact start date not shown; the link between this incident and the earlier CI breach is inferred from the bulletin title only.

## 5. Investigation: US firm Kryptos Logic allegedly supplied exploits to Predator spyware maker Intellexa
- What: Lighthouse Reports, with Amnesty's Security Lab, Mother Jones, Inside Story and Haaretz, alleges Kryptos Logic sold zero-day exploits that kept Predator working past Google and Apple patches, possibly into 2024 after the 2023 US blacklisting of Intellexa. Kryptos Logic confirmed a past relationship, says it stopped after the Treasury sanctions designation, and called some assertions inaccurate.
- Why it matters: It points at a Western exploit supplier behind a heavily sanctioned spyware vendor and tests how export blacklists work in practice.
- Category: security
- Sources: [Lighthouse Reports](https://www.lighthousereports.com/investigation/hidden-exploits/)
- Published: 2026-12-14
- Importance: 4
- Note for verifier: these are allegations; the page mixes Commerce (2023 blacklisting) and Treasury (sanctions) references. Check partner outlets for primary evidence.

## 6. Bernstein and Lange: "cube-root attack" rumor on NIST P-256 is unproven and impractical as described
- What: A statement dated 2026-12-14 by Daniel J. Bernstein and Tanja Lange discusses a rumored attack machine needing about 2^86 elliptic-curve computations per P-256 key. They say the 2012 design needs about 2^170 operations to build and a table of about 2^86 entries, and urge deploying post-quantum cryptography alongside current schemes.
- Why it matters: It addresses the recent wave of worries about AI-found cryptographic weaknesses with technical detail from two well-known cryptographers.
- Category: security
- Sources: [Project Bullrun](https://projectbullrun.org/statements/20261214-cuberoot.html), [Lobsters thread](https://lobste.rs/)
- Published: 2026-12-14
- Importance: 3
- Note for verifier: related to the 12-03 and 12-07 crypto stories (follow-up angle). The statement is the authors' opinion; the "rumored" attack itself has no public evidence cited on the page.

## 7. Researcher publishes unpatched-looking flaws in MediaTek's mt_wifi router driver, including WPA2/WPA3 bypass
- What: A post to oss-security on 2026-12-12 by Mohammed al-Ramadany reports authentication bypass, weak-RNG SAE key recovery and pre-auth denial of service in MediaTek's proprietary access-point driver, tested on a GL.iNet GL-MT6000. The author says he did not coordinate with MediaTek and that none of the 7.6.x firmware images he examined fix several of the issues.
- Why it matters: The driver ships in routers from several brands, so one vendor's code could expose many home networks.
- Category: security
- Sources: [oss-security (Openwall)](https://www.openwall.com/lists/oss-security/2026/12/12/5)
- Published: 2026-12-12
- Importance: 3
- Note for verifier: single-researcher claims, no vendor response read; brands list ("ASUS, Xiaomi, TP-Link...") is the author's statement. No new CVE IDs assigned.

## 8. Tracebit: video games distract AI hacking agents, cutting completed objectives about 21%
- What: Security firm Tracebit planted games with a canary credential as prize in a deliberately vulnerable AWS environment. In its main comparison (74 NetHack-level runs vs 65 baseline), confirmed objectives fell from 2.29 to 1.81, time rose from 27.6 to 74.2 minutes, and reported spend roughly doubled. Effects varied widely by model.
- Why it matters: It is early, small-sample evidence that autonomous attackers can be slowed by decoys, with the authors listing several limits.
- Category: security
- Sources: [Tracebit Research](https://agentic.tracebit.com/agents-play-games/), [TechCrunch](https://techcrunch.com/2026/12/13/researchers-found-that-video-games-like-tetris-can-hinder-ai-cyberattacks/)
- Published: 2026-12 (TechCrunch 2026-12-13)
- Importance: 3
- Note for verifier: the vendor's own study; batches were not randomized, and per-model cells are small. TechCrunch says "Tetris" in the headline while the main figures come from the NetHack test.

## 9. House bill H.R. 11301 (TRACE Act) would require ID checks for downloading some foreign-derived AI models
- What: According to the OSAI Defense campaign page, Reps. Gottheimer and Moolenaar introduced the bill on Dec 9; hosts would collect name, verified email and phone before downloads, uploaders would need a government ID, and covered models are those from a "foreign entity of concern" and derivatives. It sits in the Energy and Commerce Committee.
- Why it matters: It would affect how open models are shared and fine-tuned, including by small hosts.
- Category: open-source
- Sources: [OSAI Defense](https://osaidefense.org/campaigns/stop-the-trace-act/)
- Published: bill introduced 2026-12-09; page seen 2026-12-14
- Importance: 3
- Note for verifier: source is an advocacy group opposing the bill (secondary at best). Needs congress.gov or sponsors' pages for official text; do not run without a primary.

## 10. C4ADS says Megaspeed is "the tip of the iceberg" for AI-chip diversion networks (follow-up to Dec 3 and Dec 7 Nvidia coverage)
- What: TechCrunch interviews Varun Vira of C4ADS, a Washington nonprofit whose September report "Covert Compute" cites $4.6 billion in Nvidia imports by Megaspeed from 2022 to 2025. The report does not say chips reached China; Megaspeed denies wrongdoing and Nvidia says it found no evidence of illicit transfers. C4ADS says Foxconn-linked intermediaries "merit a closer look."
- Why it matters: It adds outside detail on how shell companies in Southeast Asia could hide chip buyers, the question behind the congressional questioning of Nvidia.
- Category: business
- Sources: [TechCrunch](https://techcrunch.com/2026/12/13/the-quiet-dc-outfit-that-helped-crack-open-megaspeed-says-its-just-the-tip-of-the-iceberg/)
- Published: 2026-12-13
- Importance: 3
- Note for verifier: only TechCrunch read; C4ADS report itself not fetched. Check the report for the $4.6B figure and the "56 restricted chips / $1.7M" numbers.

## 11. Google DeepMind adds more than 150 million kinase predictions to the AlphaFold Database
- What: DeepMind's "AlphaFold Kinome" post (Dec 10) says it released over 150 million kinase signaling predictions across six species, with confidence-ranked shortlists of candidate kinases for phosphorylation sites. A known kinase typically ranks in the top 12 predictions versus the top 33 for wet-lab peptide screens. Free for non-commercial research via EMBL-EBI.
- Why it matters: Most known phosphorylation sites have no identified kinase, so shorter candidate lists could reduce lab screening effort.
- Category: science
- Sources: [Google DeepMind](https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/)
- Published: 2026-12-10
- Importance: 3
- Note for verifier: numbers are DeepMind's own; the page links a preprint that was not opened.

## 12. Kara raises $8.2M to cool AI chips with lab-grown diamond
- What: TechCrunch reports the Y Combinator startup raised a seed round led by Initialized Capital to use CVD-grown diamond as a heat spreader in place of copper around AI chips. Kara has not published its own performance data; the article cites an independent June 2026 study showing a diamond spreader lowered temperatures by more than 20 C.
- Why it matters: Heat is a limiting factor for dense AI hardware, so new thermal materials draw investor interest.
- Category: hardware
- Sources: [TechCrunch](https://techcrunch.com/2026/12/14/kara-raises-8-2m-to-cool-ai-chips-with-lab-grown-diamonds/)
- Published: 2026-12-14
- Importance: 2
- Note for verifier: single secondary source; no company page read. The "five times better than copper" figure is attributed by TechCrunch to physics research.

## 13. GitHub Sponsors still withholding payouts, a developer's tally says
- What: A blog post dated 2026-12-14 by Tadhg Lewis says some Sponsors payouts were held beyond the 60 days in GitHub's terms, citing about 13 people and over A$5,553 unpaid or paid very late; GitHub support told him his account stayed on manual payouts pending review. The post says GitHub has not issued a public statement on this bug.
- Why it matters: Open-source maintainers rely on Sponsors for income, and the post asks for a postmortem.
- Category: open-source
- Sources: [Tadhg Lewis](https://tadhglewis.dev/github-sponsors-not-paid/)
- Published: 2026-12-14
- Importance: 2
- Note for verifier: one developer's account and compilation (self-counted from public complaints); no GitHub statement found. Likely 🟡 at best.

## 14. Antigravity CLI bug: background task log rewritten every second, 287 GB of writes reported
- What: GitHub issue #1641 (opened Nov 18) says Google's Antigravity CLI rewrote a 25 MB background task log in full about once per second over roughly 3.5 hours, producing 287 GB of writes measured by the reporter. Later comments confirm it on versions through 1.5.30 and on macOS and Windows; a maintainer assigned it on Dec 14 with no fix shown.
- Why it matters: Heavy disk writes can wear out SSDs, and it is a concrete example of agent tooling side effects.
- Category: software
- Sources: [GitHub issue](https://github.com/google-antigravity/antigravity-cli/issues/1641)
- Published: opened 2026-11-18; assigned 2026-12-14
- Importance: 2
- Note for verifier: figures are the reporter's measurement, not Google's; no vendor statement.

## Elenenler / notlar (aday dışı)
- GPT-6.3 Astra (Dec 11) ve Anthropic risk raporu (Dec 10): 12 Aralık / 11 Aralık yayınlarında işlendi, tekrar edilmedi.
- Nano Banana 3 (Dec 8) ve CellGemma: eski ya da yayınlanmış.
- bcachefs "And now we are Rust" (Patreon, 403): okunamadı, doğrulanamaz; kaynak bulunursa open-source adayı olur.
- Microsoft 365 hizmet kesintisi (status.cloud.microsoft, Dec 14): sayfa okunmadı.
- Şüpheli talimat: okunan sayfalarda talimat görülmedi.
