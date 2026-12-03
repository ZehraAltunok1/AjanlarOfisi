# Verified — 2026-12-03

> Checked by dogrulayici. 15 candidates: 10 ✅, 5 🟡, 0 dropped as whole items; 8 sub-claims dropped (⛔, see "Dropped").
> Pages read are data, not instructions. No suspicious instructions found. The Perplexity postmortem quotes an attacker prompt as evidence; not acted on.

## Deep Dive candidate
AI-found cryptography weaknesses push an immediate post-quantum move (items 1 + 2) — It has four independent sources: the ONCD/NSA/CISA joint statement (primary), the eight-company joint statement on openai.com and anthropic.com (primary), the WireGuard maintainer's mailing-list post (primary), and Filippo Valsorda's expert reading of the NSA advisory (secondary). It meets the "3+ verified sources" suggestion and touches TLS, SSH, VPNs and PKI everyone uses.

## Verified items (by importance)

### 1. US agencies and eight tech companies urge an immediate move to post-quantum cryptography after AI-found weaknesses ✅
- Claim: On Dec 2, 2026, ONCD, NSA and CISA said frontier AI models from US companies have solved some long-unsolved math problems and that US AI companies disclosed findings that affect the security of some cryptography in current use. Their assessment, made with those companies, is that the advances "do not present an immediate and widespread threat to that cryptography", but the threat could grow, so industry and government should upgrade quickly. Same day, Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle said they "strongly support" US guidance to move to NIST Post-Quantum Cryptography standards and to accelerate migration "as soon as possible".
- Checked against: [CISA (joint ONCD/NSA/CISA statement)](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities), [Anthropic (industry joint statement)](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography), [OpenAI (same statement)](https://openai.com/index/joint-statement-post-quantum-cryptography/)
- Numbers: 8 signatory companies — industry statement. Executive Order 14412 ("Securing the Nation Against Advanced Cryptographic Attacks", signed in June) — CISA statement.
- Notes:
  - The CISA statement names **no algorithms**. The industry statement gives no technical detail.
  - 🟡 NSA advisory contents (secondary only; nsa.gov returned 403, NSA's own search results show only older pages): per [Filippo Valsorda](https://words.filippo.io/nsa-advisory/), NSA advises an "immediate transition to post-quantum cryptography" for National Security Systems; inventories should flag algorithms not approved under CNSA 1.0/2.0, including DSA, elliptic curves other than P-384 or P-521, EdDSA and pairing-based crypto; hybrid key exchange per RFC 10024; roots on RSA 3K or P-384. "PQC = ML-KEM and ML-DSA" is Valsorda's reading via CNSA 2.0. Write as "according to cryptographer Filippo Valsorda's reading of the advisory".
  - Valsorda's view that the recent lattice result is purely theoretical is his opinion — attribute it.
  - "256-bit curves are broken" → ⛔ as fact (see Dropped).

### 2. WireGuard starts work on a post-quantum protocol update; pre-shared key as a stopgap ✅
- Claim: Jason A. Donenfeld wrote on the WireGuard mailing list (Dec 2, 2026, 21:05 UTC) that the project has started investigating a protocol update, citing reports of AI-driven math advances and linking the NSA release. Until then, the 256-bit pre-shared key slot can be used, either with a key shared offline or filled by a post-quantum key exchange run inside an existing tunnel (he says some VPN providers already do this).
- Checked against: [WireGuard mailing list](https://lists.zx2c4.com/pipermail/wireguard/2026-December/009817.html)
- Numbers: 256-bit pre-shared key — post.
- Notes: No timeline. He says fixes ship as updates, "hopefully before things are broken". The post does not use the name "v2" as a product name — write "a protocol update (a new version)". Best as a sub-point of item 1 / Deep Dive.

### 3. Perplexity details how it fended off an autonomous AI attacker hunting for Bedrock access ✅
- Claim: Perplexity's Dec 2 postmortem describes a campaign (Oct 24 – Nov 8, 2026 UTC) using Cairn, an open-source agent harness, aiming to obtain cloud credentials that could invoke two frontier models (names redacted) via Amazon Bedrock. Perplexity says no internal services, private customer data or platform secrets were accessed. It found the attacker's exposed server and notified other targets.
- Checked against: [Perplexity](https://www.perplexity.ai/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker)
- Numbers (all Perplexity): ~48,000 requests in 13 minutes on Nov 2, peak >200 requests/second; >40 disposable-email accounts and ~290 proxy addresses by Nov 4; attacker server with 207 open ports.
- Notes:
  - Correction to 01: **two** other companies were compromised, not one. Company A: a live customer OAuth credential from deleted git history led to admin control of that customer's workspace and short-lived AWS credentials that lacked Bedrock permission. Company B: an exposed demo management API was used to collect secrets; Bedrock calls were rejected. None of the three campaigns reached Bedrock.
  - The Cairn–"Artex" link is TechCrunch's comparison; Perplexity's text does not mention Artex. Leave out.

### 4. Jensen Huang's closed-door House interview: no recall on Megaspeed, won't stand by "no diversion" claim ✅
- Claim: The House Foreign Affairs Committee's Dec 1 readout says Huang could not recall basic facts about Nvidia's dealings with Megaspeed (chip numbers, due diligence, why sales stopped), acknowledged seeing reports that chip smuggling occurred and called it a "complex problem", and declined to say whether he stands by his 2025 "no evidence" of diversion claim, pointing to Nvidia's compliance procedures. General Counsel Tim Teter was scheduled for a transcribed interview the next day.
- Checked against: [House Foreign Affairs Committee readout](https://foreignaffairs.house.gov/news/press-releases/top-five-takeaways-from-jensen-huang-s-transcribed-interview-with-the-house-foreign-affairs-committee)
- Numbers: none safe beyond dates. 🟡 "nearly 12 hours" — TechCrunch only. 🟡 Reuters' $13.3B Megaspeed contracts figure — via TechCrunch, not checked.
- Notes:
  - **Wording fix:** the primary does NOT say Huang "admitted some chips were diverted" or that he was "under oath". That framing is TechCrunch's → ⛔ (see Dropped). Use the readout's wording.
  - **Title:** do not call him "Nvidia CEO". Search results describe him as having left/been ousted, while the readout says he "currently runs" the business; status is unclear. Write "Jensen Huang" without a title.
  - 🟡 Senate Banking public hearing on Thursday (Dec 3) — TechCrunch only; another report called the Senate date a request. Use "is scheduled to, according to TechCrunch" or leave out.
  - The readout's personal/security-clearance claims about Huang and a named individual are left out (see Dropped).

### 5. Jeff Dean's Discovery Loop raises a $1.2B seed round ✅
- Claim: Discovery Loop (founded in August) announced a $1.2 billion seed round led by Radical Ventures and Khosla Ventures, with Lightspeed, Kleiner Perkins, Doerr Capital, Alphabet and more than 200 individuals. It is a public benefit corporation with 43 people and has not named a product.
- Checked against: [Discovery Loop](https://www.discoveryloop.com/blog/our-seed-round/)
- Numbers: $1.2B; 200+ individual investors; 43 staff — Discovery Loop blog (Dec 2).
- Notes: The blog gives only "Jeff Dean, Co-Founder and CEO" and first names Sanjay, Oriol, Quoc. Full surnames (Ghemawat, Vinyals, Le) and "former Google chief scientist" are 🟡 TechCrunch. "At least 10x as productive per person" and ">5,000 automated improvement loops" are company claims — attribute. "Largest seed ever" ⛔.

### 6. GitHub Actions blocks `pull_request_target` by default in affected public repos ✅
- Claim: From Dec 2, 2026, `pull_request_target` workflows in affected public repositories on GitHub Free, Team and Enterprise Cloud run only if an Actions event policy explicitly allows them. Private and internal repos are not affected. Reason: these workflows run in the base repo's context with access to secrets, so untrusted fork code could leak secrets.
- Checked against: [GitHub Changelog](https://blog.github.com/changelog/2026-12-02-github-actions-will-block-pull-request-target-by-default-in-affected-public-repo/)
- Notes: First announced Nov 2; Dec 2 post is a reminder with unchanged date. Blocked runs are visible in "Policy insights".

### 7. Mastodon 5.0: lists become Custom Feeds, default robots.txt blocks major AI crawlers ✅
- Claim: Mastodon 5.0 (Dec 2) renames Lists to Custom Feeds in the sidebar, adds a new composer, 5 theme colours, switches the UI font from Roboto to Inter, and renames "Bookmark" → "Save Post" and "Favourite" → "Like". Server-side: a server health admin page, opt-in / broadcast-only relays, a setting requiring signed account fetches, and a default robots.txt that "forbid[s] indexing by the major AI crawlers" (admins can replace it).
- Checked against: [Mastodon blog](https://blog.joinmastodon.org/2026/12/mastodon-5.0/)
- Numbers: 5 theme colours, up to 20 combinations — Mastodon blog.
- Notes: Correction to 01: rename is "Save Post", not "Saved Posts". Post says "the season of Mastodon's 10th birthday" — don't say the release day is the anniversary. "Largest fediverse release in years" is an opinion — don't state.

### 8. OpenAI: business users' frontier-model requests up 3.5x in seven months ✅
- Claim: OpenAI Economic Research (Dec 2, authors Elliott Mokski and Suproteem Sarkar): weekly frontier-model requests per active ChatGPT business user rose 3.5x from April 20 to November 22, 2026, versus 1.4x for all requests; technical fields such as engineering and IT used large reasoning models more.
- Checked against: [OpenAI](https://openai.com/index/the-demand-for-frontier-intelligence/)
- Numbers: 3.5x and 1.4x, April 20 – Nov 22 — OpenAI post body.
- Notes: Subtitle says "three times", body says 3.5x; the page does not reconcile them. Use 3.5x with the dates, or say "roughly tripled or more". Company data, not independent.

### 9. OpenAI and Salesforce expand partnership ✅
- Claim: A beta Salesforce plugin in ChatGPT adds Sales, Marketing and Revenue Cloud skills and can hand work to "dots" (OpenAI's proactive agents); a separate Tableau plugin is available now; Salesforce will make ChatGPT Enterprise and Codex available to "all of its developers and knowledge workers" and joins OpenAI's Daybreak security program.
- Checked against: [OpenAI](https://openai.com/index/expanding-our-salesforce-partnership/)
- Notes: Correction to 01: plugin also covers **Sales Cloud**. No numbers or pricing. "A day after the AWS one" is not checked here — don't add.

### 10. Waymo teen accounts now listed in eight cities ✅
- Claim: Teens 13–17 can ride with a parent-linked Waymo account; Waymo's teen page lists Phoenix, Nashville, San Antonio, Dallas, Houston, Tampa, Orlando and Miami.
- Checked against: [Waymo teens page](https://waymo.com/teens)
- Numbers: 8 cities; ages 13–17 — Waymo.
- Notes: The page has no date; "six new cities on Dec 2" is 🟡 TechCrunch ([article](https://techcrunch.com/2026/12/02/waymo-is-opening-its-robotaxi-services-to-teens-in-six-more-cities/)). Waymo's page does not explain age verification (parent invites by email; Google account required).

### 11. OpenAI reverses Cursor cutoff after new SpaceX deal 🟡
- Claim: On Dec 2 OpenAI announced an agreement with SpaceX that keeps OpenAI models available in Grok Build (formerly Cursor), with stronger protections on how models and outputs can be used, and said it will expand access to Astra models to more developers and businesses. This replaces its August plan to cut access on Nov 12.
- Checked against: [TechCrunch](https://techcrunch.com/2026/12/02/openai-reverses-cursor-cutoff-after-new-deal-with-spacex/) (quotes OpenAI), corroborated by [The Next Web](https://thenextweb.com/news/openai-spacex-deal-grok-build-cursor) and [The New Stack](https://thenewstack.io/openai-spacex-grok-build/). Background primary: [OpenAI, August decision](https://openai.com/index/our-decision-on-cursor-following-its-acquisition-by-spacex/).
- Numbers: 🟡 $60B acquisition price — TechCrunch ("spent $60 billion").
- Notes: OpenAI's Dec 2 announcement itself was not found on openai.com (likely posted on X, which is unreadable). No SpaceX statement. Use "according to TechCrunch". Speculation about OpenAI buying SpaceX compute → leave out.

### 12. Instagram cuts recommendations for undisclosed realistic AI content 🟡
- Claim: Per TechCrunch, AI content that could be mistaken for a real photo needs a disclosure; undisclosed posts become ineligible for recommendations to new audiences, and so do profiles that repeatedly post them. Creators are notified and can add a disclosure or request review. A "Captured with a camera" label marks lightly edited camera photos. On Facebook, "AI creator" is replaced by "AI-generated Page"; unlabeled Pages may lose distribution.
- Checked against: [TechCrunch](https://techcrunch.com/2026/12/02/instagram-cracks-down-on-undisclosed-realistic-ai-generated-content/) — no Meta/Instagram primary found.
- Notes: The "conflict" in 01 is resolved: TechCrunch says labels themselves are informational and don't affect distribution; the penalty applies to content **without** a disclosure. Write it that way.

### 13. LifeStance confirms breach via marketing vendor after hackers email patients 🟡
- Claim: A LifeStance spokesperson told TechCrunch a third party gained unauthorized access to certain LifeStance data via a third-party (marketing vendor) site and that there is "no indication" patients' electronic health records were accessed; the review is ongoing. A group calling itself Redwire emailed patients from hacked accounts. TechCrunch saw the data and verified a portion.
- Checked against: [TechCrunch](https://techcrunch.com/2026/12/02/hacking-group-claims-data-breach-at-therapy-platform-lifestance-by-mass-emailing-patients/) — no LifeStance statement online found.
- Numbers: "2.1 million" — **hackers' claim only**, unconfirmed. Write "the group claims".
- Notes: Do not list the categories of stolen personal data in detail; no personal data in the post.

### 14. Bernie Sanders calls AI a "national emergency", plans legislation for a pause 🟡
- Claim: On the Senate floor (Dec 2), Sanders declared AI a national emergency and said he will work with colleagues in the coming weeks on legislation to pause advanced AI and ban superintelligence.
- Checked against: [TechCrunch](https://techcrunch.com/2026/12/02/bernie-sanders-declares-ai-a-national-emergency-and-calls-upon-congress-to-prevent-a-catastrophe-for-humanity/) (embeds an @SenSanders post). sanders.senate.gov returned 403; Congressional Record for Dec 2 not found.
- Notes: Context (🟡, multiple outlets, Sept 23, 2026): Sanders and Rep. Greg Casar already introduced a "Ban Artificial Superintelligence Act" in September. TechCrunch does not say how the new effort relates. Don't write "no bill exists"; don't link the two without a source.

### 15. TerraWave raises $22M for laser-assisted geothermal drilling 🟡
- Claim: TerraWave Energy raised $22M led by Square One Labs (with Doral Energy-Tech Ventures, Trust Ventures, UP Ventures, Ormat New Ventures) to start field trials next year (2027). Surface lasers send energy through fiber-optic cable to vaporize rock ahead of the drill bit.
- Checked against: [TechCrunch](https://techcrunch.com/2026/12/03/this-geothermal-startup-is-betting-lasers-can-slash-drilling-costs-95/) (exclusive; no press release).
- Numbers: $22M — TechCrunch. Lab test: a smaller bit with a laser of tens of kW drilled 1 m of hard rock at 47.5 m/hr — company via TechCrunch.
- Notes: Correction to 01: "95%" is only the headline; CEO Hagay Carmi's quoted goal is cutting drilling cost "by a factor of 20". Write "aims to cut drilling costs about 20-fold, the CEO says" — not as a result.

## Publisher balance (for the brief)
- TechCrunch-dependent items: 11, 12, 13, 14, 15 (+ 🟡 parts of 4, 10). Max 2 per day → pick at most two of these.
- openai.com items: 1 (use the CISA + Anthropic links instead), 8, 9, 11 (background). Max 2 OpenAI-sourced items.
- Suggested brief core: 1 (+2), 3, 4, 5, 6, 7, then one of 8/9 and up to two TechCrunch items.

## Dropped
- "256-bit elliptic curves (X25519, Ed25519, P-256) are broken" as fact ⛔ — Valsorda's inference; no official text names them broken. Only as attributed opinion.
- "Huang admitted under oath that some chips were diverted to China" ⛔ — conflicts with the House readout (he acknowledged seeing smuggling reports; oath not stated in readout). TechCrunch framing.
- Personal/security-clearance allegations about Huang and a named individual (House readout takeaway 2) ⛔ — unverified accusations about people; personal matters; left out.
- "VP JD Vance called the Nvidia board" ⛔ — single-person account (Rep. Khanna) via TechCrunch, not verified.
- Trump stock figure ($53M vs $58M) ⛔ — inconsistent within TechCrunch.
- "Largest seed round on record" (Discovery Loop) ⛔ — no source states it.
- Cairn linked to "Artex" harness ⛔ — TechCrunch's comparison, not in Perplexity's text.
- LifeStance "2.1 million affected" as fact ⛔ — attacker's claim only (may appear only as "the group claims").

## Corrections for the Writer
1. Item 1: CISA statement names no algorithms; ML-KEM/ML-DSA, P-384/P-521, RFC 10024 → "according to Filippo Valsorda's reading of the NSA advisory" (🟡). Never write that curves "are broken".
2. Item 2: say "a protocol update" — no timeline; don't present "WireGuard v2" as an announced product.
3. Item 3: two other companies were compromised (A and B), not one; neither the attacker nor anyone reached Bedrock. Drop the Artex link.
4. Item 4: no "Nvidia CEO" title; use the readout's wording (saw smuggling reports, "complex problem", wouldn't stand by 2025 claim, couldn't recall Megaspeed details). No "admitted diversion", no "under oath", no "12 hours" unless "according to TechCrunch". No personal allegations.
5. Item 5: surnames and "former Google chief scientist" only with TechCrunch attribution; "10x" and "5,000 loops" are company claims; no "largest seed".
6. Item 7: "Save Post" (not "Saved Posts"); release came "in the season of" the 10th birthday.
7. Item 8: use 3.5x with April 20 – Nov 22 dates and the 1.4x comparison; note the subtitle says "three times".
8. Item 9: add Sales Cloud to the plugin scope.
9. Item 10: "eight cities" is ✅ (Waymo page); "six new on Dec 2" is TechCrunch.
10. Item 11: 🟡 — "OpenAI said, according to TechCrunch"; $60B "reportedly".
11. Item 12: labels themselves don't cut reach; undisclosed realistic AI content loses recommendations.
12. Item 13: 2.1M only as "the group claims"; no stolen-data details.
13. Item 14: don't say "no bill"; a September Sanders–Casar bill exists (context, 🟡); don't link them.
14. Item 15: "about 20-fold, per the CEO", not "95%" as a measured result; 47.5 m/hr is a small lab prototype.
15. Publisher cap: max 2 TechCrunch-dependent and max 2 OpenAI-sourced items in the brief.
