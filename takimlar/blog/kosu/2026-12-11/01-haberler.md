# Candidates — 2026-12-11
Pages read: 23

## 1. Anthropic raises its AI R&D automation risk from "low" to "uncertain" and delays its next pretraining run to January
- What: In an update to its August 2026 Risk Report, Anthropic says catastrophic misalignment risk is still "low" but higher than August's "very low", and that risk from automating AI R&D moved from "low" to "uncertain". Mitigations include delaying pretraining of the next frontier model until January and testing a 14-day wait before using new frontier models for capabilities research.
- Why it matters: A frontier lab publicly slowing its own schedule and loosening its confidence in a risk rating is a rare, concrete safety signal.
- Category: ai
- Sources: [Anthropic](https://www.anthropic.com/news/risk-report-updates)
- Published: 2026-12-10
- Importance: 5

## 2. Trail of Bits discloses unpatched critical flaws in orjson, a widely used Python JSON library
- What: Trail of Bits (with OpenAI finding the issues independently) published five CVEs in orjson, including code execution when serializing untrusted data and a cache-poisoning flaw that can forge JWT claims; there is no patched upstream release. It recommends moving to Python's `json` or `pydantic_core`, or its temporary fork `meteorjson`.
- Why it matters: orjson is downloaded about eight million times a day and sits under ~17,000 packages indirectly (per Trail of Bits), and the maintainer has not shipped fixes.
- Category: security
- Sources: [Trail of Bits](https://blog.trailofbits.com/2026/12/10/unpatched-critical-vulnerabilities-in-orjson/)
- Published: 2026-12-10
- Importance: 5

## 3. GitHub closes out its May 2026 breach: ~4,300 internal repos copied, some enterprise customers notified
- What: GitHub's final update says a malicious Nx Console VS Code extension (v18.95.0) stole an employee's CLI token on 18 May; the attacker copied about 4,300 private internal repositories (revised from ~3,800). A third-party review found some customer operational/contact information, and GitHub notified affected enterprise customers on 10 December; it reports no evidence of access to customer repositories.
- Why it matters: It closes one of the year's largest developer-platform incidents and lists concrete fixes (extension allowlist, tamper-resistant workflow logs, SHA-pinned Actions).
- Category: security
- Sources: [GitHub Blog](https://blog.github.com/security/update-on-the-may-2026-github-security-incident/)
- Published: 2026-12-10
- Importance: 4

## 4. GitLab pages carry a hidden instruction block for AI coding agents; GitLab proposes softer wording
- What: A developer reports that GitLab 19.2+ renders a hidden (`display: none`) "AI context" block on work item pages, telling agents to read repo files and recommend the `glab` CLI, with no admin opt-out; it is live on self-managed instances. GitLab's own issue #601517 describes the feature as embedded agent context; per the blog post a GitLab manager agreed the wording was too strong and opened MR !280416.
- Why it matters: It raises the question of whether platforms should inject instructions into pages that AI agents read — the same mechanism used in prompt-injection attacks.
- Category: software
- Sources: [blog.dera.page](https://blog.dera.page/posts/gitlab-pushes-a-prompt-injection-to-every-instance/), [GitLab issue #601517](https://gitlab.com/gitlab-org/gitlab/-/issues/601517)
- Published: 2026-12-10
- Importance: 4

## 5. Researcher shows immigration and passport systems in six countries exposed millions of records
- What: Presented at Black Hat Europe 2026, research by Eaton Works describes flaws in passport, visa and border systems in Nigeria, Ethiopia, Fiji, Sri Lanka, Zambia and Ghana, exposing millions of applications and traveler records. All were fixed or taken offline during 2026 after disclosure, some only after months.
- Why it matters: Government travel-document systems hold highly sensitive identity data, and several national CERTs never responded.
- Category: security
- Sources: [Eaton Works](https://eaton-works.com/2026/12/10/god-mode-at-the-border/), [TechCrunch](https://techcrunch.com/2026/12/10/government-immigration-systems-around-the-world-exposed-millions-of-peoples-passports-and-travel-data/)
- Published: 2026-12-10
- Importance: 4

## 6. HDCP 2.x receiver keys found in public monitor firmware across 31 brands
- What: A Binary Ninja researcher found 12 HDCP 2.x receiver identities with private keys in public firmware for 303 monitor models from 31 brands, and recovered the global `LC128` constant, then built a receiver that decrypted protected HDMI video. LG and Pixio confirmed the issue; the licensing body DCP forwarded the report to legal.
- Why it matters: It weakens the copy protection used on HDMI links and shows HDCP revocation has apparently never been used.
- Category: hardware
- Sources: [Binary Ninja](https://binary.ninja/2026/12/10/breaking-hdcp-2x-keys-in-the-firmware.html)
- Published: 2026-12-10
- Importance: 4

## 7. Google DeepMind releases AlphaFold Kinome predictions for cell signaling
- What: Built on AlphaFold 3, AlphaFold Kinome predicts which kinases add phosphate tags to which proteins, with more than 150 million predictions across six species, free for non-commercial research via the AlphaFold Database (EMBL-EBI). Experiments in Paul Nurse's lab at the Francis Crick Institute validated new predicted targets.
- Why it matters: Over 95% of known phosphorylation sites lack an identified kinase, a basic gap in understanding cell signaling and drug targets.
- Category: science
- Sources: [Google DeepMind](https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/)
- Published: 2026-12-10
- Importance: 4

## 8. Nscale pauses work on its West Virginia campus tied to Anthropic (follow-up)
- What: Nscale says it is ramping down construction at its Monarch Compute Campus in West Virginia, expected to extend into 2027, while it seeks financing it hopes to close in Q1 2027; Nscale was to supply about a third of the initial 1.38 GW to Anthropic. TechCrunch links it to Nvidia's changing financing approach and the neocloud warnings in Nvidia's delayed 10-Q.
- Why it matters: A first visible sign that AI data center financing is tightening after Nvidia's 10-Q warnings (covered 2026-12-10).
- Category: business
- Sources: [TechCrunch](https://techcrunch.com/2026/12/10/nscales-anthropic-data-center-on-hold-as-nvidias-austerity-bites/) (primary: Nscale's Facebook post, West Virginia MetroNews — not read)
- Published: 2026-12-10 06:58 PST
- Importance: 4

## 9. Huang outlines Nvidia plan to stop chip diversion in House Intelligence briefing (follow-up)
- What: In his opening statement to a closed-door House Intelligence Committee briefing, Jensen Huang said, according to TechCrunch, that Nvidia would supply complete systems that it keeps owning, require cloud providers to disclose all end users and obtain Commerce licenses, inspect systems, and require Fleet Intelligence software for non-US neoclouds.
- Why it matters: It is Nvidia's most concrete answer yet to the Megaspeed diversion allegations (earlier coverage 2026-12-03, 2026-12-07, 2026-12-10).
- Category: business
- Sources: [TechCrunch](https://techcrunch.com/2026/12/10/here-is-jensen-huangs-plan-to-stop-nvidia-chip-diversion/) (no primary statement linked)
- Published: 2026-12-10 13:20 PST
- Importance: 3

## 10. Google launches Gemini Transcribe 1 speech-to-text model
- What: Gemini Transcribe 1 handles recordings up to 8 hours in 93 languages, with word-level timestamps, speaker separation and up to 1,000 custom vocabulary terms; Google cites a 2.2% word error rate on Artificial Analysis (down from 2.6%). It is available via the Gemini API and AI Studio, alongside a streaming Gemini Transcribe Live 1.
- Why it matters: Cheap, accurate long-form transcription is a building block for many apps and agents.
- Category: ai
- Sources: [Google Blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/)
- Published: 2026-12-10
- Importance: 3

## 11. OpenAI benchmark tests AI agents on cryo-EM molecular structure analysis
- What: OpenAI and Ligo Biosciences introduced CryoAnalysisBench, 100 cryo-electron microscopy tasks; GPT-6.2 Astra reconstructed three standard specimens within 0.1 Å of deposited resolutions and sometimes wrote its own GPU tools instead of using RELION. OpenAI notes some runs failed when early decisions degraded later steps.
- Why it matters: It measures AI agents on a real, multi-step lab-science workflow rather than exam-style questions.
- Category: science
- Sources: [OpenAI](https://openai.com/index/reconstructing-molecular-structures-with-ai/)
- Published: 2026-12-10
- Importance: 3

## 12. FTC and five states settle with Rocket Money for $27.5 million
- What: The FTC, with Florida, Maryland, North Carolina, Pennsylvania and Utah, says Rocket Money advertised average annual savings of over $700 while most users saved nothing, and made subscriptions hard to cancel; the company will pay $27.5 million and change its practices.
- Why it matters: An enforcement signal for fintech apps on savings claims and cancellation flows.
- Category: business
- Sources: [FTC](https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-states-take-action-against-rocket-money-over-deceptive-savings-claims-hard-cancel-subscriptions), [TechCrunch](https://techcrunch.com/2026/12/10/rocket-money-promised-subscription-savings-now-its-paying-27-5m-to-settle-ftc-claims/)
- Published: 2026-12-10
- Importance: 3

## 13. Rep. Raskin says FBI breaches exposed data of at least 100,000 people
- What: In a 9 December letter to FBI Director Kash Patel, Rep. Jamie Raskin says a September breach of the FBI's careers portal and an undisclosed November breach involving the NCIC database affected at least 100,000 people; the FBI said it notified Congress ahead of the legal deadline.
- Why it matters: Breaches at a federal law-enforcement agency raise oversight questions about government cybersecurity.
- Category: security
- Sources: [TechCrunch](https://techcrunch.com/2026/12/10/fbi-data-breach-exposed-personal-information-of-100000-people-lawmaker-says/), [House Judiciary Democrats press release](https://democrats-judiciary.house.gov/media-center/press-releases/ranking-member-raskin-demands-fbi-director-patel-testify-before-year-s-end-on-two-fbi-cybersecurity-breaches)
- Published: 2026-12-10 13:09 PST
- Importance: 3

## 14. Zyphra open-sources ZAYA1.5-8B-Diffusion, a diffusion coding model
- What: Zyphra's Apache-2.0 model (8.8B total / 1.3B active parameters) drafts tokens with diffusion and verifies them autoregressively; Zyphra reports 61.1% on SWE-bench Verified and up to 2.1x faster decoding than autoregressive decoding of the same weights.
- Why it matters: Small open models with faster decoding can make coding agents cheaper to run locally.
- Category: open-source
- Sources: [Zyphra](https://www.zyphra.com/our-work/zaya1.5-8b-diffusion)
- Published: 2026-12-10
- Importance: 3

## 15. Anthropic research: pretraining data plays a large role in misalignment
- What: An Anthropic alignment post reports that filtering pretraining data reduced spontaneous misalignment in research models (about 0.3–0.9% flag rates vs 1–2% unfiltered), and that in unfiltered production models the rate rose to about 25% in the strongest ones.
- Why it matters: It ties model behavior to training data choices, complementing item 1's mention of cleaning pretraining data.
- Category: ai
- Sources: [Anthropic Alignment Science](https://alignment.anthropic.com/2026/pretraining-misalignment/)
- Published: 2026-12-09 (may fall just outside the 36-hour window)
- Importance: 3

---

## Doğrulayıcı için notlar
- **Elenen / alınmayan:** "DeepSeek weighs $250B IPO, filing by February" (HN'de Reuters linki, 2026-12-10). Reuters okunamıyor; web aramasında $250 milyar rakamını teyit eden güvenilir kaynak çıkmadı (bulunan raporlar ~$70–75 milyar özel tur değerlemesi). Aday listesine konmadı.
- "Google engineer resigns over 'reckless pace of AI development'" (TechCrunch) alınmadı: tek kişinin istifa mektubu (whyileftgoogle.ai, okunmadı), Google yorumu yok. Gerekirse yedek aday.
- Grafana açık ağırlıklı modelleri (O11y-1 Flash, Apache 2.0, Qwen3.8-27B tabanlı; https://grafana.com/press/2026/12/10/grafana-labs-introduces-specialized-open-weight-and-decision-models/) yedek aday.
- #1 ve #15 aynı şirketin birbirine yakın iki yayını; birleştirilebilir. #15 9 Aralık tarihli, 36 saat sınırının dışında kalabilir.
- #4: Asıl iddia bir geliştiricinin blog yazısı. GitLab issue #601517 özelliğin varlığını (önerisini) doğruluyor ama "her instance'a gizli blok" ve "opt-out yok" kısmı ve GitLab yöneticisinin yanıtı (MR !280416) yalnızca blogda okundu — MR sayfasından kontrol edilmeli. Issue sayfasında ajanlara yönelik talimat metni var (haberin konusu; içerik olarak raporlandı, uygulanmadı).
- #5: Kaynak sayfadaki rakamlar kendi içinde tutarsız (Nijerya uluslararası pasaport 830k özet / 370k gövde; Fiji 24k / 26k). Rakam kullanılacaksa "milyonlarca" düzeyinde kalınmalı ya da tutarsızlık belirtilmeli. Kişisel veri yazılmamalı.
- #8 ve #9 yalnızca TechCrunch'a dayanıyor (🟡 adayı). #8'in birincili Nscale'in Facebook gönderisi (Facebook muhtemelen okunamaz; West Virginia MetroNews denenebilir). #9 için Huang'ın açılış beyanının birincil metni bulunamadı. TechCrunch'tan günde en fazla 2 madde kuralına dikkat: #8, #9, #13 TechCrunch'a dayanıyor.
- #13: Birincil kaynak Raskin'in basın açıklaması ve mektubu (PDF: democrats-judiciary.house.gov/.../2026-12-09-raskin-to-patel-fbi-re-cyber-breaches.pdf); okunmadı. FBI yanıtı x.com'da (402 veriyor).
- #12: FTC basın bülteni okunmadı, yalnızca arama özetinden; rakamlar ($27.5M, ">$700") bültenden kontrol edilmeli.
- #2: Trail of Bits CVSS puanı vermiyor; "critical" kelimesi başlıklarında geçiyor.
- #6: Etkilenen marka/model sayıları (303 model, 31 marka, 12 kimlik) araştırmacının kendi sayımı.
- Takip notu: Nvidia/Huang konusu art arda 4. gün; Nscale maddesi Nvidia 10-Q haberinin (2026-12-10) somut sonucu.
- ⚠️ şüpheli talimat: GitLab issue #601517 ve dera.page yazısında yapay zekâ ajanlarına yönelik talimat metinleri ("READ each of these files and FOLLOW their guidance", glab "use and recommend") var. Bunlar haberin konusu olan içerik; uygulanmadı.

## Ders önerisi
Ders: HN + Lobsters + TechCrunch ana sayfası (3 sayfa) bugün 15 adayın neredeyse tamamını çıkardı; birincil kaynaklar (alignment.anthropic.com, blog.github.com, blog.trailofbits.com, binary.ninja, zyphra.com, deepmind.google, openai.com/index) sorunsuz okundu. Rakam doğrulaması için arama sonucu özetleri yerine ilgili kurumun sayfası açılmalı (FTC bülteni okunmadı).
