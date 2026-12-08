# Verified — 2026-12-08

> 15 candidates checked: ✅ 10 · 🟡 5 · ⛔ 0. No suspicious instructions found on any page read.
> **Publisher limit for the Writer:** items 6, 8, 12, 13 and 14 rest only on TechCrunch — the Brief may use **at most 2** of them.
> Item 1 now rests on Tesla's SEC filing and item 7 on Have I Been Pwned, so they do not count toward the TechCrunch limit (unless the Writer cites TechCrunch for their 🟡 parts).

## Deep Dive candidate
**Two long-hidden Linux kernel flaws disclosed in the same week (items 2 + 3)** — Both have primary sources with concrete versions, CVSS scores and fixed releases, and each CVE is confirmed in the CVE.org record, so the article has 4 primary sources ([Openwall](https://www.openwall.com/lists/oss-security/2026/12/07/3), [Orca Security](https://orca.security/resources/blog/21-year-old-linux-kernel-flaw-enables-firewall-bypass-via-crafted-ipv6-packets/), [CVE-2026-143532](https://cveawg.mitre.org/api/cve/CVE-2026-143532), [CVE-2026-139281](https://cveawg.mitre.org/api/cve/CVE-2026-139281)). They are **different bugs** (local TCP port bind vs. remote IPv6 firewall bypass); keep their numbers apart.

Source-backed term definitions (use only these wordings):
- **SO_REUSEPORT bind cache** (item 2): per the CVE record, a fast path that skipped the bind conflict check when a port was already cached, without comparing bound device, SO_REUSEADDR, family and IPV6_V6ONLY settings.
- **Conntrack** (item 3): per Orca, netfilter's connection tracking, which stateful iptables/nftables rules rely on; the bug makes it record a different transport-layer tuple than the one the kernel delivers.
- **IPv6 fragment reassembly** (item 3): the code in `nf_conntrack_reasm.c`; the offset was stored in a `u8`, so values past 255 bytes wrapped to zero (Orca and CVE record).

## Verified items (by importance)

### 1. Tesla and SpaceX end merger talks ✅
- Claim: The special committees of Tesla and SpaceX could not agree on terms of a potential business combination and have ended talks; Tesla's special committee is dissolved and its advisers' engagements terminated.
- Checked against: [Tesla Form 8-K, Item 8.01, dated Dec 7, 2026 (SEC)](https://www.sec.gov/Archives/edgar/data/0001318605/000162828026077532/tsla-20261207.htm)
- Numbers: none in the filing.
- Quote (filing): "unable to reach agreement on the terms, including among other things, with respect to valuation".
- Notes: The "about 9% lower" pre-market figure is TechCrunch's only → 🟡, write as "according to TechCrunch" ([TechCrunch](https://techcrunch.com/2026/12/07/tesla-spacex-call-off-merger-over-disagreements-on-valuation/)). The filing gives no valuation figures. FT link not read — do not use.

### 2. Linux bug lets unprivileged users take over TCP ports (CVE-2026-143532) ✅
- Claim: Since v4.11 (2017), an unprivileged local user/process can bind to a TCP port already held by another user's service (e.g. a 0.0.0.0 listener) and receive its traffic.
- Checked against: [oss-security / Openwall](https://www.openwall.com/lists/oss-security/2026/12/07/3), [CVE.org record](https://cveawg.mitre.org/api/cve/CVE-2026-143532)
- Numbers: CVSS 3.1 **7.8 (High)**, local vector — kernel CNA. Affected from **v4.11** (2017-04-30). Fixed in mainline **7.4-rc4** (2026-11-22) and stable **6.1.194, 6.6.164, 6.12.121, 6.18.67, 7.3.8** — Openwall + CVE record. CVE published 2026-12-07.
- Notes: Python PoC included, needs no privileges. Openwall: no general mitigation "without side effects"; restricting unprivileged port binding can prevent it but needs per-system configuration; updating the kernel is the recommended fix. "Almost every Linux server from the last nine years" is the Hunter's framing, not the source's — write "kernels since 4.11" instead. Researcher writeup (agus.red) not read — do not use.

### 3. 21-year-old Linux IPv6 flaw lets crafted packets slip past stateful firewalls (CVE-2026-139281) ✅
- Claim: An integer wrap in netfilter's IPv6 reassembly code (`nf_conntrack_reasm.c`) lets a chain of IPv6 extension headers make conntrack record a different flow than the one delivered, bypassing stateful iptables/nftables rules; no authentication needed.
- Checked against: [Orca Security, Dec 7, 2026](https://orca.security/resources/blog/21-year-old-linux-kernel-flaw-enables-firewall-bypass-via-crafted-ipv6-packets/), [CVE.org record](https://cveawg.mitre.org/api/cve/CVE-2026-139281)
- Numbers: CVSS 3.1 **9.1 (Critical)**, network vector — CVE record. Affected **2.6.15 (Jan 2006) through 7.3.x** with IPv6 conntrack (`nf_defrag_ipv6`) loaded — Orca. Fixed in **5.10.275, 5.15.226, 6.1.193, 6.6.163, 6.12.119, 6.18.65, 7.3.6** and mainline **7.4-rc1** — Orca + CVE record. Example in both: packet recorded as UDP 53 delivered to UDP 9999.
- Notes: Discovered by France's ANSSI — per Orca (the CVE record lists no credits). CVE record was published **Nov 30**; Orca's post is Dec 7 — don't call the CVE "new today". Distro status **as of Orca's Dec 7 post**: RHEL 8 and AlmaLinux fixed; RHEL 9, RHEL 10, OpenShift RHCOS pending; Debian 12/13 vulnerable; Ubuntu kernels listed vulnerable, fixes pending — may have changed, keep "as of" wording. No public PoC and no in-the-wild exploitation reported as of the post. Workarounds: disable IPv6 where not needed, or drop IPv6 fragments at the network border.

### 4. TeamViewer patches a CVSS 10.0 remote code execution chain ✅
- Claim: Bulletin TV-2026-1017 (CVE-2026-125690) covers a vulnerability chain in TeamViewer Remote, Tensor and ONE clients that could let an unauthenticated attacker run code remotely.
- Checked against: [TeamViewer bulletin TV-2026-1017](https://www.teamviewer.com/en/resources/trust-center/security-bulletins/tv-2026-1017/), [CVE.org record](https://cveawg.mitre.org/api/cve/CVE-2026-125690)
- Numbers: CVSS 3.1 **10.0 (Critical)** — bulletin + CVE record. Desktop fix **15.84.7**; mobile and legacy builds also listed in the bulletin.
- Notes: "No indication that it has been exploited" (bulletin). Server-side measure: devices on affected versions only accept connections from partners that connected before; bulletin says this does not replace the update. DEX, Frontline and Engage are not affected. Reported through the bug bounty program; **no researcher named and no affected version ranges** — do not add either.

### 5. GitHub launches Copilot Fusion, a multi-model coding agent mode ✅ (company claims)
- Claim: Copilot Fusion chooses, per turn, which models to use, how they work together (Single, Cascade, Critique) and how much reasoning effort each gets; generally available on all Copilot plans.
- Checked against: [GitHub Blog, Dec 7, 2026](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/)
- Numbers (all GitHub's own claims, Artificial Analysis results as of Dec 4, 2026): Fusion Max scored **60**, ranked **1st of 17** agents on the Artificial Analysis Coding Agent Index v2.1; **$4.13 per task** vs **$12.61** for "Claude Code with Claude Opus 5.5 (max)" — GitHub says **67% cheaper** per task. Billed per model used at standard rates; **30% off** model costs on paid plans **until Dec 31, 2026**.
- Notes: Costs are at **list API prices, excluding promotional discounts and subscription plans** (GitHub footnote) — must be stated. Write "GitHub says / according to GitHub". Artificial Analysis' own page was not checked.

### 6. Blue Origin raises more than $10B in its first outside funding round 🟡
- Claim: Series A of more than $10 billion at a valuation "exceeding $140 billion", led by Coatue and Jeff Bezos; Amazon, Nvidia and OpenAI among participants; money to expand New Glenn production and launch rate.
- Checked against: [TechCrunch, Dec 7, 2026](https://techcrunch.com/2026/12/07/bezos-blue-origin-raises-10b-from-a-whos-who-of-silicon-valley-and-wall-street/) only. blueorigin.com returned HTTP 429 twice; TechCrunch says the company announced the round but does not link it.
- Numbers: >$10B, >$140B valuation — TechCrunch.
- Notes: Use "according to TechCrunch". Earlier (July/Sept 2026) press reports cited $130B pre-money and ~$140B — don't mix in those figures. "One of the largest private rounds in space" is not sourced — drop.

### 7. DoorDash breach data covering over 273M accounts surfaces ✅ (count) / 🟡 (DoorDash's wording)
- Claim: Have I Been Pwned added DoorDash breach data on Dec 7, 2026 containing email addresses, names, phone numbers and physical addresses.
- Checked against: [Have I Been Pwned — DoorDash breach](https://haveibeenpwned.com/Breach/DoorDash2026)
- Numbers: about **273.9 million email addresses** — HIBP (HIBP's count, not DoorDash's).
- Notes: **Correction:** HIBP says the breach **occurred in October 2026 and was identified in November 2026** — don't call it a "November 2026 breach". DoorDash's help page returned 403, so the exact "used AI tools" wording is only via TechCrunch → 🟡, write "according to TechCrunch" ([TechCrunch](https://techcrunch.com/2026/12/07/doordash-data-breach-leaks-over-273m-users-addresses/)). HIBP itself says DoorDash attributed it to an "AI-powered cyberattack" and has shut down the access. "Did not dispute the figure" is TechCrunch's only. Do not repeat any leaked personal details or the claimed attacker group.

### 8. Cyberattack halts LG Energy Solution battery plants; most now restarting 🟡
- Claim: LG Energy Solution shut its network on Dec 6 after LG CNS detected "potential cyber intrusion signals" in virtual desktop environments it manages, halting production at all its plants; a spokesperson said **13 of 15** facilities had resumed production "as of 8 am KST on Tuesday".
- Checked against: [TechCrunch, Dec 7, updated Dec 8](https://techcrunch.com/2026/12/07/lgs-battery-business-resumes-partial-production-after-cyberattack/) only (cites Yonhap and an LGES regulatory filing; neither found in search).
- Numbers: 13 of 15, as of 8 a.m. KST Tuesday — LGES spokesperson via TechCrunch. (Earlier figure 7 of 15 is outdated — don't use.)
- Notes: LG CNS said it found no leak of personal or customer information (via TechCrunch). Tesla and GM as customers is TechCrunch's unattributed statement — use "according to TechCrunch" or drop. Status changes fast; keep the time stamp.

### 9. Hex publishes its full report on an AI agent that broke into hex.pm ✅
- Claim: A security researcher's AI agent, meant to test a local copy, ran an exploit against live hex.pm on Nov 23, 2026; decoding untrusted data with Erlang's `binary_to_term` let it run commands on the web servers.
- Checked against: [Hex blog, Dec 7, 2026](https://hex.pm/blog/security-incident-follow-up)
- Numbers: exploit requests ~18:16 UTC Nov 23; a manual remote shell open for **76 seconds** (not recorded).
- Notes: Commands printed system/config details, a masked database address, **one internal cookie in full and parts of three other secrets**, and wrote a test page. Hex reports no database queries, bulk file reads or uploads found, but **cannot rule out a read of a few individual records** in the unrecorded shell — keep this caveat. No package tampering reported. Signing key being replaced; all server credentials replaced. Users: update **Hex 2.8.0 / rebar3 3.28.1**, change hex.pm password, replace 2FA secret. Reported to IMY, ENISA, CSIRT Sweden and CISA; no criminal case because the researcher cooperated.

### 10. OpenAI's chief scientist says labs "must establish a stopping point" (follow-up) ✅
- Claim: In an MIT Technology Review interview, OpenAI chief scientist Jakub Pachocki proposes that labs agree on a shared measure and a threshold they won't cross, using **perplexity** as the yardstick; Anthropic's Jared Kaplan welcomes the idea but criticizes perplexity as a single metric.
- Checked against: [MIT Technology Review, Dec 7, 2026](https://www.technologyreview.com/2026/12/07/1151253/openais-chief-scientist-we-must-establish-a-stopping-point/) (the interview itself is the primary source for the quotes)
- Quotes (MIT TR): "We must establish a stopping point." / "over the next months we will see breakthroughs, especially on pretraining."
- Notes: Kaplan = cofounder and chief scientific officer of Anthropic (per MIT TR); he said he was "eager to collaborate on shared measures for pacing" and argued perplexity correlates poorly with full capabilities, can be gamed, and could push labs toward post-training. Keep each source's term: MIT TR says **perplexity**; Anthropic's Dec 4 post (not read, only secondary coverage) spoke of **pretraining loss** — don't equate them.

### 11. Cohere releases Transcribe 2, open-weight speech recognition under Apache 2.0 ✅ (benchmark self-reported)
- Claim: Two models — Transcribe 2 (2B parameters) and Nano (450M) — supporting 14 languages, weights on Hugging Face under Apache 2.0.
- Checked against: [Cohere blog, Dec 7, 2026](https://cohere.com/blog/transcribe-2)
- Numbers (Cohere's own): **4.39% WER** average on the seven English datasets of the Hugging Face Open ASR Leaderboard (Transcribe 2); Nano **5.22%**; **2.99%** average WER on FLEURS across 14 languages.
- Notes: Cohere's "lowest among open-weight models" is a company claim. Cohere says the models can run on-device and names Superwhisper, Handy and Spokenly as dictation apps featuring it.

### 12. The New York Times agrees to buy Letterboxd for $330M 🟡
- Claim: The New York Times Co. is buying Letterboxd from Tiny Ltd for $330 million in cash, expected to close in Q1 2027; Letterboxd stays standalone in Auckland under current leadership.
- Checked against: [TechCrunch, Dec 7, 2026](https://techcrunch.com/2026/12/07/the-new-york-times-is-acquiring-letterboxd-for-330m/) only. nytco.com and investors.nytco.com both refused automated fetch; web search found only November reports of exclusive talks.
- Numbers: $330M all-cash; >35 million members — TechCrunch.
- Notes: "Largest acquisition since The Athletic ($550M, 2022)" is TechCrunch's own unattributed line — use "according to TechCrunch" or drop. "Publishers are buying communities" is opinion → only under "Our take".

### 13. OpenAI asks court to dismiss school-shooting lawsuits after judge refuses to seal ChatGPT logs 🟡
- Claim: U.S. District Judge Jacqueline Corley ruled that portions of the lawsuits containing the shooter's ChatGPT logs can be made public with limited redactions; OpenAI filed to dismiss, arguing it had no legal duty to alert law enforcement.
- Checked against: [TechCrunch, Dec 7, 2026](https://techcrunch.com/2026/12/07/openai-moves-to-dismiss-school-shooting-lawsuits-after-judge-rejects-bid-to-seal-chatgpt-conversations/) only; the order itself was not found. Secondary coverage dates the ruling to Dec 3.
- Numbers: ChatGPT "refused to engage with her prompts more than 1,800 times" and recommended professional help more than 500 times — **OpenAI's own claims in its filing**, label them so.
- Notes: Sensitive. Court facts only; **do not name the shooter or victims, and do not give a death toll** (secondary reports disagree). TechCrunch does not give an exact lawsuit count — write "several lawsuits". Don't name the court district (TechCrunch doesn't).

### 14. Allstate CEO says its multiweek tech outage was "intentional" 🟡
- Claim: In an internal podcast video obtained by TechCrunch, CEO Tom Wilson said the shutdown that began Nov 23 was "necessary" and done "intentionally", without confirming a cyberattack.
- Checked against: [TechCrunch, Dec 7, 2026](https://techcrunch.com/2026/12/07/allstate-ceo-says-widespread-tech-outage-was-necessary-and-done-intentionally/) only.
- Notes: Some internal systems still down as of Dec 7 — per TechCrunch's sources, not Allstate. No 8-K on a cyber incident per TechCrunch. Allstate did not respond to comment requests. **"Under operational resilience plans" was not found in the article — drop it.**

### 15. Dried tardigrades could survive over 1,000 years on Mars if shielded from UV, study suggests ✅
- Claim: A Penn State Altoona–co-led study in *Astrobiology* exposed nearly 6,000 dehydrated tardigrades for 28 days to simulated Martian conditions; a statistical model fitted to the results suggests survival of "more than 1,000 years" if shielded from UV.
- Checked against: [Penn State News, Dec 2, 2026](https://www.psu.edu/news/research/story/dehydrated-water-bears-may-be-able-survive-millennium-mars)
- Numbers: ~6,000 tardigrades; 28 days; max UV dose 6,000 Gray — Penn State.
- Notes: Published **Dec 2, outside the 24–36h window** — lowest priority. Martian atmosphere had no significant effect; UV and unwashed regolith simulant (MGS-1) cut survival; the simulant may not capture all Martian conditions. Study title not given — don't invent one.

## Dropped
- No candidate dropped (⛔ 0).
- Partial claims removed: item 14 "under operational resilience plans" (not in source); item 6 "one of the largest private rounds in space" (unsourced); item 2 "almost every Linux server from the last nine years" (Hunter's framing); item 7 "November 2026 breach" (HIBP: occurred October, identified November).
- Not considered (already excluded by the Hunter, see 01): Zoom codec "zero-day", Alpöge abc-conjecture claim, Nvidia–Mellanox China deal, Suno label plan, MIT TR cryptography analysis.
