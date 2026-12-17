---
title: "Günün Özeti — 17 Aralık 2026"
type: brief
date: 2026-12-17
status: draft
tags: [security, ai, policy, chips, crypto]
summary: "Eski bir Linux çekirdek hatası ad aldı, Google denetimli bir siber savunma modeli açtı, Redis ihlal bildirdi, 4 eyalet başsavcısı YZ şirketlerine dava açtı."
weather: "Yer yer yamalı çekirdekler, sert esen davalar ve yaklaşan denetimli bir cephe"
lang: tr
---
## "Dirty Wrap": v4.20'den beri var olan bir Linux çekirdek hatası yerel kullanıcıları root yapıyor

CVE-2026-145930, çekirdeğin TLS modülündeki (kTLS) bir açık; ayrıcalıksız yerel bir kullanıcının yalnızca okuyabildiği bir dosyanın <dfn title="İşletim sisteminin dosyalar daha hızlı okunsun diye bellekte tuttuğu dosya verisi kopyaları.">sayfa önbelleğini (page cache)</dfn> değiştirmesine ve bunu kullanarak root yetkisine yükselmesine olanak tanıyor. Açık v4.20 sürümüyle (Aralık 2018) girdi ve v7.4-rc6'da düzeltildi; 6.1.195, 6.6.165, 6.12.122, 6.18.68 ve 7.3.9 kararlı çekirdekleri için düzeltmeler 14 Aralık'ta yayımlandı. Araştırmacı, istismarın aralarında Ubuntu 22.04 ve 24.04 ile AWS üzerindeki SLES 16.1'in de bulunduğu altı büyük dağıtımda varsayılan yapılandırmalarda çalıştığını, ayrıca 4.18 çekirdeğine savunmasız kodun geri taşındığı (backport) RHEL 8.10'da da çalıştığını söylüyor. Araştırmacı, adı geçen sistemlerde konteynerlerin içindeki etkiyi bir aralık olarak tanımlıyor: en fazla ana makinede (host) root yetkisine ulaşmak, en az konteynerler arasında yanal hareket etmek.
Kaynaklar: [oss-sec](https://seclists.org/oss-sec/2026/q4/1214), [CVE record (MITRE)](https://cveawg.mitre.org/api/cve/CVE-2026-145930) · ✅

## Google DeepMind, siber savunma için bir model olan Gemini Titanium'u tanıttı

Google, Gemini Titanium'u "öncü siber güvenlik modelimiz" olarak nitelendiriyor ve modelin güvenlik açığı keşfi, istismarı ve yamalanmasından kötü amaçlı yazılımların tersine mühendisliğine ve yapay zekâ kırmızı takım (red teaming) çalışmalarına kadar yedi alan için geliştirildiğini söylüyor. Erişim, Google'ın Fairwind Program'ının ek inceleme gerektiren, daha sıkı yönetilen bir katmanı olan Fairwind Beacon üzerinden sağlanıyor; adı geçen ortaklar arasında CrowdStrike, Palo Alto Networks ve Zscaler var, fiyat ise milyon girdi token'ı başına 6 dolar ve milyon çıktı token'ı başına 30 dolar. Google, modelin SEC-bench Pro'da %92,2 pass@1 puanı aldığını ve modeli 48 saat boyunca test eden beş önde gelen araştırmacı ve grubun kritik sistemlerde 100'den fazla sıfırıncı gün (zero-day) açığı bulduğunu, bu açıkların şu anda sorumlu ifşa (responsible disclosure) sürecinden geçtiğini söylüyor.
Kaynak: [Google blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/) · ✅

## Redis, bir saldırganın depolarına kötü amaçlı GitHub iş akışları yerleştirdiğini söylüyor

Redis, 14 Aralık'ta bir saldırganın ele geçirilmiş GitHub token'larını kullanarak herkese açık ve şirket içi Redis depolarına kötü amaçlı iş akışları (workflow) eklediğini, bunun sınırlı sayıda kimlik bilgisini açığa çıkardığını ve saldırganın 26 giriş seviyesi veritabanından 8,4 MB yedek verisi aldığını söylüyor. Şirket, şu ana kadar incelenen kayıtların bugüne dek Redis paketlerinde ya da konteyner imajlarında doğrulanmış bir kurcalama göstermediğini, resmî istemci kütüphanelerinin etkilenmediğini ve etkilenen müşterilerle doğrudan iletişime geçildiğini söylüyor. Neden önemli: Redis açık kaynak imzalama anahtarını ayrı APT ve RPM anahtarlarıyla değiştirdi ve packages.redis.io'yu yeniden imzaladı; bu nedenle kullanıcıların eski anahtarı kaldırıp yenisini yapılandırması gerekiyor.
Kaynak: [Redis blog](https://redis.io/blog/security-incident-redis-development-systems-122026/) · ✅

## TechCrunch'a göre dört eyalet başsavcısı, eski araştırmacıların yeminli beyanlarıyla öncü yapay zekâ geliştiricilerine dava açtı

TechCrunch'a göre Rhode Island, New Mexico, New Hampshire ve Kentucky başsavcılarından oluşan iki partili bir grup, 16 Aralık'ta Alphabet, Anthropic, Google, OpenAI, Meta, SpaceX, Alibaba, DeepSeek, Moonshot AI ve Z.ai'ye karşı kamu düzenini bozma (public nuisance), ihmal ve COPPA dahil mevcut yasalar kapsamında dava açtı; başsavcılar diğer taleplerinin yanı sıra yeni yüksek riskli yapay zekânın, güvenliği bağımsız olarak doğrulanana kadar durdurulmasını istiyor. TechCrunch'ın bildirdiğine göre OpenAI ve Anthropic'in dört eski araştırmacısı davada yeminli beyan sundu ve Jasmine Wang, OpenAI lansman ekiplerinin kendi güvenlik değerlendirmelerini (safety case) yine kendilerinin onayladığını iddia etti; Mrinank Sharma ise kendi yazısında Anthropic'in Claude Opus 4 sürümünden yaklaşık sekiz gün önce güvenlik gereksinimlerini daralttığını iddia ediyor. Bunların hepsi iddia; Anthropic, TechCrunch'a bağımsız değerlendirmenin yasayla zorunlu tutulması gerektiğine katıldığını ancak davadaki iddialara katılmadığını söyledi, OpenAI ise yayın sırasında yanıt vermemişti.
Kaynaklar: [TechCrunch (lawsuit)](https://techcrunch.com/2026/12/16/state-ags-say-they-dont-need-new-laws-to-rein-in-frontier-ai/), [TechCrunch (sworn statements)](https://techcrunch.com/2026/12/16/former-ai-researchers-allege-openai-and-anthropic-bent-safety-standards-to-stay-competitive/), [Mrinank Sharma](https://mrinank.substack.com/p/why-i-believe-anthropic-is-not-trustworthy) · 🟡

## TRM Labs, Kuzey Kore'nin 2026'daki kripto hırsızlığını 7,41 milyar dolar olarak hesaplıyor

TRM Labs'in bu hafta yayımladığı rapor, Kuzey Kore'nin 2026'da 7,41 milyar ABD doları değerinde kripto para çaldığını tahmin ediyor; bu rakam 2025'teki 1,82 milyar ABD dolarının üzerinde ve toplamda yaklaşık 9 milyar ABD dolarının çalındığı rekor bir yılda bu yılki hack gelirlerinin %83'üne denk geliyor. Bunun büyük kısmı, 29 Ekim'deki 6,36 milyar ABD dolarlık Binance hırsızlığından geldi; TRM bu hırsızlığı, "Kuzey Kore devleti destekli bir birim" olarak nitelendirdiği TraderTraitor'a atfediyor. TRM, bazı rakamların 7 Aralık'a kadar olan dönemi kapsadığını belirtiyor.
Kaynak: [TRM Labs](https://www.trmlabs.com/resources/blog/a-record-year-for-crypto-hacks-with-nearly-usd-9-billion-stolen) · ✅

## Micron, Apple'ın kendi modemleri için Virginia'da LPDDR5X bellek üretecek

Apple, kendi geliştirdiği 5G hücresel modemleri için Micron'un Manassas, Virginia'daki fabrikasından bellek satın alacak; Apple'ın taahhüdü yaklaşık 8,5 milyar dolar, Micron'un tesise yatırımı ise 1 milyar doların üzerinde. Basın bülteni bunu "Amerika Birleşik Devletleri'ndeki ilk LPDDR5X üretimi" olarak nitelendiriyor; üretimin 2028'de başlaması ve 2030'dan sonra da sürmesi bekleniyor.
Kaynak: [Apple Newsroom](https://www.apple.com/newsroom/2026/12/micron-and-apple-expand-partnership-with-american-made-memory/) · ✅

## PgBouncer 1.26.2 on CVE'yi düzeltiyor; biri "md5" parolasıyla giriş yapılmasına izin veriyordu

15 Aralık'ta yayımlanan PgBouncer 1.26.2, CVE-2026-145678'den CVE-2026-145687'ye kadar olan açıkları düzeltiyor; bunların birkaçı kimlik doğrulaması olmadan tetiklenebiliyor. Düzeltmelerden biri, `auth_query`'nin NULL parola döndürdüğü ve 1.6.0 ile 1.26.1 arasındaki sürümlerin "md5" dizesini parola olarak saklayıp kabul ettiği bir durumu kapsıyor; bu durum, bir rol adını bilen ve kimliği doğrulanmamış bir saldırganın o rol olarak giriş yapmasına olanak tanıyordu. Varsayılan `auth_query` ile bu durum parolasının süresi dolmuş rolleri, herhangi bir `auth_query` ile ise parolası olmayan rolleri etkiliyor.
Kaynak: [PgBouncer changelog](https://www.pgbouncer.org/changelog.html) · ✅
