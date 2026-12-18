# Candidates — 2026-12-18
Pages read: 23

> Window: ~36 hours (17 December 00:00 – 18 December 14:30, Europe/Istanbul). Last published brief: 16 December; the 17 December run is still awaiting approval, so its topics (Dirty Wrap, Gemini Titanium, Redis, AG lawsuits, TRM/North Korea, Micron–Apple, PgBouncer, Canada C-22) are treated as covered and not repeated.
> Page count = fetched pages (23; 1 failed: pi.website HTTP 429). Web searches (2) are not counted as pages.

## 1. Mistral releases Mistral 5 Nano and Flash as open-weight previews, built with NVIDIA
- What: Mistral announced two preview models on 17 December: Mistral 5 Nano (95B total / 7B active parameters, sized for a single NVIDIA Hopper GPU) and Mistral 5 Flash (422B total / 24B active). They were pre-trained jointly with NVIDIA's Nemotron team and released under a modified-MIT "Mistral Ecosystem Open-Weight 5" licence that restricts model hosters and large companies earning substantial revenue from them.
- Why it matters: A European lab is releasing large open-weight models aimed at the space Mistral says is led by Chinese open models; all benchmark figures (e.g. Flash 40.4 on the Artificial Analysis Intelligence Index) are vendor-reported.
- Category: open-source
- Sources: [Mistral AI](https://mistral.ai/news/mistral-5/), [TechCrunch](https://techcrunch.com/2026/12/17/mistral-takes-aim-at-chinas-open-ai-dominance-with-two-new-models/) (not read)
- Published: 2026-12-17
- Importance: 5

## 2. Anthropic publishes "Claude Conjectures", a catalogue of AI-generated biology hypotheses, with up to $100 million in grants
- What: Anthropic says Claude agents searched public genomics and protein-structure data, produced tens of thousands of candidate findings, and that "several hundred", refined by human scientists, are now in an open catalogue (e.g. alternative genetic codes, a possible new family of shark olfactory receptors). The page says they are evidence-backed but not experimentally confirmed; Anthropic's lab reports preliminary evidence for four. Grants: $120,000 cash plus $100,000 in Claude credits per accepted academic/nonprofit project, up to $100 million in total.
- Why it matters: It is a large public test of whether AI-generated scientific hypotheses hold up once outside labs check them.
- Category: science
- Sources: [Anthropic](https://www.anthropic.com/conjectures)
- Published: 2026-12-17 (page updated 2026-12-18 to clarify grant amounts)
- Importance: 4

## 3. Paper: AI agents produce machine-checked security proofs for libsignal's compiled Arm code
- What: An arXiv paper (submitted 16 December) introduces "AlphaProof Code", where humans and AI agents write specifications in the Lean proof assistant and agents write the proofs. The authors say they verified key security properties of the compiled machine code of libsignal, using about 4.0 million lines of Lean proofs over ~15,000 lines of human-vetted specifications, and call these the first security proofs for unmodified compiled code of a widely deployed crypto implementation.
- Why it matters: Formal verification at this scale has usually been too expensive for real-world software; AI-written proofs could change that.
- Category: science
- Sources: [arXiv 2612.26424](https://arxiv.org/abs/2612.26424)
- Published: 2026-12-16 (v1; on HN and Lobsters 17–18 December)
- Importance: 4

## 4. Critical Keycloak flaw lets a brokered login take over any local account, including realm admins (CVE-2026-127227)
- What: Red Hat describes a flaw in Keycloak's identity-broker login flow: a remote attacker with a valid brokered account can switch the session's user and log in as any local user, including realm administrators, without the victim's password or MFA. Red Hat rates it CVSS 9.6 (Critical); affected products include Red Hat Build of Keycloak and Red Hat Single Sign-On with external identity brokering.
- Why it matters: Keycloak is a widely used open-source identity server; the flaw skips MFA, so the fix is to patch.
- Category: security
- Sources: [Red Hat CVE page](https://access.redhat.com/security/cve/CVE-2026-127227), [Red Hat advisory RHSA-2026:115617](https://access.redhat.com/errata/RHSA-2026:115617) (not read)
- Published: CVE reportedly published 2026-12-15 alongside Keycloak 26.8.3 (search summary only); HN front page 17–18 December
- Importance: 4

## 5. 1Password publishes technical analysis of its November breach: stolen GitHub token, malicious release, user-table data exported
- What: 1Password says that between 17 and 26 November an attacker used a GitHub token stolen after a developer ran a fake recruiter "coding challenge", pushed malicious code that its release process deployed to a backend service, and exported rows from two US-environment tables (names, email addresses, SRP verifiers and salts, some invitation/recovery tokens; plus file metadata). It says no vault data was accessed and lists fixes such as protected release tags and per-job CI credentials.
- Why it matters: A detailed supply-chain post-mortem from a password manager, showing how one developer laptop led to a production deploy.
- Category: security
- Sources: [1Password blog](https://1password.com/blog/security-incident-technical-analysis-nov-2026)
- Published: 2026-12-17
- Importance: 4

## 6. Researchers show a web page can read 1Password autofill data by measuring the suggestion menu; email leak remains on by default
- What: Terra Security says a malicious page could infer a user's name, email addresses and the first and last four card digits from the 1Password browser extension's autofill menu, by typing guesses and measuring the menu's height. 1Password fixed the card (8.12.48.25) and name (8.12.50.20) leaks; for emails it added a setting that is on by default and, per the researchers, said it accepts the residual exposure.
- Why it matters: Shows that password-manager autofill UI can leak data without a click; users can turn the email suggestions setting off.
- Category: security
- Sources: [Terra Security](https://www.terra.security/blog/1leak-1password-autofill-leak)
- Published: 2026-12-17
- Importance: 3

## 7. macOS securityd handed the System keychain master key to any local process; fixed in macOS 27.3
- What: Researcher Nicolas Seriot reports that a legacy CSSM API call let any local process, including non-admin and sandboxed ones, obtain the System keychain master key from securityd without a prompt, allowing offline decryption of items like Wi-Fi/VPN passwords and MDM tokens. He lists macOS 15.7.4 through 27.3 beta 2 as affected; reported 6 August, fixed and credited in macOS 27.3 on 14 December (no CVE given on the page).
- Why it matters: The System keychain holds machine-wide secrets on managed Macs; admins should confirm the update.
- Category: security
- Sources: [seriot.ch](https://seriot.ch/security/macos_securityd_system.html)
- Published: page undated; posted to Lobsters 2026-12-17; fix date 2026-12-14
- Importance: 3

## 8. Follow-up: PHP ships the announced security releases (8.2.37, 8.3.38, 8.4.29, 8.5.14, 8.6.1)
- What: The PHP project released PHP 8.2.37, 8.3.38, 8.4.29, 8.5.14 and 8.6.1 as security releases on 17 December and encouraged all 8.2–8.6 users to upgrade. The 16 December pre-announcement had rated the highest severity CRITICAL, needing non-default or uncommon setups. No CVEs are named on the news page.
- Why it matters: Follow-up to the 17 December candidate list (scheduled release); it has now shipped with version numbers.
- Category: software
- Sources: [php.net news archive](https://www.php.net/archive/2026.php)
- Published: 2026-12-17
- Importance: 3

## 9. Go hardens its defaults against quantum attacks: ML-DSA checksum signatures and P-384-first TLS key shares
- What: A Go blog post by Filippo Valsorda and Neal Patel, responding to a 2 December NSA advisory, says that from Go 1.26.12/1.27.5 (released 8 December) and 1.28 the module checksum database is also verified with an ML-DSA-44 signature, and TLS 1.3 clients send only X25519MLKEM768 and P-384 key shares. It also lists new opt-in policies (`tlskex=no256ecc`, `tlskex=pq`) and says major browsers plan to stop trusting P-256 CAs by 15 March 2027.
- Why it matters: Shows a major language toolchain changing crypto defaults now, with concrete knobs for developers.
- Category: software
- Sources: [The Go Blog](https://go.dev/blog/go-256ecc-pqc)
- Published: 2026-12-17
- Importance: 4

## 10. Magnolia: a free, ACME-based post-quantum certificate authority planned in Europe
- What: Geomys announced Magnolia, a CA operated from Rome that will issue free Merkle Tree Certificates (a post-quantum-friendly X.509 format; ~2,300 bytes vs ~13.3 kB for an ML-DSA-44 chain with CT, per the post) via ACME. It is in development with no general-availability date and plans to apply to Chrome's Quantum Resistant Root Program; it is not yet trusted by browsers.
- Why it matters: A Let's-Encrypt-style option for post-quantum web certificates, outside the US.
- Category: security
- Sources: [Magnolia blog](https://blog.magnolia-ca.eu/hello/)
- Published: 2026-12-17
- Importance: 3

## 11. Thinking Machines opens a limited preview of Inkling Interaction, a real-time voice and video model
- What: Thinking Machines Lab released Inkling Interaction, a ~410B-parameter (~11.6B active) model that listens, watches and speaks at the same time and runs background agent tasks. A free US playground (18+, 15 sessions a day, up to 6 minutes each) is open; the developer API is in preview with a waitlist. The company reports 86.9 on Artificial Analysis' Speech to Speech Index.
- Why it matters: First public product from the high-profile lab, about seven months after its first demo.
- Category: ai
- Sources: [Thinking Machines](https://thinkingmachines.ai/news/inkling-interaction/), [TechCrunch](https://techcrunch.com/2026/12/17/thinking-machines-launches-its-real-time-ai-model-in-limited-preview-about-seven-months-after-first-showing-it/)
- Published: 2026-12-17
- Importance: 4

## 12. Follow-up (Nvidia chip smuggling): Lutnick says chips smuggled into China will have to be "bricked"; senators call Nvidia's board to testify
- What: At a Senate Banking Committee hearing on 17 December, Commerce Secretary Howard Lutnick said a rule being drafted would require chipmakers to build location checks into export-restricted chips that disable them in China, expected "over the next month", per TechCrunch. Separately, TechCrunch reports that committee chair Tim Scott and ranking member Elizabeth Warren asked Nvidia chairman Harvey Jones and three board members to testify publicly in January, with subpoenas if they decline.
- Why it matters: Follow-up to earlier Megaspeed / Nvidia export coverage (7 and 14 December); a kill-switch requirement would be a major change for chipmakers.
- Category: hardware
- Sources: [TechCrunch – Lutnick](https://techcrunch.com/2026/12/17/lutnick-says-he-will-require-tech-to-brick-chips-and-gpus-smuggled-into-china/), [TechCrunch – Nvidia board](https://techcrunch.com/2026/12/17/nvidias-board-told-to-testify-publicly-about-chip-smuggling-next-year/)
- Published: 2026-12-17
- Importance: 4

## 13. Mercor says some customers paused projects after a security incident
- What: According to TechCrunch, Mercor CEO Brendan Foody said on X that an incident affected "limited parts" of its infrastructure, was contained within 24 hours, and that a few customers temporarily paused a small subset of projects. Forbes earlier reported Google and Anthropic paused work; Mercor did not say what data, if any, was taken.
- Why it matters: Mercor supplies training-data work to major AI labs, so a breach there touches several of them.
- Category: business
- Sources: [TechCrunch](https://techcrunch.com/2026/12/17/mercor-acknowledges-customers-paused-projects-after-security-incident/), [Forbes – Anthropic pauses](https://www.forbes.com/sites/richardnieva/2026/12/16/mercor-anthropic/) (not read)
- Published: 2026-12-17
- Importance: 3

## 14. Signed-out Google Search users asked to sign in to see results past position 30
- What: Search Engine Roundtable reports that signed-out desktop users get a "sign in" prompt when moving to page four of Google results, and that SEO rank-tracking vendors (Accuranker, Semrush, SerpApi and others) report reduced data beyond position 30. Google has not commented in the article.
- Why it matters: Affects SEO tools, scrapers and researchers who rely on deep result pages.
- Category: business
- Sources: [Search Engine Roundtable](https://www.seroundtable.com/google-search-login-30-results-42783.html)
- Published: 2026-12-16 (updated 2026-12-17)
- Importance: 2

## 15. OpenCode 2.6 drops Electron for its own Rust-based runtime, Rune
- What: OpenCode's v2.6.0 changelog says the desktop app and web UI now run on Rune instead of Electron, with "zero Chromium at launch", installers up to 40% smaller and memory use as low as 40 MB CPU / 90 MB GPU in Task Manager; GUI plugins must move to a new runtime.
- Why it matters: A popular AI coding tool leaving Electron is a notable data point for desktop-app tooling.
- Category: software
- Sources: [OpenCode changelog](https://opencode.ai/changelog/v2.6.0)
- Published: 2026-12-17
- Importance: 2

## Reserve (if fewer than 5 verify)
- **NoModem** — open-source (AGPL-3.0) project runs LTE on a ~$5 ESP32-S3 by using its Wi-Fi radio as a software-defined radio, with a SoftSIM profile; transmit is off by default and for test labs only. [GitHub](https://github.com/jonathanmuller/NoModem). No date on the page (HN front page ~18 Dec). Category: hardware. Importance: 2.

## Doğrulayıcı için notlar
- **#4 Keycloak:** Red Hat CVE sayfası açıldı (açıklama, 9.6, etkilenen ürünler) ama sabitlenmiş sürüm ve yayın tarihi göstermiyor. "15 Aralık, Keycloak 26.8.3" yalnızca arama özetinden (ikincil yazılar) → keycloak.org sürüm notu ya da GitHub advisory ile doğrulanmalı. RHSA-2026:115617 açılmadı. NVD "N/A".
- **#5 ve #6 ikisi de 1Password:** farklı olaylar (#5 Kasım ihlali, #6 autofill sızıntısı); karıştırılmamalı. #6'da 1Password'ün "residual exposure" ifadesi araştırmacıların aktarımı; 1Password'ün kendi açıklaması açılmadı.
- **#7 macOS:** Sayfada yayın tarihi yok; Apple güvenlik notları (support.apple.com) açılmadı → "macOS 27.3'te düzeltildi, araştırmacıya teşekkür" Apple sayfasından doğrulanmalı. CVE yok.
- **#3 AlphaProof Code:** Yazar kurumları arXiv özet sayfasında görünmüyor (Google DeepMind olduğu tahmin edilebilir ama doğrulanmadı) → arxiv.org/html/2612.26424v1 ilk sayfasından kontrol edilmeli. Bulunan hata bilgisi özette yok.
- **#12 Lutnick + Nvidia kurulu:** İkisi de yalnızca TechCrunch; duruşma kaydı ve senatörlerin mektubu linklenmemiş → 🟡 adayı (banking.senate.gov daha önce 403 vermişti). Lutnick alıntıları TechCrunch'tan.
- **#13 Mercor:** Birincil kaynak Foody'nin X gönderisi (x.com okunamıyor) → 🟡. Google/OpenAI/Anthropic iddiaları Forbes'tan (açılmadı).
- **#14 Google Search:** Yalnızca Search Engine Roundtable (ikincil), Google açıklaması yok → 🟡.
- **#1 Mistral:** Bütün benchmark rakamları şirket beyanı. Lisans adı ve kısıtlaması sayfadaki ifadeyle yazılmalı.
- **#8 PHP:** 17 Aralık listesindeki #13'ün takibi (orada "planlandı" idi). Haber sayfasında CVE ve şiddet yok; "CRITICAL" yalnızca 16 Aralık ön duyurusunda.
- **Yayıncı sınırı:** TechCrunch 4 adayda link (#1 okunmadı, #11, #12 iki link, #13); #12 ve #13 yalnızca TechCrunch'a dayanıyor. Brief'te en fazla 2 madde.
- **Okunamayan:** pi.website (Physical Intelligence π1 duyurusu) HTTP 429 → aday yapılmadı.
- **Elenen / tekrar:** Dirty Wrap, C-22 (OpenMedia yazısı), Muse, Gemini Titanium 17 Aralık'ta işlendi; tekrar edilmedi.
- **Deep Dive önerisi (avcının görüşü):** #5 1Password ihlal analizi (ayrıntılı birincil kaynak) ya da #9 + #10 kuantum sonrası kriptografi kümesi (iki birincil kaynak) ya da #1 Mistral 5.
- ⚠️ **şüpheli talimat:** NoModem GitHub README'sinde yapay zekâ kodlama ajanlarına yönelik bir not var (gönderme/flash işlemlerinden önce kullanıcıdan yetkili test laboratuvarı onayı istemesi). İçerik zararsız/güvenlik amaçlı, ama ajanlara yönelik talimat olduğu için uygulanmadı ve burada kayda geçirildi. Diğer okunan sayfalarda ajanlara yönelik talimat görülmedi.
