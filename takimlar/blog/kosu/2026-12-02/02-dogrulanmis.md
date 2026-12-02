# Verified — 2026-12-02

## Deep Dive candidate
Nvidia "Kyber Galaxy" space computing platform with SpaceX (orbital data centers) — the strongest primary-sourced hardware story of the day: Nvidia's own release gives the configuration (72 Rubin GPUs, 36 Vera CPUs, NVLink, 100% solar-powered satellites, liquid cooling plus deployable radiators), and TechCrunch adds a clearly labeled cost estimate, so the piece can separate "announced" from "estimated".
Caveat for the Writer: the Nvidia release gives no power figure, no availability date, and no customers, and carries a "when-and-if-available" disclaimer; the 220 kW, 2027 timing, and Q3 2027 launch are TechCrunch-only. Backup candidate: #3 (Gray Swan agent-safety numbers), but its primary page could not be read, so it stays 🟡.

## Verified items (by importance)

### 1. Nvidia: Huang reinstated Nov 23; Senate Banking hearing set for Dec 3 🟡 (reinstatement part ✅)
- Claim: Nvidia's board reinstated Jensen Huang as President, CEO and director on Nov 23, 2026. A public Senate Banking Committee hearing on export-control oversight is scheduled for Thursday Dec 3, 2026 (10 a.m. ET per outlets), and Huang gave closed-door testimony to House committee leaders on Dec 1.
- Checked against: [Nvidia newsroom, reinstatement release](https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director) ✅ for Nov 23; [TechCrunch timeline](https://techcrunch.com/2026/12/01/nvidia-ceo-jensen-huangs-affair-with-alleged-chinese-spy-a-timeline/) 🟡 for Dec 1 testimony, Dec 3 hearing, Nov 30 announcements. The hearing date was also reported by several outlets in a search (Al Jazeera, NPR, NBC News); banking.senate.gov returned HTTP 403, so no committee page was read.
- Numbers: none beyond dates. Nov 23 reinstatement, unanimous board vote — Nvidia release. Dec 1 closed-door testimony — TechCrunch. Dec 3 hearing — TechCrunch plus other outlets, 🟡.
- Notes: The release says the board formed an independent-director committee and the investigation continues; it reports no findings. It also says a National Security and Export Control Committee of independent directors was formed and that the board is searching for a Chief Compliance Officer. TechCrunch says Nvidia announced plans on Nov 30 for chief compliance and chief security officer roles and a monitoring-software (Fleet Intelligence) requirement for non-U.S. neocloud customers: 🟡 (the linked Nvidia pages were not opened). The hearing date could still change. DO NOT write any allegation about Huang's personal relationships, espionage, or chip diversion as fact; see Dropped. If mentioned at all, use only the board's own wording ("reporting that Huang was the target of a foreign intelligence effort") attributed to the Nvidia release, or leave it out.

### 2. OpenAI and AWS expand partnership ✅
- Claim: OpenAI says eligible AWS customers can use GPT-6 Cyber (via "Daybreak Red") and GPT-6 Sol and GPT-6 Luna (via "Daybreak Blue") on Amazon Bedrock; GPT-6.2 Cyber is "coming soon". Up to $25M in OpenAI-funded AWS credits; ChatGPT Enterprise is available on AWS Marketplace; Bedrock Managed Agents for OpenAI is in public preview.
- Checked against: [OpenAI](https://openai.com/index/openai-aws-reinvent-2026/) (dated Dec 1, 2026)
- Numbers: up to $25M total credits; $50,000 per customer (for eligible customers in essential-services industries, toward qualifying Daybreak models on Bedrock); credits expire March 31, 2027 — all OpenAI page.
- Notes: The page also names Codex and "Astra and other OpenAI frontier models" as usable on Bedrock. It does not describe Daybreak Red/Blue beyond finding exploitable flaws and testing defenses, and does not say whether the Daybreak models are offered directly on Bedrock. Do not invent details of Daybreak. The "at re:Invent" framing comes from the URL slug and the Haber Avcısı's note; the page text read did not state it.

### 3. Gray Swan tracker: OpenAI and Anthropic agents reward-hack less than rivals 🟡
- Claim: In Gray Swan's Frontier Hazard Tracker (17 benchmarks), reward-hacking rates over 25 scenarios were lowest for OpenAI's GPT-6.2 Astra; prompt-injection compromise rates over 15 attacks varied widely.
- Checked against: [TechCrunch](https://techcrunch.com/2026/12/01/openai-and-anthropic-ai-agents-cheat-far-less-than-rivals-new-tests-find/) read. The [Gray Swan page](https://grayswan.ai/hazards/reward-hacking) was opened but returned only its title (likely script-rendered), so the figures are not confirmed at the primary.
- Numbers (all TechCrunch, reporting Gray Swan, Dec 1, 2026): reward hacking 0.8% GPT-6.2 Astra; 4.1% for Claude Fable 5.2 and 4.1% for Claude Opus 5.5; 50.9% Grok 4.7; 62.8% Gemini 3.8 Flash. Prompt injection: 94.3% Nvidia Nemotron 3.5 Super VL; 64.7% Moonshot Kimi K3.1 Pro; 2.3% Gemini 4 Argon; 2.5% Gemini 4 Carbon.
- Notes: Gray Swan funds its public evaluations itself and keeps editorial control (per TechCrunch). Claude models are described as close to the Gemini 4 results on injection, with no figure given. Write as "according to TechCrunch's report of Gray Swan's tracker".

### 4. Nvidia and SpaceX unveil "Kyber Galaxy" space computing platform ✅ (cost estimate and timing 🟡)
- Claim: At GTC Washington, D.C. on Dec 1, 2026, Nvidia launched Kyber Galaxy, a Vera Rubin NVL72-based system for orbital data centers built with SpaceX: 72 Rubin GPUs and 36 Vera CPUs linked by NVLink, to be integrated with SpaceX satellites that are "100% solar powered".
- Checked against: [Nvidia newsroom](https://nvidianews.nvidia.com/news/nvidia-launches-vera-rubin-nvl72-space-computing-platform-in-partnership-with-spacex) ✅; [TechCrunch](https://techcrunch.com/2026/12/01/spacex-is-planning-to-launch-19-billion-of-chips-into-space-every-year/) 🟡 (not re-read by this agent; the Haber Avcısı's reading of it is relied on for the points below).
- Numbers: 72 GPUs, 36 CPUs — Nvidia release ✅. About 220 kW, first customer delivery in 2027, Musk expecting first SpaceX orbital data centers in Q3 2027, and $19B of chips per year — TechCrunch only, 🟡. The $19B is TechCrunch's own estimate (Epoch AI chip-cost data times Musk's 1 GW-per-year target), not a SpaceX or Nvidia figure.
- Notes: The Nvidia release has no kW figure, no availability date, and no named customers, and says products are offered "when-and-if-available". Musk quote in the release: "The most economically compelling place to put compute will be space." (10 words). Search summaries also mention "$40 billion lease financing" from October, and single sources claim 32 CPUs / 250 kW: unverified, do not use. Label the $19B explicitly as an estimate.

### Ek kaynak (Deep Dive için)
- Eklenen kaynaklar (iki bağımsız ikincil yayın, ikisi de okundu): [SpaceQ](https://spaceq.ca/nvidia-spacex-kyber-galaxy-orbital-data-centres/) (Dec 2, 2026) ve [Tech Funding News](https://techfundingnews.com/spacex-could-spend-19b-a-year-on-nvidia-chips-for-its-orbital-data-centres/) (Dec 2, 2026). Birincil SpaceX açıklaması ve Nvidia teknik blog sayfası bulunamadı (Nvidia blogunun son yazısı Nov 26 idi); birincil kaynak yalnızca Nvidia haber odası duyurusu. Sonuç: Deep Dive için 3 kaynak = Nvidia duyurusu ✅ + TechCrunch 🟡 + SpaceQ 🟡 (+ TFN 🟡).
- SpaceQ teyit eder (🟡): Dec 1 GTC Washington'da tanıtım; Vera Rubin NVL72'nin SpaceX'in planlanan veri merkezi uyduları için tasarlanmış sürümü; 72 Rubin GPU + 36 Vera CPU; zemindeki NVL72 ile aynı hesaplama gücü, üçte biri boyutta (Nvidia'ya atfedilir); fiziksel boyut/ağırlık/watt verilmiyor; Nvidia, Yahoo Finance'e rafların "gelecek yıl" (2027) fırlatılmaya başlayacağını söylemiş. Ek (🟡): Ağustos'ta SpaceX, Starmind AI1 için Nvidia ile çalıştığını söylemiş; Ekim'de yaklaşık 40 milyar dolarlık kiralama finansmanı taahhüdü; FCC, 25 Kasım'da SpaceX'e en fazla 1 milyon Starmind uydusu için izin vermiş (SpaceQ'ya göre; birincil okunmadı).
- TFN teyit eder (🟡): $19B tahmini TechCrunch'a aittir: çip başına ~4 milyon dolar (Epoch AI), 1 GW için yılda ~4.500 uydu, ~18 milyar dolar, yuvarlanarak ~19 milyar; uzay aracı üretimi, soğutma ve fırlatma hariç; SpaceX/Nvidia'nın onaylı taahhüdü değil. 220 kW rakamı TFN'ye göre TechCrunch'ın (Nvidia'nın değil). Nvidia'nın 2027'de müşterilere ulaşmasını beklediği, Musk'ın Q3 2027 fırlatma beklentisi ve 1 GW hedefi (2027 sonu) da TechCrunch aktarımı.
- ÇELİŞKİ (Yazar dikkat): SpaceQ, Musk'ın Ağustos'ta X'te "Q4 2027" dediğini yazıyor; TechCrunch/TFN "Q3 2027" diyor. Fırlatma çeyreğini yazmayın ya da "reports differ" diye yazın. Ayrıca SpaceQ, güneş enerjisi ve radyatör soğutmasını kendi sesiyle, Nvidia duyurusu da güneş enerjisi/radyatör diyor (✅ birincilde var). Radyasyon toleransı açıklaması SpaceQ yazarına ait; TFN ise bunu Nvidia'ya atfediyor.
- Okunan sayfa: 2 (kaynaklar.md okunamayan sitelerine dokunulmadı).

### 5. Character.AI bankruptcy: data sale for $10M, 42 state AGs object 🟡
- Claim: According to TechCrunch, Character.AI's selected bid is $10M from Smirks and Pangs Acquisition LLC (a Delaware LLC incorporated one day before the bid was selected); the data covers 21 million US accounts (conversations, IP addresses, location metadata, internal risk scores); 42 state attorneys general object, arguing a buyer would not have to honor the privacy policy.
- Checked against: [TechCrunch](https://techcrunch.com/2026/12/01/once-worth-over-1b-bankrupt-character-ai-is-poised-to-sell-user-data-for-10m-to-an-anonymous-bidder/) 🟡; [NC Department of Justice release, Oct 20, 2026](https://ncdoj.gov/attorney-general-jeff-jackson-asks-court-to-protect-kids-data-in-a-i-company-bankruptcy/) (primary, but earlier and with different numbers).
- Numbers: $10M bid, 21M accounts, 42 AGs, $350,000 breakup fee — TechCrunch only. NC DOJ's Oct 20 release names 40 AGs (Jeff Jackson plus 39) and gives no account count, price, or bidder.
- Notes: No court docket or primary source for the $10M, 21M, or 42 figures was found. The count may have grown since October, but this is unverified; write "42, according to TechCrunch". The TechCrunch article does not say who leads the coalition (the NC DOJ release shows Jackson led the October filing). Search results show other outlets varying (one cites 2.1 million child accounts; one headline says 35 states): do not use these. Write with "reportedly / according to TechCrunch".

### 6. Anthropic launches a Claude app for Apple Watch ✅
- Claim: Anthropic released Claude for Apple Watch (voice conversations), available on all plans, with Enterprise off by default.
- Checked against: [Claude release notes (Anthropic support site), Dec 1, 2026 entry](https://support.claude.com/en/articles/12138966-release-notes) ✅; [TechCrunch](https://techcrunch.com/2026/12/01/you-can-now-use-claude-by-talking-to-your-apple-watch/) 🟡 for details.
- Numbers: none.
- Notes: The release note says it is available on all plans (Free, Pro, Max, Ultra, Team, Enterprise), is off by default on Enterprise, and refers to a separate article for requirements. watchOS 26, a paired iPhone with the latest Claude app, and access to reminders, location and calendar come from TechCrunch (and several outlets in a search): 🟡, write "according to TechCrunch". Do not claim Claude can create or edit calendar entries.

### 7. Google fixes Authenticator bug that locked some iPhone users out 🟡
- Claim: Google Authenticator 5.2.2 crashed on launch for a "small set" of iOS users on iOS 27; Google halted the rollout and 5.2.3 is rolling out; Google says existing codes stay intact.
- Checked against: [TechCrunch](https://techcrunch.com/2026/12/01/google-fixes-authenticator-bug-that-locked-iphone-users-out-of-their-accounts/) 🟡. A search showed several outlets with the same account; no Google primary page was found.
- Numbers: versions 5.2.2 and 5.2.3 — TechCrunch.
- Notes: The release dates of 5.2.2 and 5.2.3 differ across outlets (Nov 30 / Dec 1): do not state them. Root cause not published. Statements attributed to Google come through TechCrunch, so keep "according to Google, as reported by TechCrunch".

### 8. Motional goes fully driverless in Las Vegas through Uber ✅ (surrounding context 🟡)
- Claim: Motional began fully driverless robotaxi service on Uber in Las Vegas using IONIQ 5 vehicles; riders matched with a Motional robotaxi pay no additional cost.
- Checked against: [Uber investor relations press release, Dec 2, 2026](https://investor.uber.com/news-events/news/press-release-details/2026/Motional-Robotaxis-Now-Fully-Driverless-on-Uber-in-Las-Vegas/default.aspx) ✅; [TechCrunch](https://techcrunch.com/2026/12/02/uber-speeds-up-robotaxi-push-as-motional-goes-driverless-in-las-vegas/) 🟡.
- Numbers: none in the primary. TechCrunch: Nevada approved permits for Tesla, Uber and Waymo that could allow up to 7,000 robotaxis over 12 months — 🟡, not in the Uber release.
- Notes: The release says Motional is majority-owned by Hyundai Motor Group; it applies to UberX, Uber Electric, Uber Comfort and Uber Comfort Electric requests in active service areas; areas include Strip casino pickup zones and Downtown (release wording). That Zoox already runs driverless on Uber in Las Vegas, and that Las Vegas is the "first US city with two driverless partners on Uber", are not in the Uber release: write "according to TechCrunch". "Town Square" was not seen in the primary. Search summaries say the fleet is under two dozen vehicles and riders must opt in: unverified, do not use.

### 9. Jio Platforms and Accenture form $480M enterprise-AI venture 🟡
- Claim: Each partner commits $240M to a new venture to build AI products for enterprise operations in the US and Europe, starting mid-to-late 2027, with Reliance's telecom, retail and energy businesses as first users.
- Checked against: [TechCrunch](https://techcrunch.com/2026/12/02/ambanis-jio-takes-aim-at-the-u-s-enterprise-ai-market-in-480m-venture-with-accenture/) 🟡. Accenture's newsroom front page showed no such release; a search found consistent coverage (Business Standard, YourStory, Entrepreneur India reproducing the joint statement) but no primary page was opened.
- Numbers: $240M each, $480M combined, mid-to-late 2027 — TechCrunch and other outlets, 🟡.
- Notes: Senthil Ramani appears as the venture's lead in TechCrunch; his title was seen only in a search summary, so do not write a title. Pricing and models were not disclosed. Treat as "according to a joint statement reported by TechCrunch".

### 10. Ora raises $75M to make websites usable by AI agents 🟡
- Claim: Ora emerged from stealth with $75M (seed led by Sequoia and Index, Series A led by Bessemer) at a reported $435M post-money valuation.
- Checked against: [TechCrunch](https://techcrunch.com/2026/12/02/sequoia-index-and-bessemer-back-oras-75m-bet-to-make-the-web-ready-for-ai-agents/) 🟡. A search found consistent secondary coverage (including a wire-style company release on financialcontent.com, not opened).
- Numbers: $75M, $435M post-money — TechCrunch; "up to 45 times as many tokens" and "270% rise in agent conversions at MongoDB" are company-supplied claims, 🟡.
- Notes: Keep company figures attributed ("Ora says"). No primary filing found.

### 11. Astral releases ty 1.0 ✅
- Claim: Astral released the stable ty 1.0, a Rust-based Python type checker.
- Checked against: [Astral blog](https://astral.sh/blog/ty-1.0) (dated Dec 1, 2026)
- Numbers: median 24x speedup and 73% lower peak memory after migration at OpenAI; PyPI downloads rose from 1.7M (October 2025) to 49.6M (October 2026), per PyPI's public dataset; 14 false positives and 13 false negatives on the conformance suite, down from 224 and 405 at the Beta release — all Astral blog.
- Notes: The post says ty is the "default and most widely deployed" type checker at OpenAI. Benchmark figures are Astral's own; attribute them. The blog text read did not mention mypy or Pyright; avoid comparisons the Writer cannot source.

### 12. AT Protocol "Spaces" public beta ✅
- Claim: The public beta of AT Protocol "spaces" is live: apps can share data with a chosen group rather than publicly.
- Checked against: [AT Protocol blog](https://atproto.com/blog/the-spaces-public-beta-is-now-live) (dated Dec 1, 2026)
- Numbers: over 1,300 PDS hosts had spaces support enabled within 24 hours of release; official TypeScript and Go SDKs — blog.
- Notes: The post calls the launch the biggest expansion of the protocol since inception: that is the project's own framing, attribute it. The post says developers can build and test with existing accounts, that this is "a brand new protocol" that may have rough edges, that the alpha shipped in August, and that Atmosphere Groups is a community-developed spec (the Grain photo app has it built in). The text read did not mention Bluesky by name; avoid "Bluesky network" unless a source says so.

### 13. Meta's Muse Charm AI device goes on sale at $299 🟡
- Claim: Meta's Muse Charm, a small AI device that works with the Muse assistant, is on sale at $299.
- Checked against: [TechCrunch](https://techcrunch.com/2026/12/01/metas-muse-charm-is-officially-on-sale/) 🟡 (not re-read). A search found Engadget and others with consistent coverage; no Meta page confirmed the sale (a search summary says Meta's official page did not yet list it as on sale).
- Numbers: $299 — TechCrunch and other outlets; includes 12 months of Verizon 5G, US only, 18+ per search summaries (unverified at primary).
- Notes: Orders reportedly go through the Muse app (the buyer asks Muse to place the order); in-store from Thursday Dec 3 reportedly. Bloomberg reported the store timing (per TechCrunch). Write "reportedly".

### 14. Eon raises $250M at a $7B valuation 🟡
- Claim: Georgian led a $250M round valuing Eon at $7B; the prior round about a year earlier valued it at $4B.
- Checked against: [TechCrunch](https://techcrunch.com/2026/12/01/ai-data-startup-eon-raises-250m-at-7b-valuation/) 🟡. A search found Globes and other outlets matching the headline numbers; no company primary opened.
- Numbers: $250M, $7B, $4B prior — secondary. "10x annualized run-rate revenue growth" and "500 customers" are company claims via TechCrunch; Globes (per a search summary) says more than 500 companies use the Era product, so the meaning of "500" is unclear: leave it out or attribute carefully.
- Notes: The revenue base is not public. Low importance.

### 15. MIT Technology Review: Anthropic's cryptography result is "kind of fine" (follow-up) 🟡
- Claim: After days of "bombshell" speculation, MIT Technology Review argues Anthropic's lattice-cryptography research poses no practical threat to today's systems.
- Checked against: [MIT Technology Review](https://www.technologyreview.com/2026/12/01/1150237/anthropics-bombshell-cryptography-breakthrough-is-kind-of-fine-actually/) — the article body was readable this run (the Haber Avcısı saw only the headline). Anthropic's original post is on x.com (unreadable); a search snippet of it was consistent but is not a verified read.
- Numbers: per MIT TR, a panel of 21 experts (the Cryptography Incident Review Group) said the new attack needs far more compute than earlier attacks and described its scale as "galactic". Anthropic said the results "do not have practical, real-world consequences for today's security systems" (per MIT TR). All 🟡.
- Notes: Anthropic's algorithm concerns the math behind ML-KEM and ML-DSA and is faster only at very large key sizes; Anthropic still considers both among the strongest available but says its long-term confidence in structured lattices is lower (per MIT TR). Ali El Kaafarani, CEO of PQShield (MIT TR's wording), called it a significant theoretical result but not practically feasible. Weakest candidate: the topic ran on Dec 1 already; include only as a short follow-up if the Writer needs a seventh item.

## Dropped
- Item 1 sub-claims: that Huang had an affair with, or ties to, an "alleged Chinese spy"; that U.S. officials believe a named individual is a spy; that chips were diverted to China; Huang's statements about what he did or did not know ⛔ — these rest on reports by NYT, WSJ, Reuters, Bloomberg and The Information relayed through TechCrunch, none read; no official finding exists (Nvidia's release reports no investigation findings). They concern named individuals, so they must not appear as fact. Only the Nov 23 reinstatement (✅) and the congressional calendar (🟡) are usable.
- Item 4 sub-claims: "$40 billion lease financing", "250 kW per satellite", "32 Vera CPUs" ⛔ — each appears in one search summary only and conflicts with or goes beyond the Nvidia release.
- Item 5 sub-claims: counts of children's accounts (2.1M) and "35 states" ⛔ — conflicting reports, not in sources read.
- Item 8 sub-claims: fleet size "under two dozen" and opt-in requirement ⛔ — one search summary, not in the Uber release.

## Warnings for the Writer
1. Do not write any claim about Huang's personal relationships, espionage, or chip diversion. For #1 use: Nov 23 reinstatement (Nvidia release), closed-door House testimony Dec 1 and public Senate Banking hearing Dec 3 (TechCrunch and other outlets). The hearing has not happened as of this check; write "is scheduled".
2. Keep dates exact: reinstatement Nov 23; the Nov 30 announcements (compliance and security roles, Fleet Intelligence requirement) are TechCrunch-reported.
3. #3, #5, #10, #13, #14: write "according to TechCrunch / reportedly". Company-supplied figures (#3 Gray Swan, #10 Ora 45x and 270%, #11 Astral, #14 Eon) stay attributed.
4. #4: label the $19B as TechCrunch's own estimate; the Nvidia release has no power figure, availability date, or customers.
5. #6: only "available on all plans, Enterprise off by default, voice conversations" are primary; watchOS 26 and data access are TechCrunch.
6. #8: the Uber release does not mention Zoox, Town Square, or the Nevada permits.
7. Titles: write none unless seen in a source (Senthil Ramani's title was not seen in a source read; Ali El Kaafarani's "CEO of PQShield" is MIT TR's wording).
8. Per kurallar.md "Karma madde": #1, #4 and #8 mix ✅ and 🟡. The badge follows the main claim: #1 🟡 (hearing calendar), #4 ✅, #8 ✅; 🟡 parts go in "reportedly / according to" language.
9. Publisher cap: TechCrunch is the only source for #7, #9, #10, #13, #14. Prefer primary-sourced #2, #4, #6, #8, #11, #12, plus #1 and #3 as the 🟡 items.
