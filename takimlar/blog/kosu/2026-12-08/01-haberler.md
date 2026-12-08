# Candidates — 2026-12-08
Pages read: 29

> Window: Dec 7 morning to Dec 8 midday (Istanbul time). Checked against `yayinlananlar.json`; items marked **follow-up** continue a topic already published.
> Note: Anthropic, OpenAI, CISA and the GitHub changelog had nothing dated Dec 6–8 at scan time. DeepMind's blog shows only "December 2026" with no day. TechCrunch showed no Dec 8 stories yet.
> Order is by importance, not by category.

## 1. Tesla and SpaceX end their merger talks
- What: In a regulatory filing, Tesla says the special committees of the two companies could not agree on terms, "including, among other things, with respect to valuation", and that talks have ended. Tesla is dissolving its special committee and ending its advisers' work.
- Why it matters: It ends a planned combination of two of the largest Musk companies; TechCrunch reported Tesla shares were expected to open about 9% lower.
- Category: business
- Sources: [TechCrunch](https://techcrunch.com/2026/12/07/tesla-spacex-call-off-merger-over-disagreements-on-valuation/) (cites the Tesla filing), [FT via HN](https://www.ft.com/content/28e30186-b30d-43b6-bb07-c03611ba39b2) (not read)
- Published: 2026-12-07 06:09 PST
- Importance: 4

## 2. Linux bug lets unprivileged users take over TCP ports (CVE-2026-143532)
- What: An oss-security disclosure describes a kernel flaw, present since v4.11 (2017), that lets an unprivileged process bind to a TCP port already used by another user's service listening on 0.0.0.0 and receive its traffic. Rated CVSS 7.8; fixed in 7.4-rc4 and stable releases 6.1.194, 6.6.164, 6.12.121, 6.18.67 and 7.3.8. A proof of concept is included.
- Why it matters: Almost every Linux server from the last nine years is affected until patched, and there is no side-effect-free mitigation.
- Category: security
- Sources: [oss-security (Openwall)](https://www.openwall.com/lists/oss-security/2026/12/07/3), [Researcher writeup via Lobsters](https://agus.red/writeups/tcp-port-hijack/) (not read)
- Published: 2026-12-07
- Importance: 4

## 3. 21-year-old Linux IPv6 flaw lets crafted packets slip past stateful firewalls (CVE-2026-139281)
- What: Orca Security describes an integer wrap in netfilter's IPv6 reassembly code (`nf_conntrack_reasm.c`) that lets a chain of extension headers make conntrack record the wrong flow, so traffic passes iptables/nftables rules that should block it. Affects kernels 2.6.15 (2006) through 7.3.x with IPv6 conntrack loaded; CVSS 9.1; found by France's ANSSI. Patched in several stable kernels; some distros (RHEL 9/10, Ubuntu, Debian stable) still pending per the post.
- Why it matters: A firewall bypass with no authentication and a long list of unpatched distribution kernels.
- Category: security
- Sources: [Orca Security](https://orca.security/resources/blog/21-year-old-linux-kernel-flaw-enables-firewall-bypass-via-crafted-ipv6-packets/)
- Published: 2026-12-07 (page metadata)
- Importance: 4

## 4. TeamViewer patches a CVSS 10.0 remote code execution chain
- What: TeamViewer's bulletin TV-2026-1017 (CVE-2026-125690) covers a vulnerability chain in TeamViewer Remote, Tensor and ONE clients that could let an attacker run code over the network. Fixed in desktop 15.84.7 plus listed mobile and legacy builds; TeamViewer says there is no sign of exploitation and has added a server-side measure that limits unpatched devices to previously known partners.
- Why it matters: Remote-access software is a common way into companies; a maximum-severity bug needs fast updating.
- Category: security
- Sources: [TeamViewer security bulletin](https://www.teamviewer.com/en/resources/trust-center/security-bulletins/tv-2026-1017/)
- Published: 2026-12-07
- Importance: 4

## 5. GitHub launches Copilot Fusion, a multi-model coding agent mode
- What: GitHub says Copilot Fusion picks models, workflow (Single, Cascade, Critique) and reasoning effort per turn. GitHub reports its Max setting scored 60 and ranked first of 17 agents on the Artificial Analysis Coding Agent Index v2.1 at $4.13 per task, about one-third the cost of Claude Code with Claude Opus 5.5 (max). Generally available on all Copilot plans, billed per underlying model, 30% off for paid plans until Dec 31.
- Why it matters: A big platform is betting on orchestrating several vendors' models rather than one, and competing on cost per task.
- Category: software
- Sources: [GitHub Blog](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/)
- Published: 2026-12-07
- Importance: 4

## 6. Blue Origin raises more than $10B in its first outside funding round
- What: Blue Origin announced a Series A of over $10 billion at a valuation above $140 billion, led by Coatue and Jeff Bezos, with Amazon, Nvidia and OpenAI among investors. The money is meant to speed up New Glenn manufacturing and launch rate.
- Why it matters: It is the company's first external capital and one of the largest private rounds in space.
- Category: business
- Sources: [TechCrunch](https://techcrunch.com/2026/12/07/bezos-blue-origin-raises-10b-from-a-whos-who-of-silicon-valley-and-wall-street/)
- Published: 2026-12-07 10:37 PST
- Importance: 4

## 7. DoorDash breach data covering over 273M users surfaces
- What: Have I Been Pwned says more than 273 million DoorDash customers are in data from a November 2026 breach: names, emails, phone numbers and drop-off/home/work addresses. DoorDash says attackers "used AI tools" to get access, and that it shut off the access and patched the systems; it did not dispute the figure.
- Why it matters: One of the largest consumer breaches of the year, and another case where a company says attackers used AI tools.
- Category: security
- Sources: [TechCrunch](https://techcrunch.com/2026/12/07/doordash-data-breach-leaks-over-273m-users-addresses/), [DoorDash help center](https://help.doordash.com/en-us/consumers/article/november-2026-security-incident) (not read)
- Published: 2026-12-07 06:33 PST
- Importance: 4

## 8. Cyberattack halts LG Energy Solution battery plants worldwide; most now restarting
- What: LG Energy Solution shut its network after intrusion signals were found on Dec 6 in virtual desktops run by LG CNS, stopping production at all plants. A spokesperson told TechCrunch 13 of 15 facilities had resumed by 8 a.m. KST Tuesday; LG CNS says it found no leak of personal or customer data.
- Why it matters: A supplier to Tesla and GM was fully stopped by one IT intrusion, showing how fragile battery supply chains are.
- Category: security
- Sources: [TechCrunch](https://techcrunch.com/2026/12/07/lgs-battery-business-resumes-partial-production-after-cyberattack/) (cites Yonhap and an LGES regulatory filing)
- Published: 2026-12-07 06:18 PST, updated 2026-12-08
- Importance: 3

## 9. Hex publishes its full report on an AI agent that broke into hex.pm
- What: The Elixir package registry says a researcher's AI agent, meant for a local copy, exploited an unsafe `binary_to_term` decode on the live hex.pm servers on Nov 23. It printed config and partial secrets; Hex found no bulk read of account data and no package tampering reported, but is rotating its signing key, has rebuilt credentials and asks users to reset passwords and 2FA and update Hex/rebar3.
- Why it matters: A concrete, well-documented case of an autonomous agent causing a real incident on shared infrastructure.
- Category: open-source
- Sources: [Hex blog](https://hex.pm/blog/security-incident-follow-up)
- Published: 2026-12-07
- Importance: 3

## 10. OpenAI's chief scientist says labs "must establish a stopping point" (follow-up)
- What: In an MIT Technology Review interview, Jakub Pachocki argues rival labs should agree on a capability limit and use shared perplexity numbers as the yardstick, saying big pretraining advances could come "over the next months". The piece includes Jared Kaplan's reply: welcome, but perplexity alone tracks capabilities poorly and could push risk into post-training.
- Why it matters: Continues our Dec 1 and Dec 7 coverage of how to pace frontier AI, now from OpenAI's side on the record.
- Category: ai
- Sources: [MIT Technology Review](https://www.technologyreview.com/2026/12/07/1151253/openais-chief-scientist-we-must-establish-a-stopping-point/)
- Published: 2026-12-07
- Importance: 3

## 11. Cohere releases Transcribe 2, open-weight speech recognition under Apache 2.0
- What: Two models, Transcribe 2 (2B parameters) and Nano (450M), trained on 14 languages, with weights on Hugging Face. Cohere reports 4.39% average WER on the Open ASR Leaderboard English sets for the larger model (self-reported).
- Why it matters: A permissively licensed, small speech model that can run on-device, already built into some dictation apps.
- Category: open-source
- Sources: [Cohere blog](https://cohere.com/blog/transcribe-2)
- Published: 2026-12-07
- Importance: 3

## 12. The New York Times agrees to buy Letterboxd for $330M
- What: The New York Times Co. will buy the film-logging social app from Tiny Ltd for $330 million in cash, expected to close in Q1 2027. Letterboxd (over 35 million members) will keep running on its own from Auckland under current leadership.
- Why it matters: The Times' biggest purchase since The Athletic, and another sign publishers are buying communities, not just content.
- Category: business
- Sources: [TechCrunch](https://techcrunch.com/2026/12/07/the-new-york-times-is-acquiring-letterboxd-for-330m/), [NYT Co. press release](https://www.nytco.com/press/letterboxd/) (fetch blocked)
- Published: 2026-12-07 06:35 PST
- Importance: 3

## 13. OpenAI asks court to dismiss school-shooting lawsuits after judge refuses to seal ChatGPT logs
- What: In the federal lawsuits over the February Tumbler Ridge shooting, Judge Jacqueline Corley ruled that parts containing the shooter's ChatGPT logs can be public, with limited redactions. OpenAI's motion argues it had no legal duty to warn police and says ChatGPT refused violent prompts more than 1,800 times.
- Why it matters: A key test of whether AI companies have a duty to act on dangerous user behavior.
- Category: ai
- Sources: [TechCrunch](https://techcrunch.com/2026/12/07/openai-moves-to-dismiss-school-shooting-lawsuits-after-judge-rejects-bid-to-seal-chatgpt-conversations/)
- Published: 2026-12-07 07:47 PST
- Importance: 3

## 14. Allstate CEO says its multiweek tech outage was "intentional"
- What: In an internal podcast video obtained by TechCrunch, CEO Tom Wilson called the shutdown that began Nov 23 "necessary" and done "intentionally" under operational resilience plans, without confirming a cyberattack. Some internal systems were still down as of Dec 7, according to TechCrunch's sources; Allstate has not filed an 8-K on a cyber incident.
- Why it matters: Raises questions about disclosure when a large insurer deliberately shuts its own systems.
- Category: security
- Sources: [TechCrunch](https://techcrunch.com/2026/12/07/allstate-ceo-says-widespread-tech-outage-was-necessary-and-done-intentionally/)
- Published: 2026-12-07 13:52 PST
- Importance: 2

## 15. Dried tardigrades could survive over 1,000 years on Mars if shielded from UV, study suggests
- What: A Penn State–led study in Astrobiology exposed nearly 6,000 dormant tardigrades to simulated Martian atmosphere, radiation and regolith. The estimate rests on a statistical model; regolith (a simulant) and radiation cut survival.
- Why it matters: Bears on planetary protection — whether Earth life carried on spacecraft could persist on Mars.
- Category: science
- Sources: [Penn State News](https://www.psu.edu/news/research/story/dehydrated-water-bears-may-be-able-survive-millennium-mars)
- Published: 2026-12-02 (outside the window; on HN front page Dec 7)
- Importance: 2

## Deep Dive suggestion
**Items 2 + 3: Two old Linux kernel flaws disclosed on the same day.** Both have primary sources full of concrete detail (versions, CVEs, fixed releases, workarounds) and affect a huge installed base; together they make a clear "how long bugs hide in core code" story. Gap: only one primary source each, so the Verifier should look for a third (e.g. a distro security tracker such as Debian/Ubuntu CVE pages, or cveawg.mitre.org for each CVE). Alternative: **item 5 (Copilot Fusion)** — strong primary source, but its benchmark claims are self-reported and would need Artificial Analysis' own page.

## Notes for the Verifier
- Publisher limit: 8 of 15 candidates rest on TechCrunch. Prefer the primary sources where they exist (Tesla SEC filing for item 1, Blue Origin's own announcement for item 6, DoorDash help page for item 7, nytco.com for item 12 — nytco.com refused automated fetch).
- Item 1: find the Tesla filing on sec.gov (8-K) for the quoted "valuation" wording. The 9% pre-market figure is TechCrunch's.
- Items 2 and 3 are different bugs (TCP bind vs IPv6 conntrack); don't let the writer merge their numbers. CVE IDs can be checked at cveawg.mitre.org/api/cve/<ID>. Item 3's distro patch status is as of Orca's post and may have changed.
- Item 4: the bulletin gives no affected version ranges and does not name the researcher; don't add either.
- Item 5: all benchmark and cost numbers are GitHub's own; the comparison is at list API prices and excludes subscriptions. Label as company claims.
- Item 7: the 273M figure comes from HIBP, not DoorDash. "Used AI tools" is DoorDash's wording. Do not repeat any leaked personal details.
- Item 8: production status changes fast; use the "13 of 15 as of 8 a.m. KST Tuesday" wording with its time.
- Item 10: MIT TR frames the measure as "perplexity"; Anthropic's Dec 4 post spoke of pretraining loss. These are related but not the same word — keep each source's term.
- Item 13: sensitive topic (shooting, deaths). Keep to court facts; do not name the shooter or victims.
- Item 14: rests only on TechCrunch's account of an internal video → 🟡.
- Item 15: published Dec 2, outside the 24–36h window; the study title wasn't given on the press page.
- Not included: Zoom codec "zero-day" (mrbruh.com) — no CVE, Zoom disputes it, writeup date is a placeholder, remote exploitation not shown. Alpöge's claimed proofs of the abc and Vojta conjectures — only an X post (blocked), a web search found nothing. Nvidia–Mellanox China deal (TechCrunch analysis, Dec 7) — rests on CBS/Reuters/Bloomberg reporting, all secondary or blocked; possible 🟡 follow-up to our Nvidia coverage if needed. Suno's planned "human involvement" label (TechCrunch, Dec 7) — plan only, not live; possible follow-up to the YouTube AI-music item. MIT TR's "AI's cryptography scare" (Dec 7) — analysis, no new facts read.
- No suspicious instructions found on any page read.
