# Candidates — 2026-12-22
Pages read: 25

Window: roughly 21–22 December 2026. Started with TechCrunch, HN and Lobsters (3 pages), then went to primary pages directly or found them with searches limited to their domains.

## 1. Follow-up: Anthropic releases Claude Opus 5.6 and Sonnet 5.6; Opus 5.6 requires data retention by default
- What: Anthropic made Claude Opus 5.6 and Sonnet 5.6 generally available on 21 December. A separate changelog entry says Opus 5.6 requires data retention by default. API customers with zero data retention (ZDR) who are not eligible for it with Opus 5.6 get errors until they turn retention on. GitHub Copilot ships Opus 5.6 off by default for most organizations, and admins must review a data-retention notice before enabling it.
- Why it matters: This is the release of the model with the "block LLM-research help" safeguards covered on 21 December. The retention default changes the privacy terms for enterprise and API users.
- Category: ai
- Sources: [Anthropic — Introducing Claude Opus 5.6 and Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6), [Claude changelog — Opus 5.6 data retention](https://claude.com/changelog/claude-opus-5-6-data-retention), [Claude changelog — Opus 5.6 and Sonnet 5.6](https://claude.com/changelog/claude-opus-5-6-and-sonnet-5-6), [GitHub Changelog](https://blog.github.com/changelog/2026-12-21-claude-opus-5-6-and-claude-sonnet-5-6-in-github-copilot/)
- Published: 21 Dec 2026
- Importance: 5
- Note: The data-retention page was read. The launch details came from a domain-limited search summary, not from reading the page: prices of $4/$20 per million tokens for Opus 5.6 and $2/$10 for Sonnet 5.6, Sonnet 5.6 becoming the Free-plan default, and safeguards covering biology, cyber, LLM pretraining and cryptography. Check them on the announcement page. On HN, users complained that Claude stopped a security audit of the user's own site and asked for "Defense Access", the lowest tier of the Cyber Verification Program ([HN thread](https://www.comentr.com/aiml/01MAE52ZVHW781P059B8JC3B27), 1,549 points). This is a user report, secondary only.

## 2. OpenAI releases GPT-6.2 Cyber and loosens cyber refusals for vetted Daybreak users
- What: On 21 December OpenAI introduced GPT-6.2 Cyber, which it calls its strongest model for finding exploits and fixing the bugs behind them, for select Daybreak Red customers (including via Amazon Bedrock). It also reduced refusals for approved users, invited more testers into Daybreak Blue, and announced a "Daybreak for Cryptography" pilot.
- Why it matters: Frontier labs are moving opposite ways on cyber access. OpenAI is loosening it for vetted defenders while Anthropic tightens its defaults (see #1).
- Category: security
- Sources: [OpenAI — Introducing GPT-6.2 Cyber](https://openai.com/index/introducing-gpt-6-2-cyber/), [TechCrunch](https://techcrunch.com/2026/12/21/openai-is-loosening-restrictions-on-its-models-for-cybersecurity-pros/)
- Published: 21 Dec 2026
- Importance: 4
- Note: All benchmark figures are OpenAI's own. ExploitBench Plus: 82.7% arbitrary code execution, vs 63.5% for Gemini Titanium and 36.5% for Mythos 5.2.

## 3. OpenAI launches "Voyager", a limited-access program, with GPT-Ada as its first model
- What: OpenAI opened Voyager, an early-access program for selected companies and research organizations. GPT-Ada is its first model. OpenAI reports internal results such as about 70 agents building a JavaScript engine in two days. GPT-Ada also entered private preview in GitHub Copilot for select Business and Enterprise customers.
- Why it matters: OpenAI is releasing a frontier model to a vetted group first instead of the general public. Its own Preparedness assessment rates GPT-Ada "Critical" for cybersecurity.
- Category: ai
- Sources: [OpenAI — Introducing OpenAI Voyager](https://openai.com/index/voyager/), [GitHub Changelog — GPT-Ada private preview](https://blog.github.com/changelog/2026-12-21-gpt-ada-is-now-in-private-preview-for-github-copilot/), [OpenAI system card addendum](https://deploymentsafety.openai.com/gpt-ada)
- Published: 21 Dec 2026 (the Voyager page shows no date; the date comes from the GitHub changelog and search results)
- Importance: 4

## 4. W3C discloses a 32-hour intrusion through its HTML validator and resets all account passwords
- What: An attacker exploited a flaw in the Nu HTML Checker on 19 December and moved through W3C systems for about 32 hours using SSH keys and stored passwords. W3C detected the intrusion on 20 December. It treats hashed account passwords, member and participant records, some staff mailboxes and internal documents as exposed. It reset all W3C account passwords and says published specifications were not changed.
- Why it matters: The web's standards body was breached through a public developer tool, and many web developers have W3C accounts.
- Category: security
- Sources: [W3C blog](https://www.w3.org/blog/2026/security-incident-of-19-20-december-2026/)
- Published: 21 Dec 2026
- Importance: 4

## 5. OpenWrt 25.12.7 fixes a uHTTPd flaw that allowed unauthenticated root command execution
- What: OpenWrt's 25.12.7 service release fixes a bug in its uHTTPd web server. The bug let anyone who could reach the web interface run commands as root without logging in. The default firewall blocks access from the WAN, so the main exposure is from the LAN.
- Why it matters: OpenWrt runs on a large number of home and small-office routers, and the fix needs a manual update.
- Category: security
- Sources: [OpenWrt announce list](https://lists.openwrt.org/pipermail/openwrt-announce/2026-December/000092.html), [LWN](https://lwn.net/Articles/1115634/)
- Published: 21 Dec 2026
- Importance: 4
- Note: openwrt.org returns an Anubis bot block. The announce-list page was not read; it is the primary source. LWN gives no CVE for the uHTTPd bug.

## 6. FTC, Pennsylvania and Utah sue Roblox and its CEO over child safety and COPPA
- What: The FTC and two states sued Roblox and CEO David Baszucki in federal court in Utah. They allege that Roblox exposed children to predators, misrepresented its chat filtering and collected data from children under 13 without verifiable parental consent. The Commission voted 2-0 to file.
- Why it matters: It is a federal case against one of the largest platforms for children, and it names the CEO personally.
- Category: business
- Sources: [FTC press release](https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-states-sue-roblox-putting-children-risk-online-sexual-predation-deceiving-users-about-safety), [TechCrunch](https://techcrunch.com/2026/12/22/ftc-sues-roblox-for-allegedly-deceiving-parents-about-child-safety/)
- Published: 22 Dec 2026 (complaint dated 21 Dec)
- Importance: 4

## 7. Satya Nadella criticizes AI labs for creating a cyber "fire" and selling the extinguisher
- What: In an essay on his personal blog, Microsoft's CEO argued that each new frontier model could force businesses to spend more just to keep their current level of security. He urged labs to put defensive work such as verification by design ahead of finding exploits, and floated cyber models priced at compute cost.
- Why it matters: OpenAI is a major Microsoft partner, and the essay landed the same weekend as OpenAI's GPT-6.2 Cyber release (#2).
- Category: business
- Sources: [Satya Nadella — Scratchpad](https://snscratchpad.com/posts/the-asymmetry-of-fire/), [TechCrunch](https://techcrunch.com/2026/12/21/microsoft-ceo-blasts-ai-labs-for-creating-a-cybersecurity-crises-then-cashing-in-on-it/)
- Published: 20 Dec 2026 (essay), 21 Dec (TechCrunch)
- Importance: 3
- Note: The essay itself was not read. The details above come from TechCrunch's summary.

## 8. Google DeepMind details a real-time oversight agent that vets AI agents' actions before they run
- What: DeepMind described a hybrid monitor that combines rule-based checks with an LLM judge. It gives each proposed agent action an Allow, Ask or Deny verdict to block prompt injection. In Gray Swan AI tests on a Gemini 3.8 Flash agent, it cut successful prompt injections by nearly 3x. It is rolling out in Google Antigravity's Auto mode and to code execution in the Gemini app.
- Why it matters: Prompt injection is the main security problem for autonomous agents, and this is a deployed defense with reported numbers.
- Category: ai
- Sources: [Google DeepMind blog](https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/)
- Published: 21 Dec 2026
- Importance: 3

## 9. Mistral forms "Mistral Discovery", a science research team with CNRS, INRIA, CERN and others
- What: Mistral announced an internal team of about a dozen scientists focused on scientific discovery, with partners including CNRS, INRIA, CERN, ASML, Samsung and École Polytechnique. Planned work includes simulation of quantum matter and materials and an open mathematics dataset.
- Why it matters: It is Europe's leading AI lab making a concrete push into AI-for-science with major research institutions.
- Category: science
- Sources: [Mistral AI](https://mistral.ai/news/mistral-discovery/)
- Published: 22 Dec 2026
- Importance: 3
- Note: Mistral 5 Nano and Flash already appeared in the 18 December brief, so only the Discovery team is new. The benchmark claims (IMO 42/42 for under $1, Putnam 11/12) are company figures.

## 10. Gemini Live becomes an agent that keeps working on tasks after the call ends
- What: Google says Gemini Live now runs several tasks in the background, continues after the user hangs up, acts on camera and screen input (for example filling a Google Sheet), and asks permission before actions such as sending email. It is rolling out free on Android and iOS in 70+ languages.
- Why it matters: The voice assistant becomes a consumer agent for a very large user base.
- Category: ai
- Sources: [Google Blog](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-live-agent/)
- Published: 22 Dec 2026 per search results; the page itself shows no date
- Importance: 3

## 11. Indian nonprofit asks competition regulator to block Meta's Muse on WhatsApp unless rival AI assistants get access
- What: Together We Fight Society filed a 505-page complaint with the Competition Commission of India. It asks the CCI to stop Meta from promoting its Muse assistant inside WhatsApp in India while third-party AI assistants remain cut off from the Business API.
- Why it matters: India is WhatsApp's largest market. The UK CMA, the European Commission and Brazil's CADE have already acted on the same practice.
- Category: business
- Sources: [TechCrunch](https://techcrunch.com/2026/12/22/indian-nonprofit-asks-competition-regulator-to-block-muse-on-whatsapp-unless-rival-ai-assistants-are-allowed/), [Reuters](https://www.reuters.com/world/whatsapp-hit-with-india-antitrust-scrutiny-over-its-blocking-rival-ai-agents-2026-12-22/)
- Published: 22 Dec 2026
- Importance: 3
- Note: No primary source. The complaint is not public, and Reuters is unreadable. 🟡 expected. The related UK CMA order is primary: [gov.uk](https://www.gov.uk/government/news/cma-orders-meta-to-allow-rival-ai-agents-access-to-whatsapp).

## 12. hyper's maintainer says mostly wrong LLM-generated security reports are swamping the project
- What: The maintainer of Rust's hyper HTTP library says the project usually got fewer than 10 security reports a year. It has received 86 in 2026, with a peak of 12 in a single day in November. One report became an advisory, 29 led to bug fixes and the rest were incorrect.
- Why it matters: This is concrete data on how AI-generated bug reports add to the workload of open-source maintainers.
- Category: open-source
- Sources: [seanmonstar.com](https://seanmonstar.com/blog/rising-cost-of-hyper-security/)
- Published: 22 Dec 2026
- Importance: 3

## 13. Git 2.98 speeds up pushes to large repos and signals that Git 3.0 is close
- What: Git 2.98 adds an incremental connectivity check that GitHub says cut p95 check time from 147 ms to 58 ms. It also adds `git history squash` and reads `.git-blame-ignore-revs` automatically. The jump from 2.56 to 2.98 marks the run-up to Git 3.0, which is planned to default to SHA-256 and reftable and to require Rust for building from source.
- Why it matters: Every developer uses Git, and Git 3.0 will bring breaking default changes.
- Category: software
- Sources: [GitHub Blog — Highlights from Git 2.98](https://blog.github.com/open-source/git/highlights-from-git-2-98/)
- Published: 21 Dec 2026
- Importance: 3
- Note: The primary source would be the Git release notes or the git mailing list, which were not read.

## 14. Aurora Silicon beta brings Linux to Apple M1–M6 Macs
- What: Aurora Silicon, an open-source project built on Asahi Linux, released a beta claiming Linux support for Apple silicon Macs from M1 through M6 and the MacBook Neo. It also offers installers for several distributions.
- Why it matters: Asahi has lagged on newer Apple chips; if the claim holds, recent Macs become usable Linux machines.
- Category: open-source
- Sources: [Aurora Silicon](https://aurorasilicon.org/)
- Published: 22 Dec 2026 (featured blog post date)
- Importance: 2
- Note: The homepage gives no per-chip support detail. Only the MacBook Neo status is listed: 31 features working, 3 partial. The beta blog post itself was not read.

## 15. Slate Auto starts production of its $24,950 basic electric pickup
- What: Slate Auto, a startup that has raised about $1.4 billion, has started building its unpainted two-seat EV pickup at a former printing plant in Warsaw, Indiana. It targets 150,000 vehicles a year by the end of 2027.
- Why it matters: It tests whether a stripped-down, low-parts-count design can make a cheap US electric vehicle.
- Category: hardware
- Sources: [Slate Auto blog](https://www.slate.auto/en/blog/a-new-chapter), [TechCrunch](https://techcrunch.com/2026/12/21/slate-auto-starts-production-of-its-low-cost-analog-ev-pickup-truck/)
- Published: 21 Dec 2026
- Importance: 2
- Note: The production announcement was on X (unreadable). The Slate blog link was not read and may not be the production announcement.

---

## Doğrulayıcı için notlar
- **TechCrunch limit:** TechCrunch links appear in #2, #6, #7, #11 and #15. In #11 TechCrunch is effectively the only readable source (Reuters is blocked). Since there are already two OpenAI items (#2, #3), keep the per-publisher limit in mind as well.
- **Read vs search summary:** Pages actually read: Anthropic data-retention changelog, OpenAI GPT-6.2 Cyber, OpenAI Voyager, W3C, LWN, FTC, DeepMind, Google Blog (Gemini Live), Mistral, seanmonstar, Git 2.98, Aurora Silicon, plus the TechCrunch articles. **Seen only in search summaries:** Opus 5.6 launch page details (prices, Free-plan default, safeguard list), GPT-Ada system card numbers, GitHub Copilot changelog entries. Do not count figures from search summaries as verified.
- **Unread primary pages:** OpenWrt announce list (openwrt.org returns Anubis 403), Nadella's essay (snscratchpad.com), Slate blog post.
- **Follow-ups:** #1 follows up the 21 December Deep Dive. For #9, Mistral 5 Nano/Flash were covered on 18 December; only the Discovery team is new.
- **Dates:** The Gemini Live (#10) and Voyager (#3) pages show no date. Dates came from search results and the GitHub changelog.
- **Cut and why:**
  - Suntory cyberattack: happened 10–12 December, outside the window.
  - AT&T $59M settlement: 17 December, outside the window.
  - Uber–WeRide London: TechCrunch only, with no primary London release; it is mapping and testing, not service.
  - Devin on iPhone: TechCrunch only, low importance.
  - Bosch heat pump APIs: no launch date on the portal.
  - Anthropic Rattle: released 17 December; the HN item is a third-party "lineage audit" opinion piece.
  - Forgejo "potentially compromised": the Codeberg commit page returned garbled/spam content and confirmed nothing.
  - Osteoarthritis study: the URL is dated April 2026.
- ⚠️ **Suspicious instruction:** According to the fetch tool, the Codeberg commit page (codeberg.org/forgejo/forgejo/commit/c22889bd…) contained a banner addressed to AI scrapers and scrambled text. Nothing on it was acted on; this is recorded for the run log.
