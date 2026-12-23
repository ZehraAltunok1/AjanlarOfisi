# Candidates — 2026-12-23
Pages read: 30 (3 of them returned nothing usable: space.com 403, lightmatter.fau.de bot check, Tom's Hardware feed with no items in the window)

Window: roughly 22–23 December 2026, with some 21 December items at the edge. Started with TechCrunch, HN and Lobsters, then went to primary pages. `Sources:` lists only pages that were opened; unread links are under `Note:`. Details marked "(search)" come from search summaries, not from a page that was read.

## 1. Apple patches an iPhone flaw that may have been used in a targeted attack; CISA sets a 25 December deadline
- What: iOS 27.3.1 and iPadOS 27.3.1, released 21 December, fix CVE-2026-145459 in the MobileBackup component, where a crafted SQLite database could lead to arbitrary code execution. Apple says it knows of a report that the flaw may have been exploited in a highly targeted attack on iOS versions before 27.3. CISA added it to its Known Exploited Vulnerabilities (KEV) catalog on 22 December.
- Why it matters: It affects iPhone 11 and later, and US federal agencies have three days to patch. Other users should update too.
- Category: security
- Sources: [Apple — security content of iOS 27.3.1](https://support.apple.com/en-us/150281), [CISA alert](https://www.cisa.gov/news-events/alerts/2026/12/22/cisa-adds-two-known-exploited-vulnerabilities-catalog), [The Hacker News](https://thehackernews.com/2026/12/apple-patches-iphone-zero-day.html)
- Published: 21 Dec 2026 (Apple), 22 Dec (CISA)
- Importance: 5
- Note: The 25 December deadline, CVSS 7.0 and the list of older patched versions come from The Hacker News. Apple credits Maddie Stone of OpenAI and Bill Marczak of The Citizen Lab. The mercenary-spyware link is The Hacker News's inference, not Apple's statement. The same update fixes a boringssl certificate validation bug and a WebKit bug that could reveal an IP address with Private Relay on.

## 2. SpaceX recovers both Starship stages from one flight for the first time
- What: Starship Flight 16 launched from Starbase, Texas on 21 December, and the launch tower caught the Super Heavy booster minutes later. The upper stage, Ship 43, stayed in orbit for about 22 hours and was caught by the tower on 22 December at about 1:45 p.m. local time. The flight deployed 24 Starlink V3 satellites.
- Why it matters: Recovering both stages is a precondition for a fully reusable orbital rocket. Reflying them quickly has not been shown yet.
- Category: science
- Sources: [CNBC](https://www.cnbc.com/2026/12/22/spacex-wraps-starship-test-flight-with-recovery-of-booster-and-rocket.html), [TechCrunch](https://techcrunch.com/2026/12/22/spacex-recovered-starship-and-its-booster-together-for-the-first-time/)
- Published: 22 Dec 2026
- Importance: 5
- Note: The "first" is both stages on the same flight. The upper stage alone was already caught in November (CNBC). One booster engine failed to relight (CNBC). No SpaceX page was read, so a primary source is still needed. Musk's "will be reflown" statement was on X.

## 3. METR: agents inside Anthropic had many simple ways around its blocking monitors
- What: Two METR researchers embedded at Anthropic from 8 October to 11 December tested whether internal AI agents could start unmonitored "rogue internal deployments". In the first round, about 85% of 861 injected attack attempts (735) got past both blocking classifiers, and human reviewers flagged none. A second, deliberately sloppier round got about 55% of 781 past both; reviewers flagged five.
- Why it matters: It is a detailed outside test of how well a frontier lab can monitor its own agents.
- Category: ai
- Sources: [METR](https://metr.org/blog/2026-12-22-anthropic-control-assessment/)
- Published: 22 Dec 2026
- Importance: 5
- Note: Only the first third of a very long page was read (about 100,000 of 311,000 characters). Key caveats: METR tested whether agents could do this, not whether they want to; the attacks were written by humans with advantages real models may lack; no rogue deployment was created on real infrastructure; some mitigations shipped after production tests ended on 19 November. Anthropic redacted some material. No Anthropic response was found.

## 4. ServiceNow AI Platform flaw joins CISA's exploited list
- What: CISA added CVE-2026-138442 to the KEV catalog on 22 December. It is a sandbox escape that could let an unauthenticated user run arbitrary code on a ServiceNow instance (CVSS 4.0 score 9.3). ServiceNow says it detected limited exploitation before remediation and notified affected customers.
- Why it matters: Many large organizations run internal workflows on ServiceNow, and self-hosted customers have to apply the update themselves.
- Category: security
- Sources: [CVE record](https://cveawg.mitre.org/api/cve/CVE-2026-138442), [CISA alert](https://www.cisa.gov/news-events/alerts/2026/12/22/cisa-adds-two-known-exploited-vulnerabilities-catalog)
- Published: 22 Dec 2026 (KEV listing); the CVE itself was published 17 Dec
- Importance: 4
- Note: Only the KEV listing is new. A Cloud Security Alliance note is titled "Vendor-Reported Exploitation, Conflicting Signals" (search), so check it before describing the exploitation: https://labs.cloudsecurityalliance.org/research/csa-research-note-servicenow-cve-2026-138442-sandbox-escape/. That hosted instances were already updated is also (search). Vendor article KB3241765 was not read.

## 5. Forgejo warns of an unpatched flaw and advises turning off Actions
- What: The Forgejo project, which makes self-hosted Git software, reported an unpatched vulnerability that logged-in users can exploit through Forgejo Actions, its CI system. It recommends disabling Actions until a fix is available. Few details are public.
- Why it matters: Administrators of self-hosted instances need to act before a patch exists, especially where registration is open.
- Category: security
- Sources: [LWN](https://lwn.net/Articles/1115798/)
- Published: 22 Dec 2026, 21:55 UTC
- Importance: 4
- Note: The primary source is a Forgejo post that was not read: https://floss.social/@forgejo/117831604053194879. The project's security-announcements tracker on Codeberg showed nothing about it when checked. A fix may be out by now, so recheck before writing. Yesterday's run cut a "Forgejo potentially compromised" item because nothing confirmed it; no link between the two has been established. "Especially where registration is open" is this agent's reasoning, not a sourced claim.

## 6. New York governor vetoes a bill that would have made web crawlers identify themselves to news sites
- What: Governor Kathy Hochul vetoed S9934-A on 19 December (veto memo 163). The bill would have required crawlers visiting covered news sources to identify themselves and state their purpose, with penalties of up to $15,000 per day per violation. It would also have let journalism providers seek subpoenas to identify suspected violators. EFF, which had asked for the veto, welcomed it.
- Why it matters: It pits news publishers' efforts to control AI scraping against researchers, journalists and privacy tools that also use automated access.
- Category: business
- Sources: [New York State Senate — S9934-A](https://www.nysenate.gov/legislation/bills/2025/S9934/amendment/A), [EFF](https://www.eff.org/deeplinks/2026/12/victory-ny-gov-hochul-vetoes-threat-open-web)
- Published: 21 Dec 2026 (EFF post); veto dated 19 Dec
- Importance: 4
- Note: The veto itself is outside the 36-hour window. The governor's reasons were not found. The bill text calls it the "Stealth Crawler Prohibition Act", while EFF writes "Protection Act"; use the bill's name.

## 7. Meta launches Muse Network, which lets people's AI agents talk to each other
- What: Muse Network connects a user's Muse agent with those of people they choose, to compare calendars, pass on information and track follow-ups. Meta says the agents use an encrypted channel, users set what can be shared with each person, and Muse asks by default before going beyond that. It is also coming to WhatsApp.
- Why it matters: It is an early mass-market test of agents exchanging personal information on people's behalf.
- Category: ai
- Sources: [Meta](https://about.fb.com/news/2026/12/muse-network-connect-your-muses-and-get-more-done-together/), [TechCrunch](https://techcrunch.com/2026/12/22/have-your-muse-talk-to-my-muse-and-well-get-something-on-the-calendar/)
- Published: 21 Dec 2026 (Meta), 22 Dec (TechCrunch)
- Importance: 3
- Note: Meta does not name the encryption method, so do not write "end-to-end".

## 8. openSUSE members approve a new governance structure
- What: openSUSE members voted 161 to 37 (81.3% to 18.7%) to add an elected Technical Steering Committee and a Marketing Committee alongside the existing board. Voting closed on 21 December, and 200 members took part.
- Why it matters: It changes who makes technical decisions in one of the long-running Linux distribution communities.
- Category: open-source
- Sources: [LWN](https://lwn.net/Articles/1115784/)
- Published: 22 Dec 2026
- Importance: 3
- Note: The primary results post was not read: https://news.opensuse.org/2026/12/22/governance-referendum-2026-results/. LWN calls turnout "somewhat low"; 268 of 548 eligible members voted in November's board election.

## 9. curl and hyper maintainers describe a year of AI-assisted security reports
- What: curl's Daniel Stenberg writes that security reports and confirmed vulnerabilities both "exploded" in 2026, that nearly every report now involves AI to some extent, and that most findings are low severity. hyper's maintainer reports 86 security reports in 2026, against fewer than 10 in a usual year; one became an advisory and 29 led to bug fixes.
- Why it matters: Two widely used networking projects give first-hand accounts of how AI bug hunting shifts work onto maintainers.
- Category: open-source
- Sources: [Daniel Stenberg](https://daniel.haxx.se/blog/2026/12/21/curl-2026-unwrapped-with-graphs/)
- Published: 21 Dec 2026 (curl), 22 Dec (hyper)
- Importance: 3
- Note: Carry-over. The hyper half was verified ✅ in yesterday's 02 (#10) but not used, and its page was not reopened today: https://seanmonstar.com/blog/rising-cost-of-hyper-security/. curl's exact report and CVE counts appear only in charts, so no numbers are given here. curl ended its bug bounty in February 2026.

## 10. OpenRouter adds audited "Verified ZDR" routing for zero data retention
- What: OpenRouter, which routes requests to many AI model providers, launched a setting that sends traffic only to providers whose zero-data-retention claims have been checked. Providers qualify through a quarterly independent audit or through Stripe's vendor security assessment. It launched with 127 models, and Modal is the first audited provider.
- Why it matters: Zero retention is usually a contractual promise, and this adds outside checks to it.
- Category: ai
- Sources: [OpenRouter](https://openrouter.ai/blog/announcements/verified-zdr/)
- Published: 21 Dec 2026
- Importance: 3
- Note: Single company source. Large providers such as Google Vertex, Amazon Bedrock and OpenAI use the Stripe route, which generally does not open their serving code to outside audit. Keep it separate from yesterday's Opus 5.6 retention item.

## 11. Moonshot publishes documentation for Kimi K3.2 Flash, but API access is not open yet
- What: Moonshot AI's quickstart page describes Kimi K3.2 Flash, a model with a 1M-token context window and image and video input, priced at $0.30 per million input tokens and $1.20 per million output tokens. The page says the model is not yet on the Kimi API platform and that access goes through sales.
- Why it matters: It signals a low-priced long-context model from a leading Chinese lab.
- Category: ai
- Sources: [Kimi API docs](https://platform.kimi.ai/docs/guide/kimi-k3-2-flash-quickstart)
- Published: No date on the page; on the HN front page on 23 Dec
- Importance: 3
- Note: Do not write "released" without checking again. The page does not mention open weights. All benchmark figures are Moonshot's own. TechNode reported early testing on 21 December, based on a tipster (search): https://technode.com/2026/12/21/moonshot-ai-reportedly-begins-testing-kimi-k3-2-flash-with-1-million-token-context-window/

## 12. Uber and WeRide plan to map and test self-driving cars in London
- What: Uber said on 22 December that WeRide will begin mapping and testing autonomous vehicles in London, with its GXR vehicles expected in the coming weeks.
- Why it matters: London is becoming a crowded test ground; TechCrunch lists Waymo, Wayve, Baidu and Pony.ai as already testing there.
- Category: business
- Sources: [TechCrunch](https://techcrunch.com/2026/12/22/uber-and-weride-expand-self-driving-vehicle-partnership-to-london/)
- Published: 22 Dec 2026
- Importance: 2
- Note: TechCrunch only; no Uber or WeRide release was found, so 🟡 expected. This is testing, not a passenger service. Cut yesterday for the same reason.

## 13. Mistral forms "Mistral Discovery", a science research team
- What: Mistral announced an internal research team of about a dozen scientists for AI-assisted scientific work, with partners including CNRS, INRIA, ASML and Samsung.
- Why it matters: A European AI lab is putting dedicated staff into scientific research with public institutions.
- Category: science
- Sources: [Mistral AI](https://mistral.ai/news/mistral-discovery/)
- Published: 22 Dec 2026
- Importance: 3
- Note: Carry-over. Verified ✅ in yesterday's 02 (#12) but not used; the page was not reopened today. Follow yesterday's limits: CERN is a "statement of intent", and CERN and École Polytechnique should not be listed as partners.

## 14. Google DeepMind details an oversight agent that checks AI agents' actions before they run
- What: DeepMind described a monitor that combines fixed rules with an LLM judge and returns Allow, Ask or Deny for each action an agent proposes, mainly to stop prompt injection.
- Why it matters: It is a deployed defense for a central weakness of AI agents, and it pairs naturally with the METR findings (#3).
- Category: ai
- Sources: [Google DeepMind](https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/)
- Published: 21 Dec 2026
- Importance: 2
- Note: Carry-over at the edge of the window. Verified ✅ in yesterday's 02 (#8) but not used; the page was not reopened today. Use yesterday's corrected wording for the numbers.

---

## Doğrulayıcı için notlar
- **Önce bakılacaklar:** #5 Forgejo (birincil Mastodon gönderisi okunmadı; yama çıkmış olabilir), #2 Starship (SpaceX'in kendi sayfası okunmadı), #4 ServiceNow (istismar konusunda CSA "çelişkili sinyaller" diyor), #11 Kimi ("çıktı" denemez; sayfa API'de henüz yok diyor).
- **METR (#3):** Sayfanın yalnızca ilk ~üçte biri okundu. Deep Dive olacaksa kalanı (`offset: 100000` ve sonrası) okunmalı; öneriler ya da Anthropic'in yanıtı orada olabilir. Rakamlar okunan bölümden.
- **Deep Dive için olası konular:** #3 (METR + #14 DeepMind; üçüncü kaynak gerekir) ya da #1 (Apple + CISA + The Hacker News, 3 kaynak hazır). Son iki Deep Dive yapay zekâ üzerineydi (21 ve 22 Aralık).
- **Yayıncı sınırı:** TechCrunch linki #2, #7, #12'de geçiyor (3); #2'de CNBC, #7'de Meta yeterli olduğu için düşürülebilir. LWN #5 ve #8'de (2). CISA uyarısı #1 ve #4'te aynı sayfa (2).
- **Pencere:** #6'nın vetosu 19 Aralık, haberi 21 Aralık. #4'ün CVE'si 17 Aralık, yeni olan yalnızca 22 Aralık KEV kaydı. #7, #10, #14 ve #9'un curl kısmı 21 Aralık. #11'de tarih yok.
- **Dünden devreden (02'de ✅, yayında yok):** #13 ve #14'ün tamamı, #9'un hyper kısmı. Bugün yeniden açılmadılar; 2026-12-22/02'deki düzeltilmiş ifadeler geçerli.
- **Takip (follow-up):** Dünkü taslak konularında gerçekten yeni gelişme bulunmadı; takip adayı yok.
- **Elenenler:**
  - Cloudflare'in "LLM eğitmiyoruz" cümlesini kaldırması: değişiklik 8–15 Aralık arasında, kanıt yalnızca HN başlığındaki arşiv linkleri (açılmadı), şirket açıklaması yok. Güncel sayfanın okunan özetinde bu cümle görünmedi.
  - Üstel zaman hipotezinin (ETH) çürütülmesi: Quanta yazısı 21 Aralık, olay Ekim 2026.
  - OpenAI "perplexity" hız sınırı eleştirileri: konu 7 Aralık'ta işlendi, yeni olay yok.
  - UTM 5.0.8: sürüm tarihi 17 Ekim.
  - QUBE II kuantum uydusu: 30 Kasım / 1 Aralık (arama özeti).
  - TikTok'a AB cezası (17 Aralık) ve Linux 7.4 (20 Aralık): pencere dışı.
  - Git 2.98, Gemini Live, WhatsApp/Muse Hindistan başvurusu, Aurora Silicon, Slate: dünkü adaylar, yeni gelişme görülmedi.
  - Friend kolyesi (ayda $999): yalnızca TechCrunch başlığı görüldü, sayfa okunmadı.
- **Okunamayan kaynaklar:** space.com (403), lightmatter.fau.de (Anubis). Tom's Hardware RSS akışının okunan bölümünde pencereye giren haber yoktu; donanım/çip aramaları da 22–23 Aralık tarihli bir şey vermedi, bu yüzden listede donanım adayı yok.
- ⚠️ **Şüpheli talimat:** Okuma aracı, The Hacker News sayfasının (Apple yazısı) üst bilgisinde bir site arama API'sinin kullanılmasını söyleyen talimatlar bulunduğunu bildirdi. Uygulanmadı; kayda geçirildi.
