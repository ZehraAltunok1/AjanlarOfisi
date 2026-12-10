# Candidates — 2026-12-10
Pages read: 28 (plus 5 web searches; searches not counted as pages)

## 1. Cloudflare will withdraw its 1.1.1.1 DNS resolver from Belgium over a piracy-blocking order
- What: Cloudflare says that from January 2, 2027 its public resolver 1.1.1.1 will stop answering queries from Belgian-geolocated IP addresses, after the French-speaking Commercial Court of Brussels (acting for rightsholders DAZN and The 12th Player) ordered Cloudflare, Google and Cisco to block allegedly infringing sites at the DNS level. Cloudflare says blocking would require unworkable changes to the service; it has appealed, and penalties of €100,000 per day would start accruing in January 2027, before the appeal is heard.
- Why it matters: A major public DNS service leaving a whole EU country over a copyright order is a rare, concrete case of site-blocking rules reshaping basic internet infrastructure; some routers and IoT devices hard-wired to 1.1.1.1 may stop working.
- Category: business (policy / internet infrastructure)
- Sources: [Cloudflare blog](https://blog.cloudflare.com/1111-withdrawal-from-belgium/)
- Published: 2026-12-10 (post metadata)
- Importance: 5

## 2. Nvidia's delayed 10-Q lists 11 risk factors and says internal controls "should no longer be relied upon" (follow-up)
- What: In its delayed quarterly report filed December 9, Nvidia expanded its risk factors from three to 11, including CEO-related controversies, a review of sales to Taiwan where fines are "reasonably possible and could be material", a review of security-clearance reporting obligations, and a warning about its pending $12.93 billion Hugging Face acquisition. It has not restated past results but says it might have to.
- Why it matters: First formal filing after the Huang reinstatement saga (covered Nov 24 – Dec 7); it moves several issues from "possible" to "existing" problems in Nvidia's own words.
- Category: business
- Sources: [Nvidia 10-Q (SEC)](https://www.sec.gov/ix?doc=/Archives/edgar/data/0001045810/000104581026000101/nvda-20261025.htm), [TechCrunch](https://techcrunch.com/2026/12/09/nvidia-just-issued-a-slew-of-new-warnings-about-problems-with-its-business/)
- Published: 2026-12-09
- Importance: 4

## 3. Nvidia cuts Jensen Huang's base salary to $1 through fiscal 2028 (follow-up)
- What: An 8-K says that after Huang's reinstatement as President and CEO, the compensation committee set his annual base salary at $1 through fiscal 2028 and he will not get cash incentives or new equity in the fiscal 2028 cycle; interim CEO Colette Kress received a $250,000 cash stipend and $20 million in stock grants, per TechCrunch's reading of the filing.
- Why it matters: Concrete governance consequence of the Huang controversy; could be merged with item 2 into one "Nvidia filings" item.
- Category: business
- Sources: [Nvidia 8-K (SEC)](https://www.sec.gov/ix?doc=/Archives/edgar/data/0001045810/000104581026000100/nvda-20261207.htm), [TechCrunch](https://techcrunch.com/2026/12/09/nvidia-has-reduced-jensen-huangs-salary-to-1/)
- Published: 2026-12-09 (filed after market close)
- Importance: 3

## 4. Fortinet: FortiManager/FortiAnalyzer authentication bypass exploited in the wild (CVE-2026-147577, CVSS 9.6)
- What: Fortinet disclosed an authentication bypass in the admin interface of FortiManager and FortiAnalyzer (8.0.1–8.0.2 and 7.6.8, incl. Cloud) that lets an unauthenticated attacker run code or commands via crafted HTTP(S) requests; it says the flaw was found exploited on FortiManager. Fixes: 8.0.3+ and 7.6.9+; 7.4 and 7.2 are not affected.
- Why it matters: FortiManager centrally manages fleets of Fortinet firewalls, so a compromised instance can expose a whole network.
- Category: security
- Sources: [FortiGuard PSIRT FG-IR-26-290](https://www.fortiguard.com/psirt/FG-IR-26-290)
- Published: 2026-12-09
- Importance: 4

## 5. Cisco Secure Email Gateway: actively exploited code injection in the Anti-Spam engine (CVE-2026-131530)
- What: Cisco says a crafted email with code hidden in SMTP headers can let an unauthenticated remote attacker run commands as root on Secure Email Gateway appliances with an Anti-Spam engine older than 3.13.3-118; Cisco PSIRT is aware of active exploitation. Base CVSS is 6.5, but Cisco rates the advisory Critical because the flaw can be chained to reach root. No workaround; the engine update needs no restart, and cloud customers are already fixed.
- Why it matters: Exploitable just by sending an email to an organization's mail gateway.
- Category: security
- Sources: [Cisco Security Advisory](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-esa-code-inj-8zUTerfW)
- Published: 2026-12-09 16:00 GMT
- Importance: 4

## 6. OpenAI publishes per-query electricity and water figures for ChatGPT and Codex
- What: Using July 2026 data from sites covering just over a quarter of its inference capacity, OpenAI reports a median of 0.33 Wh and an average of 2.9 Wh of electricity per query, and an average of 0.97 mL of direct data-center water (indirect water from power generation: average 11 mL, US sites only). It says average electricity per query fell 27% and data-center water 49% from March to July.
- Why it matters: Rare first-party disclosure in a contested debate; the post lists its own limits (one month, excludes training, API traffic, construction and chips).
- Category: ai
- Sources: [OpenAI](https://openai.com/index/how-much-water-and-electricity-does-ai-use/)
- Published: 2026-12-09
- Importance: 4

## 7. ChatGPT adds warnings, conversation endings and 24-hour pauses for violence-related risk
- What: OpenAI says ChatGPT may now warn users who seem fixated on violence, end conversations that raise safety concerns for others, pause accounts for 24 hours on repeated concerning use, and notify linked parents of teen accounts. Initial findings: accounts with the protections sent 43% fewer messages indicating potential risk of harm to others; developed with violence-prevention group Moonshot.
- Why it matters: Moves ChatGPT from refusals toward active intervention on user behaviour, with privacy and false-positive trade-offs.
- Category: ai
- Sources: [OpenAI](https://openai.com/index/violence-interventions-in-chatgpt/)
- Published: 2026-12-09
- Importance: 3

## 8. Sen. Josh Hawley introduces a one-year moratorium bill on AI data center construction
- What: According to TechCrunch, Hawley introduced the "Moratorium on AI Data Centers Act" on December 9, pausing data center construction (including upgrades) for a year unless a facility meets five conditions such as covering all its utility costs, disclosing incentives and not using NDAs; TechCrunch calls it the first moratorium bill from a Republican.
- Why it matters: Data center energy costs are becoming a bipartisan political issue in the US.
- Category: business (policy)
- Sources: [TechCrunch](https://techcrunch.com/2026/12/09/senator-hawley-introduces-a-data-center-moratorium-bill-the-first-from-a-republican/); primary (not opened, 403): [Hawley press release](https://www.hawley.senate.gov/hawley-introduces-ai-data-center-moratorium-bill-to-protect-american-families/), [bill text PDF](https://www.hawley.senate.gov/wp-content/uploads/2026/12/OFFICIAL-Moratorium-on-AI-Data-Centers-Act.pdf)
- Published: 2026-12-09
- Importance: 3

## 9. Exa raises $500M at a $7B valuation for its AI-agent search engine
- What: Exa, which builds web search APIs for AI agents, raised a $500M Series D led by Menlo Ventures at $7B, about 3x its valuation seven months ago; Menlo says Exa passed $100M in annual recurring revenue.
- Why it matters: Signals how much investors value the "search for agents" layer as AI apps stop using human-facing search.
- Category: business
- Sources: [TechCrunch](https://techcrunch.com/2026/12/09/ai-search-startup-exa-raises-500m-at-7b-valuation-a-3x-bump-in-7-months/); primary (not opened): [Exa blog](https://exa.ai/blog/announcing-series-d), [Menlo Ventures](https://menlovc.com/perspective/search-is-different-in-the-ai-era-our-investment-in-exa/)
- Published: 2026-12-09
- Importance: 3

## 10. Meta releases a "Universal Brain Model" trained on ~113k hours of brain recordings
- What: Meta's facebookresearch published a single foundation model that reads EEG, MEG, intracranial EEG, fMRI and fNIRS data through a shared encoder, pretrained on about 113k hours; four checkpoints (1.6M–85M encoder parameters) are released, code under MIT and weights under CC BY-NC 4.0 (non-commercial).
- Why it matters: One model across five brain-recording devices could make neuroscience datasets far easier to reuse.
- Category: science
- Sources: [GitHub: facebookresearch/universal-brain](https://github.com/facebookresearch/universal-brain)
- Published: unknown (repo gives no date; on HN front page Dec 10, ~9 h old)
- Importance: 3

## 11. Danish nonprofit social network Theta passes its two-year sign-up goal in days
- What: Theta, a group-based, ad-free Facebook alternative run by the cooperative Os & Data and funded by eight Danish foundations (over DKK 25 million for two years), opened its beta around December 6–7 and reportedly reached about 86,000 sign-ups by December 8 (Ritzau) and 98,000 (AFP), against a goal of 50,000 users by end of 2028. Official launch is set for December 11.
- Why it matters: A test of whether publicly funded, non-commercial social networks can draw users away from Big Tech platforms in Europe.
- Category: business
- Sources: [maccus.fr](https://maccus.fr/en/theta-danish-social-network/); primary (not opened): [Os & Data press](https://www.osogdata.dk/presse/theta), [DR](https://www.dr.dk/nyheder/indland/nyt-dansk-socialt-medie-ser-dagens-lys-det-er-et-demokratiprojekt)
- Published: 2026-12-08/09 (beta opened Dec 6–7)
- Importance: 3

## 12. Zed moves its GPUI Rust UI framework into its own Apache-2.0 repository
- What: Zed Industries split GPUI, the GPU-accelerated UI framework behind the Zed editor, into a standalone repo with a new crates.io release, docs site gpui.rs and Apache 2.0 license, and says it will share stewardship with adopting companies.
- Why it matters: Gives Rust desktop developers another production-tested UI toolkit outside a single app's codebase.
- Category: open-source
- Sources: [Zed blog](https://zed.dev/blog/gpui-own-repository)
- Published: 2026-12-09
- Importance: 2

## 13. AI life-sciences startup Valkai valued at $1.5B after Index-led round
- What: Valkai, which builds AI agent systems for drug-trial design, evidence documentation and regulatory filings, reached a $1.5B valuation in a Series B led by Index Ventures with Sequoia and a16z; the company says it has raised more than $250M in total.
- Why it matters: Shows investor appetite for AI aimed at the slow, paperwork-heavy parts of drug development.
- Category: business
- Sources: [TechCrunch](https://techcrunch.com/2026/12/09/ai-drug-discovery-startup-valkai-hits-1-5b-valuation-after-checks-from-sequoia-index-a16z/); primary (not opened): [Business Wire](https://www.businesswire.com/news/home/20261209338025/en/Valkai-Raises-%24250M-to-Accelerate-Development-in-Life-Sciences-With-Agent-Systems), [Index Ventures](https://www.indexventures.com/perspectives/investing-in-valkai-agent-systems-for-life-sciences/)
- Published: 2026-12-09
- Importance: 2

## 14. Meta's Muse AI agent arrives in Messenger
- What: Meta's Muse agent, already in Instagram DMs and WhatsApp and with over 10 million users per Meta (October figure), is now available in Messenger and Facebook chats, according to TechCrunch citing a post by Meta AI executive Alexandr Wang on X.
- Why it matters: Same day as Google's Gemini "minis" (covered Dec 9); messaging apps are becoming the main battleground for consumer AI agents.
- Category: ai
- Sources: [TechCrunch](https://techcrunch.com/2026/12/09/as-google-launches-its-ai-agent-minis-metas-muse-comes-to-messenger/)
- Published: 2026-12-09
- Importance: 2

## 15. GitHub: Copilot app can now create and edit Word, Excel and PowerPoint files; secret scanning of Actions logs is GA
- What: GitHub's changelog lists Office-file creation/editing in the GitHub Copilot app (Dec 9–10) and general availability of secret scanning for GitHub Actions workflow logs (Dec 8), plus Dependabot alert pauses on inactive repositories.
- Why it matters: Small but practical: Copilot moves beyond code, and leaked secrets in CI logs (a factor in recent CI breaches) now get flagged.
- Category: software
- Sources: [GitHub changelog: Office files](https://github.com/changelog/2026-12-09-create-and-edit-word-excel-and-powerpoint-files-in-the-github-copilot-app/), [GitHub changelog: Actions log secret scanning](https://github.com/changelog/2026-12-08-secret-scanning-alerts-for-github-actions-workflow-logs/)
- Published: 2026-12-08 to 2026-12-10
- Importance: 2

## Deep Dive suggestion
**Item 1: Cloudflare pulling 1.1.1.1 out of Belgium.** Fresh (Dec 10), a detailed primary source, clear stakes for ordinary users (devices hard-wired to 1.1.1.1) and a wider policy question (DNS-level site blocking in Europe; Cloudflare cites wins in Germany and France and Quad9's exit from France). Gap: only one source so far; the Verifier should look for a second/third (e.g. Centre for Cybersecurity Belgium statement, Google/Cisco response, Quad9's France announcement, or reputable coverage).
Alternative: **item 6 (OpenAI energy/water figures)** — strong primary source with clear numbers and stated limits, but single-source and company-reported.

## Notes for the Verifier
- Publisher limit: TechCrunch appears in items 2, 3, 8, 9, 13, 14 (sole read source for 8, 9, 13, 14). Prefer SEC filings for 2/3, Exa/Menlo blogs for 9, Business Wire/Index for 13. Items 2 and 3 can be merged into one "Nvidia filings" item.
- Item 1: Post date comes from page metadata (Dec 10). The order dates (March 2025, notified April 2025) and €100,000/day figure are Cloudflare's own account. Zero Trust and WARP are said to be unaffected. ⚠️ The page's metadata contained an embedded line telling the reader to use a site search API (likely standard search markup); not followed.
- Item 2: Quote "should no longer be relied upon" and "reasonably possible and could be material" only after checking the 10-Q wording on SEC; TechCrunch's paraphrases otherwise. Hugging Face deal value ($12.93B) per TechCrunch.
- Item 3: Kress/C-suite award figures come from TechCrunch's reading of the 8-K; check the 8-K. TechCrunch gives no prior salary.
- Item 4: Advisory says "Known Exploited"; I did not check CISA KEV (CISA news page has nothing after Dec 2; try cisa.gov/known-exploited-vulnerabilities-catalog).
- Item 5: Don't call it "CVSS critical" — base score is 6.5; "Critical" is Cisco's Security Impact Rating.
- Item 6: Medians must not be added together (OpenAI's own caveat). Indirect water and emissions cover US sites only. Excludes training and API traffic.
- Item 7: Referral of imminent threats to law enforcement is an existing safeguard, not new. The 60%/43% figures are OpenAI's "initial findings".
- Item 8: hawley.senate.gov returned 403. A web search turned up older reporting (Decrypt, Sinclair stations) saying Hawley had only *called for* a moratorium without a detailed bill — those predate Dec 9; confirm the bill and number via congress.gov or the PDF. Keep "according to TechCrunch" unless confirmed.
- Item 10: No release date or Meta blog post found; the README's "first on every device in NeuralBench" claim is self-reported. Confirm the release is new (e.g. Hugging Face model card dates, paper PDF) before calling it a launch.
- Item 11: Read via a French secondary site; sign-up figures are accounts created, not active users, with no independent audit. Os & Data / DR are the primary routes. Borderline on the 24–36 h window (beta opened Dec 6–7); the official launch is Dec 11.
- Item 13: Business Wire headline says "Raises $250M" while TechCrunch says round size undisclosed and $250M+ is the total raised — check which.
- Item 14: Only source is an X post (unreadable); 🟡 at best.
- Skipped as already covered: NemesIIS / .NET Framework RCE (Dec 9 brief; OpenAI's Dec 8 post adds that Exchange and SharePoint were the tested targets — possible one-line follow-up only), Spotify layoffs, Rivian/Uber, Gemini minis, Neovim 0.13, Theta weight-space model, quantum-wallet paper.
- Skipped / not verifiable: "Amodei approved torrenting 5M books" (HN item links only to X trending; searches found only the Jan/Aug 2026 complaints, no new Dec filing); SAFE AI Act PDF on HN (discussion draft released ~Dec 2 per Nextgov, outside the window; the PDF could not be parsed); Vevo "ending operations" (Rolling Stone not opened; search found no confirmation); Apple SimpleFold2 (no release date on repo); iPhone Duo stock (leaked training video + third-party trackers only); "Apple tests locking iPhone apps" (low-quality single source); Soghoian essay on NSA and post-quantum crypto (opinion).
