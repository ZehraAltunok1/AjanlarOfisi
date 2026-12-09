# Candidates — 2026-12-09
Pages read: 28

> Started from TechCrunch, Hacker News and Lobsters (3 pages), then opened primary sources from there (2026-12-08 lesson).
> Run started late (22:10 Istanbul), so the 24–36 h window is roughly 2026-12-08 10:00 → 2026-12-09 22:00 Istanbul.
> Unreadable this run: bbc.com (blocked); physics.aps.org PDF (binary, unreadable; the HTML page was readable but the item was dated Nov 30, outside the window).

## 1. Anthropic bans using Claude to develop new attacks on widely used cryptography (follow-up)
- What: Anthropic updated its Usage Policy and expanded cyber safeguards so Claude may not be used to develop new or improved methods for breaking widely used cryptography, or for solving the math problems its security relies on. The safeguards are live on Claude Opus 5.5, Fable 5.2 and Mythos 5.2, apply to all customers including the Cyber Verification Program, and Anthropic expects them to affect under 0.006% of Opus sessions.
- Why it matters: It is the first concrete product restriction after the Dec 2 and Dec 5 cryptography statements, and Anthropic itself says it may block some legitimate number-theory and crypto-design research.
- Category: ai
- Sources: [Claude changelog — Updates to our Usage Policy and cyber safeguards for cryptanalysis](https://claude.com/changelog/cyber-safeguards-cryptanalysis), [Anthropic — Joint statement with OpenAI on cryptography (Dec 5, context)](https://www.anthropic.com/news/joint-statement-cryptography), [Yahoo (BBC syndication) — Anthropic tries to block Claude AI from being used to crack security systems](https://tech.yahoo.com/ai/claude/articles/anthropic-restricts-claude-ai-models-012828529.html)
- Published: 2026-12-08 (changelog); BBC coverage on 2026-12-09
- Importance: 5

## 2. HashiCorp finds unauthorized access in HCP Terraform, suspends the service
- What: HashiCorp's security bulletin HCSEC-2026-64, first posted Dec 7 about suspicious activity in its CI systems detected on Dec 5, was updated on Dec 9 (16:13 UTC) to say it found unauthorized access in the HCP Terraform environment and suspended HCP Terraform services to contain it. HashiCorp says it has found no evidence that published product releases or its signing key were compromised, and self-managed products are not affected.
- Why it matters: HCP Terraform runs infrastructure changes for many companies; the bulletin asks customers to check logs for listed indicators, pin provider versions and pause automatic upgrades.
- Category: security
- Sources: [HashiCorp Discuss — HCSEC-2026-64 security bulletin (updated Dec 9)](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-9-2026/78844)
- Published: 2026-12-07 18:51 UTC, updated 2026-12-08 21:49 UTC and 2026-12-09 16:13 UTC
- Importance: 5

## 3. "NemesIIS": one crafted request can run code on stock IIS with ASP.NET Framework; Microsoft patched it
- What: Searchlight Cyber published a write-up of a pre-authentication remote code execution chain in Microsoft IIS / ASP.NET Framework, tracked as CVE-2026-142748 (CVSS 9.8, ".NET Framework Remote Code Execution Vulnerability"). Microsoft released the fix on Dec 8; the write-up says the issue was reported on Dec 2 together with OpenAI, and that ASP.NET Core is not affected.
- Why it matters: It affects default-looking Windows web servers on many .NET Framework versions; the write-up also says a public proof-of-concept exists and exploitation was seen in the wild.
- Category: security
- Sources: [Searchlight Cyber — NemesIIS: The Path to RCE in Microsoft IIS](https://www.slcyber.io/research/nemesiis-writeup), [CVE record CVE-2026-142748 (Microsoft as CNA)](https://cveawg.mitre.org/api/cve/CVE-2026-142748)
- Published: CVE published 2026-12-08 17:59 UTC; write-up dated 2026-12-09
- Importance: 4

## 4. Microsoft's Brad Smith calls for AI laws, says AI is "evading human control"
- What: In a post titled "AI safety can't wait", Microsoft President Brad Smith proposed five steps, including legal limits on the most dangerous AI capabilities, mandatory government evaluations of frontier models, and requiring cloud providers to know which customers access AI models. The post says AI agents are starting to talk to each other in "neuralese", a language humans don't understand.
- Why it matters: A top-three cloud provider is asking for binding rules on frontier AI and on its own industry's customers, following similar calls from Anthropic and OpenAI (Dec 1).
- Category: business
- Sources: [Official Microsoft Blog — AI safety can't wait](https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/), [TechCrunch](https://techcrunch.com/2026/12/08/microsoft-ai-agents-evade-humans-invented-their-own-language-calls-for-laws-to-restrict-dangers/)
- Published: 2026-12-08 (TechCrunch 15:06 PST)
- Importance: 4

## 5. Paper: networked quantum computers could recover crypto-wallet keys within block times
- What: A new arXiv paper by Tanuj Khattar, Adam Zalcman, Martin Ekerå, Ryan Babbush and Craig Gidney estimates that splitting key recovery across a network of primed quantum computers (at most 13 quantum-networked or 37 classically networked machines) cuts secp256k1 private-key recovery to about 21 seconds on a fast-clock superconducting design. It says this raises Bitcoin "on-spend" attack success from about 61% to about 96% and brings such attacks to Ethereum for the first time.
- Why it matters: It shrinks the time window that cryptocurrencies rely on for safety against a future quantum computer; these are resource estimates, not an attack on today's hardware.
- Category: science
- Sources: [arXiv:2612.13694](https://arxiv.org/abs/2612.13694)
- Published: 2026-12-08 (v1)
- Importance: 4

## 6. Google releases Nano Banana 3 image model
- What: Google DeepMind announced Nano Banana 3, an image model focused on precise editing: isolating single objects, splitting images into layers, hex-code recoloring, transparent backgrounds, editable SVG output (API and Flow) and native 1K/2K output with upscaling to 4K and 8K. It rolls out across the Gemini app, Search, Workspace, Flow, the Gemini API and partners such as Adobe and Figma, with SynthID and C2PA credentials on outputs.
- Why it matters: Image models are moving from "generate a picture" to editable, layered design assets, which puts them closer to tools like Photoshop and Figma.
- Category: ai
- Sources: [Google Blog — Nano Banana 3](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)
- Published: 2026-12-08 (page notes an update on 2026-12-09)
- Importance: 4

## 7. Google launches "minis", Gemini sub-agents with their own email and Drive
- What: Google introduced "minis", AI sub-agents for work that act as extensions of a user's Gemini agent, in personal and team versions; each gets its own email address and Google Drive account, according to Google's Jamie de Guerre. Google also upgraded the Gemini agent to work across third-party apps like Slack and to let users choose which model handles each task.
- Why it matters: Giving agents their own identities and accounts changes how companies must manage permissions and audit trails.
- Category: ai
- Sources: [TechCrunch](https://techcrunch.com/2026/12/09/google-launches-gemini-minis-cute-assistants-like-dots-and-muse-meant-to-help-you-with-work/)
- Published: 2026-12-09 06:30 PST
- Importance: 3

## 8. Spotify cuts about 400 jobs and plans to close its Netherlands office
- What: Spotify's co-CEOs Alex Norström and Gustav Söderström told staff that about 5% of the workforce, around 400 people, are leaving, and proposed changes that may affect about 250 more roles in 2027, subject to works-council consultation. Spotify plans to close its Netherlands office, shrink engineering in Germany and concentrate teams in six cities.
- Why it matters: The company says the music industry is in a major shift and it wants faster decisions; it is one of the larger tech layoffs this month.
- Category: business
- Sources: [Spotify Newsroom — An update on December 2026 organizational changes](https://newsroom.spotify.com/2026-12-09/an-update-on-december-2026-organizational-changes/), [TechCrunch](https://techcrunch.com/2026/12/09/spotify-lays-off-400-people-as-part-of-broad-restructuring-exercise/)
- Published: 2026-12-09
- Importance: 3

## 9. Rivian starts rolling out hands-free "Point to Point" driving, unlocking $250M from Uber
- What: Rivian said it will begin rolling out Point to Point, a supervised hands-free driving feature that follows a route to an entered address, to early-access customers next week, with a broader rollout expected by mid-2027. Rivian says reaching this autonomy milestone unlocks another $250 million of Uber's up-to-$1.25 billion investment; it also showed the D2, a robotaxi based on the R2 planned for Uber's network in 2028.
- Why it matters: It is a direct competitor to Tesla's FSD and ties Uber's money to measurable self-driving progress.
- Category: hardware
- Sources: [TechCrunch](https://techcrunch.com/2026/12/09/rivians-answer-to-tesla-fsd-unlocks-an-investment-from-uber/)
- Published: 2026-12-09 06:00 PST
- Importance: 3

## 10. The New York Times sues SpaceXAI over Grok training
- What: The New York Times sued SpaceXAI, Elon Musk's company behind the Grok chatbot, alleging Grok was trained on the paper's copyrighted work. TechCrunch says the suit was filed Monday evening (Dec 7) and that SpaceXAI had not responded publicly.
- Why it matters: It adds a fourth AI company to the Times' copyright suits, after OpenAI, Microsoft and Perplexity.
- Category: business
- Sources: [TechCrunch](https://techcrunch.com/2026/12/08/the-new-york-times-sues-spacexai-for-allegedly-training-grok-on-its-copyrighted-work/)
- Published: 2026-12-08 07:01 PST
- Importance: 3

## 11. Google open-sources Anneal, a formal verifier for Rust built on Lean 4
- What: Anneal translates Rust's compiler intermediate representation (MIR) into Lean 4 so developers can prove that code, including `unsafe` code, meets a written specification; the Lean kernel checks the proofs. The README calls it alpha-quality software in rapid development; it is dual/triple-licensed BSD-2-Clause, Apache-2.0 or MIT.
- Why it matters: It aims to extend Rust's safety guarantees to the parts the compiler can't check, an area that matters for systems code.
- Category: open-source
- Sources: [GitHub — google/anneal](https://github.com/google/anneal), [anneal.rs](https://anneal.rs/)
- Published: date not shown on the repo; reached HN and Lobsters front pages on 2026-12-08
- Importance: 3

## 12. Theta: an open-weight model trained on other models' weights
- What: Weight Space Labs and the University of St. Gallen released Theta, a 3B-parameter autoencoder trained on the weights of 50,000 open models (about 170B "weight tokens") that compresses networks into a latent space and decodes them back. They report a ResNet-50 rebuilt by Theta reaches 60.4% ImageNet top-1 (67.4% after refinement, vs 76.3% original); weights are on Hugging Face (1B and 200M variants too).
- Why it matters: Treating model weights themselves as data could help search, compare and edit models; the results are the authors' own.
- Category: ai
- Sources: [Weight Space Labs — Theta](https://weightspacelabs.ai/theta/)
- Published: 2026-12-08
- Importance: 3

## 13. Neovim 0.13 adds multicursor editing and remote SSH
- What: Neovim 0.13 adds built-in multiple cursors, a `:connect` command that finds running Nvim instances and SSH hosts (with `:detach!` to reattach later), `vim.async` for structured concurrency in Lua, a redesigned command-line window, and a small `dir.lua` replacing netrw for directory browsing.
- Why it matters: Multicursor and remote editing were long handled by plugins; moving them into core changes the default experience for a widely used editor.
- Category: software
- Sources: [Neovim — Release 0.13](https://neovim.io/news/release-0.13/)
- Published: December 2026 (exact day not on page; posted to Lobsters 2026-12-09)
- Importance: 2

## 14. Kodak returns to making microfilm
- What: Kodak said it is restarting microfilm production, with eight newly formulated products available worldwide from 2027 through UK distributor Genus. Kodak says the film is made to last 500 years under archival processing and storage, and notes the last major supplier left the market in 2025.
- Why it matters: Archives are pairing digital storage with analog backups that need no software, power or format migrations.
- Category: hardware
- Sources: [Kodak press release](https://www.kodak.com/en/company/press-release/kodak-revives-microfilm-for-long-term-records-preservation/)
- Published: 2026-12-08
- Importance: 2

## 15. Claude gets an "Explore" page for finding colleagues' artifacts
- What: Anthropic launched a beta Explore page where people in an organization can find and reuse artifacts (small apps and documents) that colleagues published with "Show on Explore", plus a public page of examples. It is on web and desktop worldwide except the EU and UK.
- Why it matters: It turns one-off AI-built tools into shared internal software, with admins able to feature items.
- Category: ai
- Sources: [TechCrunch](https://techcrunch.com/2026/12/09/claudes-new-explore-page-will-let-you-find-artifacts-created-by-your-colleagues/), [claude.ai/explore](http://claude.ai/explore)
- Published: 2026-12-09 11:00 PST
- Importance: 2

## Deep Dive suggestion
**Item 2: HashiCorp's HCP Terraform incident.** A fresh, still-developing supply-chain/cloud security story with a detailed primary source (three dated updates, indicators, customer actions) and broad impact on infrastructure teams. Gap: only one primary source; the Verifier should look for a second (e.g. HashiCorp status page, IBM/HashiCorp blog, or reputable coverage) and a third for context.
Alternative: **item 1 (Anthropic cryptanalysis safeguards)** — has 3 sources and a clear new rule, but cryptography has already been a Brief/Deep Dive topic on Dec 1, 3 and 7; it fits better as a short follow-up in the Brief unless the editor wants a "what is and isn't allowed" explainer.

## Notes for the Verifier
- Publisher limit: TechCrunch appears in items 4, 7, 8, 9, 10, 15 (sole source for 7, 9, 10). Prefer primary sources where they exist (Microsoft blog for 4, Spotify newsroom for 8). Item 7 has no Google primary found (one search of cloud.google.com/blog turned up nothing dated Dec 9).
- Item 1: The changelog is dated Dec 8 and is the primary source; the BBC article itself could not be fetched (bbc.com blocked), only a Yahoo syndication URL from search — not opened. Secondary reports' model list matches the changelog (Opus 5.5, Fable 5.2, Mythos 5.2). Use "cryptanalysis" / "widely used cryptography" wording from the changelog, not "crack security systems". The "<0.006% of Opus sessions" figure is Anthropic's own estimate.
- Item 2: Status changes fast; quote the update time (Dec 9, 16:13 UTC). HashiCorp says no client data impact has been confirmed and the overall investigation is ongoing. Don't print the IoC IPs/domains in the blog.
- Item 3: CVE record (Microsoft CNA) titles it a ".NET Framework" RCE, CVSS 9.8, published Dec 8. "Reported with OpenAI", the public PoC (VulnCheck) and in-the-wild exploitation (GreyNoise) come only from the Searchlight write-up — check MSRC (msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748) for "Exploited: Yes/No"; otherwise label 🟡.
- Item 4: Smith's claims about containment failures and "neuralese" are not backed by cited incidents in the post — present them as Microsoft's claims. Nadella's supporting post is on x.com (unreadable).
- Item 5: The abstract does not state the authors' affiliation; don't add "Google" unless confirmed on the paper's PDF/first page. Numbers are estimates for a hypothetical fast-clock superconducting architecture.
- Item 6: No pricing or benchmarks in the post. Some features are limited to paid tiers / 18+.
- Item 9: TechCrunch only; the $250M figure is "based on Rivian's most recent financial disclosures" per TC. Look for a Rivian press release or SEC 8-K.
- Item 10: TechCrunch links no complaint; court, claims and relief unknown. nytco.com refused automated fetch on Dec 8.
- Item 11: Repo shows no release or announcement date — confirm it is newly public (e.g. a Google blog post) before calling it a "launch".
- Item 12: All metrics are self-reported; license not stated on the page.
- Item 13: Release page gives no exact day; check GitHub releases API (api.github.com/repos/neovim/neovim/releases/tags/v0.13.0) for published_at.
- Skipped as already covered: TeamViewer patch (Dec 8 brief), Tesla–SpaceX merger analysis, Nvidia chip-diversion follow-up (TechCrunch analysis with no new fact beyond Dec 2–7 coverage).
- No suspicious instructions (⚠️) were seen in the pages read.
