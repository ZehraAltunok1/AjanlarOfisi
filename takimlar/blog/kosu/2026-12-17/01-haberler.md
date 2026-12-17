# Candidates — 2026-12-17
Pages read: 30

> Window: ~36 hours (16 December 00:00 – 17 December 12:00, Europe/Istanbul); last published brief 16 December.
> Page count = fetched pages (30; 3 of them failed: annas-archive.gl ECONNRESET, lists.x.org 403, phoronix.com 403). Web searches (4) are not counted as pages.
> "Follow-up" = topic already published; only the new development is listed. No candidate today repeats a published topic.

## 1. "Dirty Wrap": Linux privilege escalation present in kernels since v4.20
- What: CVE-2026-145930 lets any unprivileged local user become root by overwriting the page cache of a file they can only read; it was introduced in v4.20 (December 2018) and fixed in v7.4-rc6, with fixed stable releases 6.1.195, 6.6.165, 6.12.122, 6.18.68 and 7.3.9 shipped on 14 December. The disclosure says it was confirmed on six major distros with default configs and, inside containers, can reach host root.
- Why it matters: A seven-year-old bug that reaches root on default installs and crosses container boundaries; distro kernels (e.g. RHEL 8.10's 4.18 with a backport) can be affected outside the upstream range.
- Category: security
- Sources: [oss-sec mailing list](https://seclists.org/oss-sec/2026/q4/1214)
- Published: 2026-12-16 12:22 (UTC−5)
- Importance: 5

## 2. Google launches Gemini Titanium, a frontier model for cyber defense
- What: Google introduced Gemini Titanium, a cybersecurity model for vulnerability discovery, exploitation, patching, reverse engineering and related tasks, available only to vetted partners through a new "Fairwind Beacon" tier (named partners include CrowdStrike, Palo Alto Networks, Zscaler). Pricing is $6 / $30 per million input / output tokens; Google reports 92.2% pass@1 on SEC-bench Pro and says early testers reported more than 100 zero-days in 48 hours.
- Why it matters: Second major lab in a week to ship a dedicated cyber-capable model behind gated access (cf. OpenAI GPT-6 Cyber, 16 Dec brief), showing how frontier cyber capability is being rationed.
- Category: ai
- Sources: [Google blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/), [TechCrunch](https://techcrunch.com/2026/12/16/google-launches-titanium-its-first-dedicated-frontier-cyber-model/)
- Published: 2026-12-16
- Importance: 5

## 3. Canada's Lawful Access Act (Bill C-22) becomes law; Windscribe says it will move out
- What: Bill C-22 received Royal Assent on 16 December; it lets police and CSIS ask whether a provider holds relevant information, adds a judicially authorized subscriber-information order, and requires designated "core providers" to build technical capabilities to be defined in later regulations. VPN provider Windscribe said the same day it is moving its headquarters out of Canada because it could be ordered to keep up to six months of metadata.
- Why it matters: A new government-access framework for messaging, device and internet services in a G7 country, with the technical obligations still to be written.
- Category: security
- Sources: [Public Safety Canada](https://www.canada.ca/en/public-safety-canada/news/2026/12/lawful-access-legislation-to-keep-canadians-safe-receives-royal-assent.html), [LEGISinfo C-22](https://www.parl.ca/legisinfo/en/bill/45-1/c-22), [Windscribe](https://windscribe.com/blog/windscribe-is-leaving-canada/)
- Published: 2026-12-16
- Importance: 5

## 4. Redis discloses breach of its development systems via malicious GitHub workflows
- What: Redis says an attacker used compromised GitHub tokens on 14 December to add malicious workflows to public and internal repositories, exposing some credentials, and retrieved 8.4 MB of backup data from 26 entry-level customer databases. Redis says it has found no confirmed tampering with packages or container images, rotated its APT/RPM signing keys, and disabled GitHub Actions across 208 repositories.
- Why it matters: Another CI/CD supply-chain incident at a core infrastructure vendor; users of packages.redis.io must install the replacement signing key.
- Category: security
- Sources: [Redis blog](https://redis.io/blog/security-incident-redis-development-systems-122026/)
- Published: 2026-12-16 16:14 UTC (updated 18:00 UTC)
- Importance: 4

## 5. Four state attorneys general sue AI labs, arguing existing law already covers frontier AI
- What: A bipartisan group of AGs (Rhode Island, New Mexico, New Hampshire, Kentucky) filed a federal lawsuit against companies including Alphabet/Google, Anthropic, OpenAI, Meta, SpaceX, Alibaba, DeepSeek, Moonshot AI and Z.ai, using public nuisance, negligence and "abnormally dangerous activity" claims. Requested remedies include halting new high-risk releases until independently verified and dedicating at least 10% of compute to safety research.
- Why it matters: Tests whether frontier AI can be regulated through courts and old tort doctrines without new legislation.
- Category: ai
- Sources: [TechCrunch](https://techcrunch.com/2026/12/16/state-ags-say-they-dont-need-new-laws-to-rein-in-frontier-ai/), lawsuit page riag.ri.gov/ai (linked by TechCrunch, not opened)
- Published: 2026-12-16
- Importance: 4

## 6. Former OpenAI and Anthropic researchers file sworn statements alleging safety shortcuts
- What: In the same AG lawsuit, four former researchers (Mrinank Sharma, Jasmine Wang, Tomek Korbak, Jeffrey Wu) filed sworn statements alleging, among other things, that OpenAI launch teams approved their own safety cases and that Anthropic narrowed its security threat model before the Claude Opus 4 launch. Anthropic pointed to an earlier statement; OpenAI had not responded at publication.
- Why it matters: Insider testimony under oath about how safety decisions were made at two leading labs.
- Category: ai
- Sources: [TechCrunch](https://techcrunch.com/2026/12/16/former-ai-researchers-allege-openai-and-anthropic-bent-safety-standards-to-stay-competitive/), [Mrinank Sharma's post](https://mrinank.substack.com/p/why-i-believe-anthropic-is-not-trustworthy) (not opened)
- Published: 2026-12-16
- Importance: 4

## 7. Micron and Apple agree on US-made LPDDR5X memory for Apple's modems
- What: Apple committed about $8.5 billion to memory purchases from Micron's Manassas, Virginia, fab, where Micron will spend more than $1 billion to expand capacity; the release calls it the first US production of LPDDR5X. Production is expected to start in 2028.
- Why it matters: Part of Apple's push for an end-to-end US silicon supply chain; memory has been one of the missing pieces.
- Category: hardware
- Sources: [Apple Newsroom](https://www.apple.com/newsroom/2026/12/micron-and-apple-expand-partnership-with-american-made-memory/)
- Published: 2026-12-16
- Importance: 4

## 8. Google releases Gemini Live 1 and Gemini Live Duplex 1 voice models
- What: Google released two real-time audio/video conversation models; Duplex 1 is its first full-duplex model that can listen, watch and speak at the same time. Both are available in AI Studio and the Live Interactions API, and Live 1 is rolling out in the Gemini mobile app.
- Why it matters: Full-duplex speech (talking and listening at once, with interruptions) is a step toward more natural voice agents.
- Category: ai
- Sources: [Google blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/)
- Published: 2026-12-16
- Importance: 3

## 9. Anthropic and Arm expand the Model Hardware Standard for AI agents controlling devices
- What: Anthropic, HHMI Janelia and Arm described extending the Model Hardware Standard (research preview), which lets AI agents operate physical devices through one interface with per-device safety limits; Infineon, NXP, Universal Robots, AWS and Oracle are named as adopters or explorers, and the partners plan to open-source it.
- Why it matters: An attempt at a common, safety-bounded interface between AI agents and physical hardware.
- Category: hardware
- Sources: [Anthropic](https://www.anthropic.com/news/model-hardware-standard-arm)
- Published: 2026-12-16
- Importance: 3

## 10. Anthropic disrupts a deceptive recruitment operation for Russia's war that used Claude as its "back office"
- What: Anthropic reports that an operation it tracks as GTG-23003 used Claude to run a recruitment CRM, scripts and a surveillance-capable visa app while luring job seekers from countries including Zimbabwe and Ecuador into Russian military contracts; it banned at least 12 accounts, and OpenAI and Meta also disrupted parts of the network.
- Why it matters: A concrete case of AI used for human-exploitation logistics rather than cyberattacks, with cross-company takedown.
- Category: security
- Sources: [Anthropic](https://www.anthropic.com/news/disrupting-deceptive-recruitment-russia)
- Published: 2026-12-15 (slightly before the 36-hour window; not covered on 16 Dec)
- Importance: 3

## 11. North Korea stole a record $7.4 billion in crypto in 2026, per TRM Labs
- What: TRM Labs data, reported by TechCrunch, puts North Korean crypto theft at $7.4 billion in 2026, more than 83% of all crypto stolen in hacks (63% in 2025); a $6.36 billion theft from Binance drove most of it.
- Why it matters: Year-end figure showing state-linked theft dominating crypto hacks.
- Category: security
- Sources: [TechCrunch](https://techcrunch.com/2026/12/16/north-korean-hackers-stole-a-record-7-4-billion-in-cryptocurrency-in-2026/), [TRM Labs](https://www.trmlabs.com/resources/blog/a-record-year-for-crypto-hacks-with-nearly-usd-9-billion-stolen) (not opened)
- Published: 2026-12-16 08:03 PST
- Importance: 3

## 12. PgBouncer 1.26.2 fixes 10 CVEs, including logins with the password "md5"
- What: PgBouncer 1.26.2 fixes CVE-2026-145678 through -145687; the most serious lets an unauthenticated attacker who knows a role name log in with the literal password "md5" when `auth_query` returns NULL for roles with expired or no passwords.
- Why it matters: PgBouncer sits in front of many PostgreSQL deployments; several of the bugs are pre-authentication.
- Category: open-source
- Sources: [PgBouncer changelog](https://www.pgbouncer.org/changelog.html)
- Published: 2026-12-15
- Importance: 3

## 13. PHP schedules a "critical" security release for all supported versions today
- What: The PHP project announced security releases for all supported branches on 17 December between 14:00 and 14:30 UTC, with highest severity CRITICAL (which PHP says requires non-default or uncommon configurations).
- Why it matters: PHP runs a large share of the web; operators were told to prepare to upgrade promptly.
- Category: open-source
- Sources: [php.net news archive](https://www.php.net/archive/2026.php)
- Published: 2026-12-16 (release due 2026-12-17)
- Importance: 3

## 14. Meta's Muse adds image and video generation; Muse Ember 1.1 model listed
- What: Meta's Muse agent can now generate images and up to 30-second videos using Muse Image 2 and Muse Video 2, announced by Mark Zuckerberg and reported by TechCrunch; separately Meta lists Muse Ember 1.1, its smallest multimodal model, at $0.07 / $0.35 per million input / output tokens with a 1M-token context.
- Why it matters: Meta extends its consumer AI into generative media and low-cost agent models.
- Category: ai
- Sources: [Meta developer page — Muse Ember](https://dev.meta.ai/models/muse-ember), [TechCrunch](https://techcrunch.com/2026/12/16/metas-muse-can-now-make-images-and-videos-so-brace-for-holiday-ai-slop/)
- Published: 2026-12-16 (Muse Image/Video); Ember 1.1 date not on page
- Importance: 2

## 15. Cyera raises $1 billion at a $20 billion valuation for AI-agent data security
- What: Cyera raised $1 billion led by Cyberstarts, valuing it at $20 billion (up from $12 billion in June); it sells a platform that monitors and approves AI agents' access to data.
- Why it matters: Investors are pricing "agent security" as a major market.
- Category: business
- Sources: [Business Wire press release](https://www.businesswire.com/news/home/20261216533211/en/Cyera-Raises-%241-Billion-to-Deliver-the-Intelligent-Platform-Needed-to-Secure-the-Agentic-Enterprise) (not opened), [TechCrunch](https://techcrunch.com/2026/12/16/cyera-a-cybersecurity-startup-focused-on-agent-safety-raises-1b/)
- Published: 2026-12-16
- Importance: 2

## Reserve (if fewer than 5 verify)
- **MariaDB post-auth RCE chain** (security): researcher write-up of a CVSS 9.9 RPAD buffer overflow (dating to 2003) plus a DECODE_HISTOGRAM info leak; any valid login suffices; first fixed release 13.2.1 (17 Nov). CVE pending; advisories GHSA-5f8v-c933-4pq5, GHSA-fjrw-ffhw-j2cm. [brosu.dev](https://brosu.dev/posts/mariadb-postauth-rce/) — 2026-12-16. Importance 3.
- **iOS camera permission bypass CVE-2026-86990** (security): an app could get live camera frames after the user tapped "Don't Allow"; fixed 26 Oct in iOS 27.2 and others. [dbg.re](https://dbg.re/posts/cve-2026-86990-cmcapture-camera-permission-bypass/), [Apple advisory](https://support.apple.com/en-us/149230) — write-up 2026-12-15. Importance 2.
- **Tesla applies for a California driverless testing permit** (business): DMV confirms it is reviewing the application. [TechCrunch](https://techcrunch.com/2026/12/16/tesla-kicks-off-regulatory-push-to-bring-robotaxi-service-to-california/) (Bloomberg first) — 2026-12-16. Importance 2.
- **X.Org Server 26.1** (open-source): HN/Lobsters say first major release in five years; both primary (lists.x.org) and Phoronix returned 403 — not verified. Importance 2.
- **"The end of Anna's Archive"** (internet): top HN item (3,292 points), but the site could not be read (ECONNRESET) and search found no confirming coverage — do not use without a readable source. Importance 2.
- **Ramp raises $3B** (business): TechCrunch headline only, not opened. Importance 1.

## Doğrulayıcı için notlar
- **#3 C-22:** Royal Assent tarihi (16 Aralık) ve "Statutes of Canada 2026, c. 34" yalnızca arama özetinden (LEGISinfo sayfası açılmadı); Public Safety Canada bülteni açıldı. "180 gün sonra yürürlük" bilgisi arama özetinde; bültende yürürlük tarihi yok → yazıda kullanılmamalı ya da LEGISinfo/yasa metninden doğrulanmalı. HN gönderisindeki "yargı onayı yok, gizlice uygulanabilir" ifadeleri CCLA görüşü; resmî bülten abonelik bilgisi emri için yargı onayı olduğunu söylüyor — ikisi karıştırılmamalı. Kategori listede "policy" olmadığı için security yazıldı.
- **#5 ve #6 aynı dava:** Dava metni (riag.ri.gov/ai) ve yeminli beyanlar (Google Drive klasörü) açılmadı; ikisi de şu an yalnızca TechCrunch'a dayanıyor → 🟡. Birincil olarak Rhode Island AG sayfası denenmeli. #6'daki iddialar kişilerin iddiasıdır; "alleged" diliyle. Kişi unvanları (ör. Mia Glaese) yalnızca TechCrunch'ta.
- **#2 Titanium:** Benchmark rakamları Google'ın kendi beyanı; "100+ zero-day in 48 hours" erken test edenlerin raporu. 16 Aralık brief'indeki OpenAI GPT-6 Cyber maddesiyle bağlam kurulabilir ama "ikinci" sıralaması 02'de doğrulanmadan yazılmamalı.
- **#1 Dirty Wrap:** Tek kaynak oss-sec gönderisi (birincil). "6 büyük dağıtım" adları sayfada sayılmadı; dağıtım adları gerekiyorsa tekrar bakılmalı. NVD/MITRE kaydı kontrol edilmedi (cveawg.mitre.org/api/cve/CVE-2026-145930).
- **#10 Anthropic GTG-23003:** 15 Aralık tarihli, 36 saatlik pencerenin biraz dışında; 16 Aralık brief'inde yer almadı.
- **#11 TRM:** 16 Aralık aday listesinde "%83" rakamıyla yer almıştı ama yayımlanmadı; bu bir tekrar sayılmaz. TRM blog sayfası açılmadı; rakamlar TechCrunch'tan. Binance $6.36B soygunu ve FBI atfı ayrıca doğrulanmalı.
- **#14 Muse:** Muse Image/Video 2 duyurusunun birincil kaynağı Zuckerberg'in X gönderisi (x.com okunamıyor) → o kısım 🟡. Ember 1.1 sayfasında yayın tarihi yok.
- **#15 Cyera:** Business Wire bülteni açılmadı; tutar ve değerleme TechCrunch'tan.
- **Allstate takibi:** allstate.com/serviceupdate açıldı ama tarih, saldırı ya da yapay zekâ ifadesi içermiyor (yalnızca "hizmetlere erişilemiyor"); HN başlığındaki iddiayı desteklemiyor → aday yapılmadı.
- **Yayıncı sınırı:** TechCrunch 7 adayda link olarak geçiyor (#2, #5, #6, #11, #14, #15, yedek Tesla); #5, #6, #11, #14 (kısmen), #15 şu an yalnızca/ağırlıkla TechCrunch'a dayanıyor. Brief'te TechCrunch linki en fazla 2 maddede kullanılmalı. Google blog 2 adayda (#2, #8), Anthropic 2 adayda (#9, #10).
- **Bilim kategorisi boş:** Pencerede okunabilir birincil kaynaklı bilim haberi bulunamadı (Cuzoul de Vers / Sibirya DNA çalışması 2 Aralık tarihli, pencere dışı).
- **Deep Dive önerisi (avcının görüşü):** #1 Dirty Wrap (tek ama ayrıntılı birincil kaynak) ya da #5 + #6 dava kümesi (birincil dava metni bulunursa) ya da #3 C-22 (iki birincil kaynak + Windscribe).
- Okunan sayfalarda yapay zekâ ajanlarına yönelik talimat görülmedi. Redis ve Windscribe sayfalarındaki yönergeler insan kullanıcılara yönelik (anahtar güncelleme, ürün çağrısı).
