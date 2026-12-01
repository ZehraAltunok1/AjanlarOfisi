# Candidates — 2026-12-01
Pages read: 30 (incl. 3 redirect stubs; 2 web searches not counted as pages)

## 1. Anthropic delays its next frontier pretraining run and Amodei calls for laws to pace AI
- What: Dario Amodei's essay "We Must Pace the Frontier, Part 2" proposes mandatory risk assessments, government or licensed third-party testing, embedded evaluators and a 60–90 day "speed limit" on using a much stronger model to build the next one. Anthropic says it is delaying pretraining of its next frontier model by at least six weeks (November → January), moving 100+ more technical staff to safety/security work, and trying a 14-day wait before using a new frontier model for capabilities research.
- Why it matters: A leading lab is voluntarily slowing itself and asking for binding rules, which sets the terms for the regulation debate.
- Category: ai
- Sources: [Dario Amodei — We Must Pace the Frontier, Part 2](https://darioamodei.com/post/we-must-pace-the-frontier-part-2), [TechCrunch](https://techcrunch.com/2026/11/30/anthropic-delays-its-next-ai-model-as-amodei-calls-for-laws-to-slow-the-frontier/)
- Published: 2026-11-30 (TechCrunch 07:59 PST; essay page only says "November 2026")
- Importance: 5

## 2. Anthropic's math results include a quantum attack on structured lattices; crypto review group says current standards are safe
- What: Anthropic shared results describing a quasi-polynomial-time quantum algorithm against some Ring-/Module-LWE problems. The Cryptography Incident Review Group (CIRG) assessed it and concluded the attack is far from breaking NIST's ML-KEM/ML-DSA, which fix n=256, but advised continuing the PQC transition, using hybrids and higher security levels.
- Why it matters: An AI lab producing new cryptanalysis results touches the foundations of post-quantum cryptography that governments are migrating to.
- Category: security
- Sources: [CIRG statement](https://cirg.org/statements/1/), [Anthropic formal-math repo (lattices)](https://github.com/anthropics/formal-math/tree/main/lattices) (not read this run)
- Published: CIRG statement 2026-11-30; Anthropic shared results with CIRG members 2026-11-16
- Importance: 5

## 3. Follow-up: AI-assisted hacks push Canada and the UK to take public services offline
- What: Canada's Office of the CIO said attackers using AI hacking tools got into several federal departments (one breach, found 25 Nov, hit an export-permit system) and some public systems may be taken offline to patch. In the UK, the Department for Work and Pensions took public systems offline after an attack the Prime Minister told Parliament "does indicate" AI tools were used.
- Why it matters: First governments publicly attributing disruptive breaches to AI-enabled tooling. Follow-up to the 2026-11-24 brief item "Agentic attack tools are hitting old weaknesses faster".
- Category: security
- Sources: [Government of Canada — CIO statement](https://www.canada.ca/en/treasury-board-secretariat/news/2026/11/statement-from-the-office-of-the-chief-information-officer-of-the-government-of-canada-on-cyber-threat-activity.html), [Global Affairs Canada — Minister statement](https://www.canada.ca/en/global-affairs/news/2026/11/statement-by-minister-of-foreign-affairs-on-cyber-security-breach.html), [GOV.UK — DWP disruption](https://www.gov.uk/government/news/temporary-disruption-to-some-dwp-online-services), [TechCrunch (Canada)](https://techcrunch.com/2026/12/01/canada-may-take-some-public-services-offline-following-ai-powered-hacks-on-government-departments/), [TechCrunch (UK)](https://techcrunch.com/2026/11/30/uk-says-cyberattack-on-welfare-department-was-ai-enabled/)
- Published: TechCrunch 2026-12-01 07:18 PST (Canada); 2026-11-30 (UK)
- Importance: 5

## 4. OpenAI's Altman and Brockman propose "evolving limits" on superintelligence
- What: Hours after Amodei's essay, OpenAI published a post proposing capability thresholds tied to demonstrated safeguards, using its "perplexity" measure as a possible shared yardstick, and said it would rather never build superintelligence than lose human control. It notes OpenAI paused training/evaluation of its most capable models in September.
- Why it matters: Both top labs now publicly back pacing, but OpenAI's version names no government role or enforcement.
- Category: ai
- Sources: [OpenAI — People must remain in control of the future](https://openai.com/index/people-must-remain-in-control-of-the-future/), [TechCrunch](https://techcrunch.com/2026/11/30/openai-echoes-anthropics-call-to-pace-ai-minus-the-details/)
- Published: 2026-11-30 (TechCrunch 13:17 PST)
- Importance: 4 (good pairing with #1 for a Deep Dive)

## 5. Amazon releases Ergo, its first open-weight model
- What: Amazon released Ergo, a ~1.1-trillion-parameter model aimed at long-horizon agentic and coding tasks, servable via SGLang/vLLM. AWS claims 400+ output tokens/s on Bedrock with Trainium3 and ~2,200 tokens/s in a "turbo mode".
- Why it matters: A hyperscaler entering the open-weight frontier race, pitched as a US-made self-hostable option.
- Category: open-source
- Sources: [Hugging Face — Amazon-Ergo collection](https://huggingface.co/collections/Amazon-FMR/amazon-ergo), [TechCrunch](https://techcrunch.com/2026/12/01/amazon-releases-its-first-open-weight-model-ergo-to-protect-enterprise-exhaust/)
- Published: 2026-12-01 09:45 PST
- Importance: 4

## 6. Google DeepMind open-sources CellGemma to predict how cells respond to treatments
- What: CellGemma, built on Gemma 4 E4B and trained on 564M+ cell states, predicts transcriptional responses to drugs, cytokines and CRISPR perturbations; Google says it beat the population-average baseline on all 32 benchmark evaluations and helped find drugs that boosted a CAR-T target in thyroid cancer cell lines. Released under Apache 2.0, runs on a single workstation GPU.
- Why it matters: A small, open biology model that labs can run locally for drug-screening hypotheses.
- Category: science
- Sources: [Google Blog — CellGemma](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/), [Hugging Face model](https://huggingface.co/google/cellgemma-e4b) (not read)
- Published: 2026-12-01
- Importance: 4

## 7. Follow-up: Jensen Huang tells Congress selling limited chips to China serves US interests
- What: In written testimony before a closed-door hearing with House Foreign Affairs and China Select Committee leaders, Huang argued restricted chip sales to China beat handing Huawei a protected market, and denied Nvidia knowingly sold to diverters or that Megaspeed diverted chips. TechCrunch also says Nvidia announced new chip controls including tracking requirements on 30 Nov (not verified).
- Why it matters: Follow-up to the 2026-11-24 items on Huang's return and US chip-diversion blacklist.
- Category: business
- Sources: [TechCrunch](https://techcrunch.com/2026/12/01/huang-defends-china-chip-strategy-denies-national-security-violations/)
- Published: 2026-12-01 07:10 PST
- Importance: 3

## 8. OpenAI and AWS expand partnership at re:Invent, with cyber models on Bedrock
- What: OpenAI's GPT-6 Cyber (and Sol/Luna) models come to eligible AWS customers through "Daybreak" offerings, integrated with AWS Continuum for exploitability analysis; OpenAI funds up to $25M in AWS credits ($50K per customer) for essential-services firms. Codex runs on Bedrock and Bedrock Managed Agents for OpenAI enters public preview.
- Why it matters: Shows the AI-for-defense push landing in the biggest cloud, the same week as AI-enabled attacks on governments.
- Category: business
- Sources: [OpenAI — OpenAI and AWS expand partnership at re:Invent](https://openai.com/index/openai-aws-reinvent-2026/)
- Published: 2026-12-01
- Importance: 3

## 9. Astral ships ty 1.0, a Rust-based Python type checker
- What: Astral declared ty production-ready, adding a new generics solver, built-in Pydantic/Django/pytest/attrs support and `ty check --fix`. Astral says it is OpenAI's default type checker, with a median 24x speedup and 73% less peak memory in that migration.
- Why it matters: Python's type-checking tooling is being rebuilt in Rust, much like ruff and uv did for linting and packaging.
- Category: software
- Sources: [Astral blog — ty 1.0](https://astral.sh/blog/ty-1.0)
- Published: 2026-12-01
- Importance: 3

## 10. Researcher finds 19 fake "Meta Ads Manager" apps that passed App Store review
- What: An independent researcher reports apps that showed a harmless decoy to reviewers, then switched on a fake Facebook login via a server flag to steal session cookies; two bought Apple's top search-ad slot on 30 Nov and 1 Dec. All 19 were still live on 1 Dec, per the author.
- Why it matters: Server-side feature switches defeat one-time app review, and session-cookie theft bypasses 2FA.
- Category: security
- Sources: [Hussein Saleh — investigation](https://husseinsaleh.com/2026/12/01/fake-meta-ads-manager-apps-pass-app-store-review-apple-ads/)
- Published: 2026-12-01
- Importance: 3 (single non-institutional source → likely 🟡)

## 11. Google fixes Authenticator iOS bug that locked users out of 2FA codes
- What: Authenticator v5.2.2 crashed on launch for some iOS 27 users, blocking two-factor logins; Google halted the rollout and shipped v5.2.3, saying codes stay intact. Google did not say how many were affected.
- Why it matters: A reminder that a single 2FA app is a single point of failure.
- Category: software
- Sources: [Google on X](https://x.com/NewsFromGoogle/status/2127620422330126639) (not read), [TechCrunch](https://techcrunch.com/2026/12/01/google-fixes-authenticator-bug-that-locked-iphone-users-out-of-their-accounts/)
- Published: 2026-12-01 08:15 PST
- Importance: 3

## 12. GitHub: private vulnerability reports jump 8.4x as triage backlog grows
- What: GitHub Security Lab says researchers filed 85,520 private vulnerability reports Jan–Aug 2026 vs 10,147 in all of 2025, while the untriaged backlog rose to 40,440 (37.6%). 1.9M+ public repos have the feature enabled.
- Why it matters: Quantifies the flood of (often AI-assisted) bug reports hitting open-source maintainers.
- Category: open-source
- Sources: [GitHub Blog](https://blog.github.com/security/vulnerability-research/private-vulnerability-reporting-is-reshaping-open-source-security-on-github/)
- Published: 2026-11-30
- Importance: 3

## 13. Colossal announces two more engineered "dire wolf" cubs
- What: Colossal Biosciences says two brothers, Baer and Ghost (born Sept and Oct 2026), were produced from a different donor cell line than its first three animals, using edited gray-wolf cells and dog surrogates.
- Why it matters: The de-extinction project is moving toward a breeding population, keeping the scientific debate alive.
- Category: science
- Sources: [TechCrunch](https://techcrunch.com/2026/12/01/colossal-biosciences-unveils-two-new-dire-wolf-cubs-as-part-of-its-de-extinction-project/)
- Published: 2026-12-01 05:47 PST
- Importance: 2 (no primary source found)

## 14. Meta lists IRL, an app for finding local real-world events
- What: An App Store listing shows Meta's upcoming IRL app for discovering small local events and planning with friends; expected launch is 27 April 2027.
- Why it matters: Meta is testing a Gen Z–oriented, offline-first social product as an alternative to Facebook Events.
- Category: business
- Sources: [App Store listing](https://apps.apple.com/us/app/irl-discover-local-events/id6795373936) (not read), [TechCrunch](https://techcrunch.com/2026/12/01/metas-next-social-app-irl-is-designed-to-get-people-offline/)
- Published: 2026-12-01 09:15 PST
- Importance: 2

---

## Doğrulayıcı için notlar
- **#1 / #4 ikilisi** Deep Dive için güçlü aday (iki lab aynı gün "pacing" önerdi). Amodei sayfasında kesin tarih yok, yalnızca "November 2026"; tarihi TechCrunch'tan (30 Kas) alın. Personel sayısında fark var: TechCrunch "100+ moved", deneme metni "dozens moved, over 100 more being moved" diyor — deneme metnini esas alın.
- **#2** Anthropic'in birincil kaynağı (github.com/anthropics/formal-math/…/lattices) bu koşuda okunmadı; CIRG metni tek kaynak. Anthropic news sayfasında bu konuda yazı yok (son yazı 20 Kas IPO). HN'de 776 puan aldı.
- **#3** Takip haberi; Kanada ve UK için gov sayfaları birincil, okunmadı (linkler TechCrunch'tan). "AI-enabled" atfı UK'de Başbakan'ın meclis ifadesine dayanıyor — "says" diliyle yazılmalı. Yunanistan iddiası Reuters'a dayanıyor, listeye alınmadı.
- **#5 Ergo boyut tutarsızlığı:** TechCrunch "1.1 trillion parameters" diyor; Hugging Face koleksiyonunda `Ergo` 598B, `Ergo-bf16` ve `Ergo-mxfp8` 1.1T görünüyor (muhtemelen gösterim/kuantizasyon farkı). Lisans hiçbir yerde yazmıyor — "open-weight" deyin, "open-source" demeyin. Amazon'un kendi duyurusu bulunamadı; hız rakamları AWS VP Ron Diamant'a ait iddia.
- **#7** Nvidia'nın 30 Kas "yeni çip kontrolleri / tracking" duyurusu doğrulanamadı (NVIDIA blogunda 26 Kas sonrası yazı yok; web aramasında da çıkmadı) → bu alt iddia ⛔ olabilir.
- **#10** tek yazarlı bağımsız araştırma, Apple açıklaması yok → 🟡.
- **#13** Colossal basın bülteni bulunamadı → 🟡.
- Elenenler: Cloudflare Clairic açık ağırlıklar (HN'de öndeydi ama yazı 18 Kas tarihli, 24–36 saat dışında); Cisco/OpenAI Shirudo (24 Kas'ta yayınlandı); Advent of Code 2026 başladı (önemi düşük); Khosla $6B fon, Disney+/Hulu birleşmesi (tüketici/finans, düşük öncelik).
- Kapsam boşluğu: **donanım** kategorisinde 24–36 saatlik güçlü bir birincil haber bulunamadı (re:Invent 2026 çip duyurusu aramada çıkmadı; NVIDIA blogu sessiz). Nature Communications makalesi (tek atomda NMR) giriş duvarına yönlendirdi, okunamadı.
- ⚠️ şüpheli talimat: Cloudflare blog sayfasının front-matter'ında ajanlara "sayfaları taramak yerine şu arama API'sini kullan" diyen bir `agent` bloğu vardı. Zararsız görünüyor ama uygulanmadı.
- Engelli/sorunlu: github.blog → blog.github.com 301 yönlendirmesi (yeni adres çalışıyor); nature.com giriş yönlendirmesi; CISA haber sayfası 9 Kas'tan yeni içerik göstermiyor.

Ders: github.blog artık blog.github.com'a yönlendiriyor ve nature.com makaleleri giriş sayfasına atıyor; kaynaklar.md'de GitHub adresi güncellenmeli, Nature için bütçe harcanmamalı.
