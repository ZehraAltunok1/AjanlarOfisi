# Candidates — 2026-12-03
Pages read: 29

> Window: roughly 2026-12-01 evening to 2026-12-03 morning (TechCrunch relative timestamps and primary-page dates).
> Fetch attempts counted as pages, including one 403 (nsa.gov) and one 301 redirect (github.blog → blog.github.com).
> No suspicious instructions were found in any page. The Perplexity postmortem quotes the attacker's operator prompt (an instruction to obtain Bedrock-capable credentials); it is quoted evidence inside the article, not addressed to us, and was not acted on.
> Skipped as already published: Nvidia/SpaceX orbital data centers (Dec 2), Claude on Apple Watch (Dec 2), Motional on Uber (Dec 2), Amazon Ergo (Dec 1).

## 1. US agencies and eight tech companies push an immediate move to post-quantum cryptography after AI-found weaknesses (follow-up)
- What: On Dec 2, ONCD, NSA and CISA issued a joint statement saying frontier AI models from US companies have made discoveries that affect the security of some cryptography in use, while assessing these advances "do not present an immediate and widespread threat". NSA separately advised National Security Systems to accelerate the move to post-quantum algorithms (ML-KEM, ML-DSA) immediately. The same day Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle published a joint statement backing the US guidance and urging migration to NIST PQC standards "as soon as possible".
- Why it matters: The first official signal that AI-driven math results are forcing a faster crypto migration; it touches TLS, SSH, VPNs and PKI everywhere.
- Category: security
- Sources: [CISA (joint ONCD/NSA/CISA statement)](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities), [OpenAI (industry joint statement)](https://openai.com/index/joint-statement-post-quantum-cryptography/), [Anthropic (same statement)](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography), [Filippo Valsorda analysis](https://words.filippo.io/nsa-advisory/), [NSA press release](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)
- Published: 2026-12-02
- Importance: 5
- Note: nsa.gov returned 403; the NSA advisory's contents (ML-KEM/ML-DSA, exclusion of most elliptic curves besides P-384/P-521, RFC 10024 hybrid, RSA 3072/P-384 roots) are known only via Filippo Valsorda's post (secondary, expert). His view that 256-bit elliptic curves (X25519, Ed25519, P-256) are "likely broken or significantly weaker" is his inference, not an official statement. The CISA statement names no algorithms and references Executive Order 14412. Follow-up to the Dec 1 item "An AI-found quantum attack on module lattices gets a cautious reading" — Valsorda calls that lattice result purely theoretical. HN #2 (2,375 points).

## 2. WireGuard starts work on a post-quantum "v2"; PSK as stopgap
- What: Jason A. Donenfeld wrote on the WireGuard list (Dec 2, 21:05 UTC) that he has begun investigating a WireGuard v2 protocol update, citing the NSA release and "recent chatter" about AI-made math advances. Until then, users can use WireGuard's 256-bit pre-shared key slot, either shared offline or filled with a post-quantum key exchange run inside the tunnel. No timeline given.
- Why it matters: Shows the crypto advisory already reaching widely used open-source infrastructure.
- Category: open-source
- Sources: [WireGuard mailing list](https://lists.zx2c4.com/pipermail/wireguard/2026-December/009817.html)
- Published: 2026-12-02 21:05 UTC
- Importance: 3
- Note: Could be merged into item 1 as a sub-point. HN #5 (861 points).

## 3. Perplexity details how it fought off an autonomous AI attacker hunting for Bedrock credentials
- What: Perplexity's Dec 2 postmortem describes a late-Oct to early-Nov campaign run with Cairn, an open-source agent harness, aiming to obtain credentials to call two frontier models via Amazon Bedrock. Perplexity says nothing internal was accessed; it found the attacker's exposed server and warned two other targeted companies, one of which ("Company A") lost a customer OAuth credential from deleted git history and short-lived AWS credentials (without Bedrock permissions).
- Why it matters: A detailed, first-hand account of an LLM-driven intrusion campaign targeting access to AI models themselves.
- Category: security
- Sources: [Perplexity](https://www.perplexity.ai/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker), [TechCrunch](https://techcrunch.com/2026/12/02/perplexity-caught-an-autonomous-ai-hacker-trying-to-steal-tokens/)
- Published: 2026-12-02 (TechCrunch 11:29 AM PST)
- Importance: 4
- Note: Numbers from the postmortem: ~48,000 requests in 13 minutes on Nov 2 (peak >200 req/s), >40 disposable accounts, ~290 proxies. TechCrunch links Cairn to the earlier "Artex" harness — TechCrunch's comparison, not Perplexity's.

## 4. Jensen Huang's closed-door House testimony: admits some chips were diverted to China (follow-up)
- What: TechCrunch reports that in nearly 12 hours of closed-door testimony to House committees (Tuesday, Dec 1), Huang acknowledged under oath that some Nvidia chips were diverted to China, and could not answer several questions about Megaspeed, per a House Foreign Affairs Committee readout. General Counsel Tim Teter was due Wednesday; Huang's public Senate Banking Committee hearing is Thursday (Dec 3).
- Why it matters: Follow-up to the Nov 24 and Dec 2 Nvidia items; the Senate hearing is today.
- Category: business
- Sources: [TechCrunch](https://techcrunch.com/2026/12/02/nvidia-ceo-jensen-huangs-hearing-in-a-word-yikes/)
- Published: 2026-12-02 8:55 AM PST
- Importance: 4
- Note: No transcript released yet. The primary source would be the House Foreign Affairs Committee readout (foreignaffairs.house.gov, not opened). Claim that VP JD Vance called the board comes from Rep. Ro Khanna's account. Headline/framing is editorial; Trump stock figure is inconsistent in the article ($53M vs $58M) — avoid.

## 5. Jeff Dean's Discovery Loop raises a $1.2B seed round
- What: Discovery Loop, founded in August by former Google chief scientist Jeff Dean with Sanjay Ghemawat, Quoc Le and Oriol Vinyals, announced a $1.2B seed led by Radical Ventures and Khosla Ventures, with Lightspeed, Kleiner Perkins, Doerr Capital, Alphabet and 200+ individuals. It is a public benefit corporation with 43 staff and has not named a product.
- Why it matters: One of the largest seed rounds on record, for a lab aiming to automate research itself.
- Category: business
- Sources: [Discovery Loop](https://www.discoveryloop.com/blog/our-seed-round/), [TechCrunch](https://techcrunch.com/2026/12/02/jeff-deans-new-startup-discovery-loop-raises-whopping-1-2b-seed/)
- Published: 2026-12-02 (TechCrunch 1:42 PM PST)
- Importance: 4
- Note: Founders' surnames are only in TechCrunch (the blog uses first names). "10x as productive per person" and ">5,000 automated improvement loops" are company claims. "Largest seed" is not stated by sources — don't write it as fact.

## 6. OpenAI drops its Cursor cutoff after a new deal with SpaceX
- What: OpenAI said on Dec 2 it had dropped its planned cutoff of Cursor (now Grok Build, after SpaceX's acquisition) and signed an agreement with SpaceX that keeps OpenAI models available there, with stronger usage protections. OpenAI also said it will expand access to its Astra models.
- Why it matters: Reverses a high-profile rift between OpenAI and Musk's companies over a popular coding tool.
- Category: ai
- Sources: [TechCrunch](https://techcrunch.com/2026/12/02/openai-reverses-cursor-cutoff-after-new-deal-with-spacex/), [OpenAI (August decision post)](https://openai.com/index/our-decision-on-cursor-following-its-acquisition-by-spacex/)
- Published: 2026-12-02 6:10 PM PST
- Importance: 3
- Note: The Dec 2 OpenAI announcement itself was not located on openai.com/news (not in the Dec 1–3 list); TechCrunch's link went to X. $60B acquisition price is "reportedly". No SpaceX statement.

## 7. GitHub Actions starts blocking `pull_request_target` by default in affected public repos
- What: From Dec 2, `pull_request_target` workflows in affected public repositories (Free, Team, Enterprise Cloud) run only if an Actions event policy explicitly allows them; private and internal repos are not affected. GitHub cites the risk of running untrusted fork code with access to secrets.
- Why it matters: A long-abused CI attack path gets closed by default; maintainers may see workflows silently blocked.
- Category: software
- Sources: [GitHub Changelog](https://blog.github.com/changelog/2026-12-02-github-actions-will-block-pull-request-target-by-default-in-affected-public-repo/)
- Published: 2026-12-02 (announced 2026-11-02)
- Importance: 3

## 8. Mastodon 5.0 renames lists to "custom feeds" and ships a default robots.txt blocking AI crawlers
- What: Mastodon 5.0 (Dec 2, the project's 10th anniversary) redesigns the web interface — custom feeds in the sidebar, a new composer, five theme colours, Inter typeface — and renames features (Bookmarks → Saved Posts, Favourites → Likes). Server-side it adds a health page, opt-in relays, signed account fetches, and a default robots.txt that blocks major AI crawlers.
- Why it matters: The largest fediverse software release in years; the AI-crawler default is a notable policy choice.
- Category: open-source
- Sources: [Mastodon blog](https://blog.joinmastodon.org/2026/12/mastodon-5.0/), [TechCrunch](https://techcrunch.com/2026/12/02/mastodon-redesigns-its-app-putting-custom-feeds-in-the-spotlight/)
- Published: 2026-12-02 (TechCrunch 11:10 AM PST)
- Importance: 3

## 9. Bernie Sanders calls AI a "national emergency", seeks a pause on advanced AI
- What: On the Senate floor (Dec 2), Sanders declared AI a national emergency and said he will work on legislation to pause advanced AI and ban superintelligence. No bill text or number is reported.
- Why it matters: Adds a Senate voice to this week's slow-down calls from AI labs themselves.
- Category: business
- Sources: [TechCrunch](https://techcrunch.com/2026/12/02/bernie-sanders-declares-ai-a-national-emergency-and-calls-upon-congress-to-prevent-a-catastrophe-for-humanity/)
- Published: 2026-12-02 12:46 PM PST
- Importance: 3
- Note: Primary would be sanders.senate.gov or Congressional Record (not opened); TechCrunch links an X post (x.com unreadable). Related to Dec 1 published items on Anthropic/OpenAI slowing the frontier — frame as follow-up.

## 10. OpenAI: business users' frontier-model requests up 3.5x in seven months
- What: An OpenAI Economic Research post (Dec 2) says weekly frontier (large reasoning) model requests per active ChatGPT Business/Enterprise user rose 3.5x from April 20 to Nov 22, versus 1.4x for all requests, with engineering and IT leading.
- Why it matters: First-party data on how fast heavy reasoning models are moving into everyday work.
- Category: ai
- Sources: [OpenAI](https://openai.com/index/the-demand-for-frontier-intelligence/)
- Published: 2026-12-02
- Importance: 2
- Note: The subtitle says "three times", the body says 3.5x — use the body figure with its dates. Company data, not independent.

## 11. OpenAI and Salesforce expand partnership; Salesforce rolls out ChatGPT Enterprise and Codex internally
- What: A beta Salesforce plugin in ChatGPT adds Marketing and Revenue Cloud workflows and can hand work to "dots" agents; a Tableau plugin is available now; Salesforce will give ChatGPT Enterprise and Codex to all its developers and knowledge workers, and joins OpenAI's Daybreak security program.
- Why it matters: Another big enterprise-distribution deal for OpenAI a day after the AWS one.
- Category: business
- Sources: [OpenAI](https://openai.com/index/expanding-our-salesforce-partnership/)
- Published: 2026-12-02
- Importance: 2
- Note: No numbers or pricing. Avoid stacking with item 10 (same publisher, max 2/day).

## 12. Instagram limits reach of undisclosed realistic AI content
- What: Instagram now requires an AI disclosure on content that could be mistaken for a real photo; unlabeled realistic AI posts lose eligibility for recommendations, and repeat offenders' profiles too. Facebook replaces its "AI creator" label with "AI-generated Page".
- Why it matters: A distribution penalty, not just a label, is a sharper tool against synthetic imagery.
- Category: ai
- Sources: [TechCrunch](https://techcrunch.com/2026/12/02/instagram-cracks-down-on-undisclosed-realistic-ai-generated-content/)
- Published: 2026-12-02 8:00 AM PST
- Importance: 3
- Note: No Meta/Instagram primary link in the article; about.instagram.com or Meta newsroom would need to be found. The article also says labels "don't affect distribution", which seems to conflict with the reach limit — verify wording.

## 13. Therapy platform LifeStance confirms breach via marketing vendor after hackers email patients
- What: A group calling itself Redwire claims a breach affecting 2.1 million people and emailed patients from hacked accounts. LifeStance confirmed unauthorized access to some data via a third-party marketing vendor's site and says there is "no indication" electronic health records were accessed. TechCrunch verified part of a data sample.
- Why it matters: Mental-health data and extortion via direct patient emails is a harsh escalation.
- Category: security
- Sources: [TechCrunch](https://techcrunch.com/2026/12/02/hacking-group-claims-data-breach-at-therapy-platform-lifestance-by-mass-emailing-patients/)
- Published: 2026-12-02 11:08 AM PST (updated)
- Importance: 3
- Note: 2.1M is the hackers' claim, not confirmed. Primary would be a LifeStance statement (not opened). Keep personal-data details out.

## 14. Waymo opens teen accounts in six more cities
- What: Teens 13–17 with a parent-linked account can now ride Waymo in Dallas, Houston, Miami, Orlando, San Antonio and Tampa, bringing teen access to eight cities. Waymo did not say how ages are verified.
- Why it matters: Robotaxis moving into family transport raises fresh safety and verification questions.
- Category: business
- Sources: [TechCrunch](https://techcrunch.com/2026/12/02/waymo-is-opening-its-robotaxi-services-to-teens-in-six-more-cities/)
- Published: 2026-12-02 1:41 PM PST
- Importance: 2
- Note: No Waymo primary link in the article (waymo.com blog not opened).

## 15. TerraWave raises $22M for laser-assisted geothermal drilling
- What: TerraWave Energy says its fiber-delivered lasers vaporize rock ahead of the drill bit and could cut drilling cost about 95%; a lab demo drilled 1 m of hard rock at 47.5 m/hr. It raised $22M led by Square One Labs, with field trials planned for 2027.
- Why it matters: Drilling cost is the main barrier to superhot geothermal power.
- Category: science
- Sources: [TechCrunch](https://techcrunch.com/2026/12/03/this-geothermal-startup-is-betting-lasers-can-slash-drilling-costs-95/)
- Published: 2026-12-03 3:00 AM PST
- Importance: 2
- Note: All performance figures are company claims from a short lab test; TechCrunch exclusive, no primary announcement found.

---
### Doğrulayıcı için notlar
- Madde 1: nsa.gov 403 verdi; NSA tavsiyesinin teknik içeriği yalnızca words.filippo.io'dan (ikincil). Birincil kanıt CISA ortak bildirisi + OpenAI/Anthropic ortak bildirisi. "256-bit eğriler kırıldı" ifadesi Valsorda'nın çıkarımı, resmî değil.
- Madde 6: OpenAI'ın 2 Aralık duyurusu openai.com/news listesinde görünmüyor; birincil kaynağı ara.
- TechCrunch'a dayanan madde sayısı yüksek (4, 9, 12, 13, 14, 15); brief için "yayıncı başına günde 2" kuralına dikkat.
- Madde 4'te birincil: foreignaffairs.house.gov basın açıklaması.

Ders: nsa.gov 403 veriyor; NSA/ONCD açıklamalarının birincil kopyası için cisa.gov/news-events/news daha verimli, HN ön sayfası günün büyük güvenlik konusunu tek sayfada yakalatıyor.
