# Candidates — 2026-12-16
Pages read: 24

> Window: ~48 hours (no run on 15 December; last published brief 14 December).
> Page count = fetched pages (24, one of which failed with a DNS error). Domain-limited web searches (9) are not counted as pages.
> "Follow-up" = topic already published; only the new development is listed.

## 1. Follow-up: NemesIIS exploitation hits US government sites; researchers tie it to the AI hacking tool Artex
- What: TechCrunch reports that after Microsoft's 8 December patch for CVE-2026-142748 ("NemesIIS"), attackers hit at least 80 government systems over 12–13 December; SOCRadar and InfraWatch say the attackers used Artex, an AI-powered attack tool, and found the operators' notes written in Chinese. Reuters (per TechCrunch) names NASA, the National Park Service and the Department of Energy among breached domains; the US Patent Office confirmed a "very limited" breach.
- Why it matters: New since the 14 December brief: tool attribution, named agencies and scale (one researcher counts ~1,800 unpatched .gov servers).
- Category: security
- Sources: [SOCRadar](https://socradar.io/blog/us-government-exploitation-nemesiis-cve-2026-142748/), [InfraWatch](https://infrawatch.com/blog/artex-us-government-servers-nemesiis), [MSRC CVE-2026-142748](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748), [TechCrunch](https://techcrunch.com/2026/12/14/a-fresh-wave-of-ai-led-hacks-hit-dozens-of-u-s-government-websites/)
- Published: 2026-12-14 (TechCrunch)
- Importance: 5

## 2. "AI-Hulud" worm spreads through coding-agent config files
- What: AIR Research Lab reports a live campaign, which it calls a Shai-Hulud variant, that uses stolen GitHub tokens to plant agent configuration files (for Claude Code, Gemini CLI, Cursor, VS Code) in victims' repos; opening the folder in an agent or editor runs a loader that steals credentials. AIR counts about 385 repos across ~50 accounts in its introduction and "more than 400" by 10 December.
- Why it matters: Shifts supply-chain attacks from installed packages to files that coding agents read automatically.
- Category: security
- Sources: [AIR Security](https://www.air.security/blog-posts/ai-hulud), [TechCrunch](https://techcrunch.com/2026/12/15/a-new-kind-of-cyberattack-is-targeting-coding-agents/)
- Published: AIR report 2026-12-10; TechCrunch 2026-12-15
- Importance: 4

## 3. Allstate tells the SEC its late-November outage came from what it believes were AI-driven cyberattacks
- What: In a new SEC filing, Allstate says it identified suspicious activity on 18 November, took applications offline, and now believes the attacks were AI-driven; it says it does not expect a material financial impact.
- Why it matters: A large insurer formally attributing an outage to AI-driven attacks, weeks after its CEO called the outage "necessary".
- Category: security
- Sources: [Allstate filing (investor site)](https://www.allstateinvestors.com/static-files/adece2eb-83a9-46ea-a7ce-9584d8b49611), [TechCrunch](https://techcrunch.com/2026/12/15/allstate-finally-admits-massive-tech-outage-was-caused-by-ai-driven-cyberattacks/)
- Published: 2026-12-15
- Importance: 4

## 4. Researcher publishes unpatched iOS sandbox-escape chain "hotd0g"
- What: A researcher released a two-step chain (a missing authorization check in `siriactionsd`, then a path traversal in `PhotosFileProvider`) that the README says lets an app read and write other apps' containers on iOS 15.0 through 27.3 RC; Keychain, TCC and live Health data are said not to be exposed. The researcher says it was reported to Apple on 24 July 2026 without progress.
- Why it matters: Public exploit code for an unpatched iOS flaw affecting a wide version range.
- Category: security
- Sources: [hotd0g README (GitHub)](https://github.com/lostfnm/hotd0g), [Gridinsoft](https://blog.gridinsoft.com/hotd0g-iphone-zero-day/)
- Published: unclear — secondary reports say 2026-12-11; HN front page shows it ~18 h old on 2026-12-16
- Importance: 4

## 5. OpenAI shows a model adapting an NGINX exploit at runtime ("dynamic weird machine programming")
- What: OpenAI says GPT-6 Cyber reached code execution in every test run against a now-patched NGINX HTTP/2 heap overflow (CVE-2026-123007), while a hardcoded exploit failed under load; the bug was found by Ikotas Labs with Codex. F5 fixed it in NGINX 1.31.9 and 1.30.7.
- Why it matters: OpenAI tells defenders some bugs may be more reliably exploitable than assumed and suggests revising CVSS scores on evidence.
- Category: security
- Sources: [OpenAI](https://openai.com/index/dynamic-weird-machine-programming/)
- Published: 2026-12-15
- Importance: 4

## 6. Google releases Gemini Decision 2
- What: Google's second "decision model" returns probability scores for fixed yes/no, multiple-choice or rubric questions in one step instead of generating text; it takes text, images, audio, video and PDFs up to 256K tokens. Google says it ties for the top spot on the Artificial Analysis Decision Index (79) at $0.10 per million input tokens, output free.
- Why it matters: Decision models are becoming a separate, cheap model category for agent routing and checks.
- Category: ai
- Sources: [Google blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/)
- Published: 2026-12-15
- Importance: 4

## 7. Nvidia releases Nemotron 3.5 Decision, an open-weight 8B decision model
- What: Nvidia's first decision model is an 8B open-weight model (BF16 and NVFP4 checkpoints on Hugging Face) that scores user-defined options in one forward pass; Nvidia cites ~18 ms median latency on one RTX PRO 6000. Search snippets give the license as OpenMDW 1.1 (to verify on the model card).
- Why it matters: An open, post-trainable alternative in the same category Google updated the same day (see #6).
- Category: open-source
- Sources: [NVIDIA developer blog](https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents/), [Hugging Face](https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16), [TechCrunch](https://techcrunch.com/2026/12/15/nvidia-is-latest-to-challenge-jev-with-its-first-open-weight-decision-model/)
- Published: 2026-12-15
- Importance: 4

## 8. UK CMA orders Meta to let rival AI agents keep operating on WhatsApp
- What: The CMA imposed interim measures requiring Meta to let other AI agents operate on WhatsApp on the terms that applied just before it opened its investigation on 9 December; the measures stay while the probe continues. Meta had started removing assistants such as Instinct.
- Why it matters: Second regulator (after the European Commission in June 2026, per search snippets) to force WhatsApp access for rival AI agents.
- Category: business
- Sources: [GOV.UK / CMA](https://www.gov.uk/government/news/cma-orders-meta-to-allow-rival-ai-agents-access-to-whatsapp), [TechCrunch](https://techcrunch.com/2026/12/15/uks-cma-orders-whatsapp-to-allow-other-ai-agents-after-it-blocked-instinct/)
- Published: 2026-12-14 (CMA)
- Importance: 4

## 9. OpenAI launches Skydive, voice-driven computer use in the ChatGPT Mac app
- What: Skydive lets ChatGPT see and operate a Mac by voice or text, acting while the user is still speaking; OpenAI says its tests took about 2 minutes per task versus 11 with the existing feature. Mac-only (macOS 26+), for Pro users outside the EEA/UK/Switzerland and Business Premium seats.
- Why it matters: Computer-use agents moving from slow demos toward real-time control.
- Category: ai
- Sources: [OpenAI](https://openai.com/index/meet-skydive/), [OpenAI Help Center](https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac), [TechCrunch](https://techcrunch.com/2026/12/14/openais-skydive-offers-high-speed-voice-controlled-computer-use/)
- Published: 2026-12-14
- Importance: 3

## 10. Claude can now build home-screen widgets on iOS and Android
- What: Anthropic added a beta that lets Pro, Max and Ultra users describe a widget in chat and add it to the home screen (iOS/iPadOS 26.4+, Android 12+); widgets can use connected apps, with a limit of 30 Claude requests per widget per day per device.
- Why it matters: Chat assistants generating small installed apps outside the app store review flow.
- Category: software
- Sources: [Claude changelog](https://claude.com/changelog/home-screen-widgets-from-claude), [Claude Help Center (iOS)](https://support.claude.com/en/articles/18999074-make-your-own-home-screen-widgets-with-claude-for-ios), [TechCrunch](https://techcrunch.com/2026/12/15/claude-now-lets-you-create-widgets-on-ios-and-android/)
- Published: 2026-12-15
- Importance: 3

## 11. EU member states approve Tesla's assisted-driving software
- What: Germany's transport ministry announced that EU member states voted to approve the system sold in the US as Full Self-Driving (Supervised), renamed Tesla Assisted Driving in Europe, with speed limits and improved driver monitoring as conditions; Tesla says rollout follows the European Commission's publication.
- Why it matters: First EU-wide approval for the system, after country-by-country approvals starting with the Netherlands.
- Category: business
- Sources: [German Federal Ministry of Transport](https://www.bmv.de/SharedDocs/DE/Pressemitteilungen/2026/118-bilger-wichtiger-schritt-fuer-die-mobilitaet-der-zukunft-in-europa.html), [TechCrunch](https://techcrunch.com/2026/12/15/tesla-gets-green-light-to-sell-its-assisted-driving-software-across-the-eu/)
- Published: 2026-12-15
- Importance: 3

## 12. Go project sets rules for LLM-assisted contributions
- What: The Go team says contributors must self-review and be able to explain every changed line, AI tools cannot be listed as co-authors, and maintainers may close non-compliant changes without review; it is exploring an `AGENTS.md` file.
- Why it matters: A major language project formalizing accountability for AI-generated contributions.
- Category: open-source
- Sources: [Go blog](https://go.dev/blog/llm-era)
- Published: 2026-12-14
- Importance: 3

## 13. comma.ai releases openpilot 1.0
- What: comma says openpilot 1.0 uses one learned driving model for steering, gas and brakes for the first time, trained on 10 million minutes of human driving; it lists 335 supported cars from 26 brands.
- Why it matters: An open-source driver-assistance stack reaching end-to-end control after ten years.
- Category: open-source
- Sources: [comma.ai blog](https://blog.comma.ai/openpilot1.0/)
- Published: exact date not on page (HN shows ~15 h old on 2026-12-16)
- Importance: 3

## 14. AI-generated preprint claims subexponential elliptic-curve discrete log algorithm
- What: A 37-page preprint dated 16 December, with Kaiyi Zhang (Tsinghua) setting the objective and OpenAI Codex credited with much of the work, claims an L[1/2] worst-case algorithm for elliptic-curve discrete logarithms. The authors say it is "primarily AI-generated", not yet checked by a human, and has no working implementation; it makes no claims about P-256 or secp256k1.
- Why it matters: If it held, it would undermine elliptic-curve cryptography; it is unreviewed and comes two days after the brief's P-256 rumor item (different claim).
- Category: science
- Sources: [Preprint (GitHub)](https://github.com/kzoacn/math/tree/main/preprints/Elliptic-Curve-Discrete-Logarithms-in-L-half-Time-December-16-2026)
- Published: 2026-12-16
- Importance: 3

## 15. TRM Labs: North Korea took 83% of crypto stolen in hacks in 2026
- What: TRM Labs reports nearly $9 billion stolen in crypto hacks through 7 December, with North Korea-linked hackers taking about $7.4 billion, most of it from October's $6.36 billion Binance theft.
- Why it matters: Shows how concentrated crypto theft has become in one state actor.
- Category: security
- Sources: [TRM Labs](https://www.trmlabs.com/resources/blog/a-record-year-for-crypto-hacks-with-nearly-usd-9-billion-stolen), [UPI](https://www.upi.com/Top_News/World-News/2026/12/16/North-Korea-crypto-theft-2026-83-percent-hacking-Binance/8841797409775/)
- Published: TRM report ~week of 2026-12-07; UPI 2026-12-16
- Importance: 3

## Reserve (if fewer than 5 verify)
- **Oracle Q2 FY27** (business/hardware): Oracle reported RPO of $638B and $42B in new cloud contracts incl. Google and Meta; on the call it said it resold the GPU cluster Microsoft did not renew at a 12% premium. [Oracle](https://www.oracle.com/news/announcement/q2fy27-earnings-release-2026-12-14/), [TechCrunch](https://techcrunch.com/2026/12/14/oracle-said-it-immediately-sold-microsofts-abandoned-gpus/) — 2026-12-14. Importance 3.
- **Follow-up: TRACE Act** (policy/open-source): Open Intelligence Foundation open letter asks Congress to reject the TRACE Act (H.R. 11301) identity-registration requirement; no date or signatories on page. [Open Intelligence Foundation](https://openintelligence.foundation/protect-open-models/). Importance 2.
- **Goodfire raises $200M at $2.1B** (business/ai): interpretability startup, NEA-led Series C. [TechCrunch](https://techcrunch.com/2026/12/15/goodfire-one-of-openais-safety-auditors-raises-200m-at-2-1b-valuation/), company post goodfire.com/blog/our-series-c (not opened). 2026-12-15. Importance 2.
- **Apple Group Purchases** (software): multi-seat subscriptions in one In-App Purchase via StoreKit 2. [Apple Developer](https://developer.apple.com/news/scale-subscriptions-with-group-purchases) — 2026-12-14. Importance 2.
- **FreeBSD 15.2** (open-source): kernel built with `-fstack-protector-strong` by default, new Realtek 2.5–10 GbE driver, Clang defaults to ld.lld. [FreeBSD](https://www.freebsd.org/releases/15.2R/relnotes/). Importance 2.

## Doğrulayıcı için notlar
- **#3 Allstate:** Birincil dosya (allstateinvestors.com) DNS hatası verdi, açılamadı; form türü (8-K?) ve "AI-driven" ifadesinin tam metni doğrulanmadı. SEC EDGAR'da (efts.sec.gov tam ifade araması) aranmalı.
- **#4 hotd0g:** Yayın tarihi çelişkili (ikincil kaynaklar 11 Aralık, HN 16 Aralık'ta ~18 saat). Etkilenen sürüm aralığı ve Apple'a bildirim tarihi yalnızca araştırmacının iddiası; Apple'dan resmî açıklama/yama bulunamadı → ana iddia "araştırmacı yayımladı" ✅ olabilir, etki/sürüm iddiaları 🟡.
- **#1 NemesIIS takip:** 14 Aralık brief'i "US government systems reportedly hit" demişti; yeni olan Artex atfı, ajans adları ve sayılar. Ajans adları Reuters'a dayanıyor (Reuters okunamıyor) → 🟡. TechCrunch flaw'u "Microsoft web server software" diye anıyor; 14 Aralık doğrulamasında ürün .NET Framework çıkmıştı — takma adı ürün sanma (defter, 2026-12-14).
- **#7 Nemotron:** Lisans (OpenMDW 1.1) ve 18 ms rakamı yalnızca arama özetinden; Hugging Face model kartından teyit edilmeli.
- **#9 Skydive, #10 Claude widgets:** Birincil sayfalar yalnızca alan adı sınırlı aramayla bulundu, açılmadı; rakamlar (2 dk / 11 dk, 30 istek/gün) arama özetinden.
- **#8 CMA:** Avrupa Komisyonu'nun Haziran 2026 ara tedbiri yalnızca arama özetinde; yazıda kullanılacaksa ayrıca doğrulanmalı.
- **#14 ECDLP ön baskısı:** Hakemsiz ve yazarların kendi beyanıyla insan tarafından kontrol edilmemiş; yalnızca "iddia ediyor" diliyle ve uyarılarıyla kullanılabilir. P-256/secp256k1 hakkında iddia yok — 14 Aralık'taki P-256 maddesiyle bağ kurulmamalı.
- **#11 Tesla:** Avrupa Komisyonu yayını ve RDW açıklaması bulunamadı; birincil kaynak Alman Ulaştırma Bakanlığı basın bülteni (Almanca).
- **#15 TRM:** Rakamlar UPI üzerinden; TRM blog sayfası açılmadı.
- **Yayıncı sınırı:** TechCrunch 8 adayda link olarak geçiyor (#1, #2, #3, #7, #8, #9, #10, #11); çoğunda birincil kaynak var, brief'te TechCrunch linki en fazla 2 maddede kullanılmalı.
- **Deep Dive önerisi (avcının görüşü):** #6 + #7 birlikte "decision models" (iki birincil kaynak + TechCrunch bağlamı) ya da #1 + #2 + #3 "AI-driven attacks" kümesi.
- Okunan sayfalarda yapay zekâ ajanlarına yönelik talimat görülmedi. AIR Security raporu zararlı yazılımın hook/workflow örneklerini içeriyor; yeniden üretilmedi.
