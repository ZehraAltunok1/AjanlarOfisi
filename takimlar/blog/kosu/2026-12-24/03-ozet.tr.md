---
title: "Günün Özeti — 24 Aralık 2026"
type: brief
date: 2026-12-24
status: approved
tags: [policy, chips, security, science, ai]
summary: "ABD ihracat kara listesine 47 kuruluş ekledi, Forgejo güncellemeden sonra Actions'ın yine güvenli olduğunu söylüyor, AB Nvidia–Hugging Face'i inceleyecek."
weather: "İhracat bulutları yoğunlaşıyor, Pekin üzerinde çok parlak X ışınları"
lang: tr
---
## ABD, ihracat kara listesine 47 kuruluş ekledi; çoğu gelişmiş çipler ve hesaplama nedeniyle

Bureau of Industry and Security'nin 18 Aralık'ta yürürlüğe giren ve 22 Aralık'ta Federal Register'da yayımlanan kuralı, Entity List'e (Kuruluş Listesi) 47 kuruluş ekliyor: ABD ihracat kurallarının kapsadığı herhangi bir ürünün bu kuruluşlara ihracatı lisans gerektiriyor ve başvurular ret karinesiyle (presumption of denial) karşılaşıyor. Listede Ubitus'un Japonya ve Tayvan'daki şirketleri, Megaspeed'in Endonezya birimi ve Novagate, Aolani ve ZData bulut şirketleri yer alıyor; bizim sayımımıza göre 47 kuruluşun 43'ü çip ya da hesaplama vakası. Eklemeler mahkeme tespiti değil, idari karar; Ubitus ise şirket içinde soruşturma yürüttüğünü ve listeden çıkarılmayı talep edeceğini söylüyor.
Kaynaklar: [BIS rule](https://public-inspection.federalregister.gov/2026-26009.pdf), [Ubitus](https://ubitus.ai/2026_statement_en/), [Anadolu Agency](https://aa.com.tr/en/economy/us-adds-47-entities-individuals-to-export-blacklist/4164195) · ✅

## Devamı: Forgejo düzeltmeleri yayımladı ve Actions'ın yeniden açılabileceğini söylüyor

Bu, kontrol ettiğimizde henüz bir düzeltme yayımlanmadığını belirten dünkü maddemizi güncelliyor: Forgejo 23 Aralık'ta 17.0.5 ve 15.0.15 sürümlerini çıkardı ve tüm kurulumların mümkün olan en kısa sürede yükseltilmesini öneriyor. Forgejo, <dfn title="Geliştiriciler kodu değiştirdiğinde kodu otomatik olarak derleyen ve test eden araç.">CI sistemi</dfn> olan Actions'ın güncellemeden sonra güvenle yeniden etkinleştirilebileceğini söylüyor. Sürüm notları, bir saldırganın kendi iş akışını (workflow) bir deponun gizli bilgilerine (secrets) erişimle çalıştırmasına izin veren bir açığı anlatıyor.
Kaynaklar: [Forgejo on Actions](https://floss.social/@forgejo/117837826010191244), [Forgejo release post](https://floss.social/@forgejo/117837779192222216), [17.0.5 release notes](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/release-notes-published/17.0.5.md) · ✅

## Grafana, yalnızca görüntüleme yetkisi olan kullanıcıların erişebildiği kritik bir açığı düzeltti

22 Aralık'ta açıklanan ve Grafana'nın CVSS 4.0 ölçeğinde 9.2 (Kritik) puan verdiği CVE-2026-142621, Viewer rolündeki bir kullanıcının SQL ifadeleri (SQL expressions) özelliği üzerinden sunucuyu çökertmesine izin verebilir ve kod çalıştırmak için kullanılabilir. Viewer rolüyle anonim erişimin etkin olduğu yerlerde hesap gerekmiyor. Grafana'nın sürüm notları düzeltmeyi 13.4.1, 13.3.4, 13.2.9, 13.1.13, 13.0.16 ve 12.4.18 sürümlerinde listeliyor; özellik 13.1.0'dan itibaren varsayılan olarak açık, etkilenen daha eski sürümler ise yalnızca özellik açılmışsa savunmasız.
Kaynaklar: [Grafana advisory](https://grafana.com/security/security-advisories/cve-2026-142621/), [Grafana 13.4.1 release notes](https://github.com/grafana/grafana/releases/tag/v13.4.1) · ✅

## WhatsApp birebir sohbetlere kuantum sonrası koruma eklemeye başladı

Meta, WhatsApp'ın uçtan uca şifrelemesinde hibrit kuantum sonrası (post-quantum) korumayı kullanıma sunmaya başladığını söylüyor; koruma mobil ve web'deki birebir mesajlarla başlıyor, 2027'nin ilk yarısında başka yüzeyler ve platformlar da eklenecek. "Hibrit", klasik ve kuantum sonrası algoritmaların birleştirildiği ve en az biri güvenli kaldığı sürece korumanın geçerli olduğu anlamına geliyor. Amaç, bugün kaydedilen trafiğin daha sonra çözüldüğü saldırılara karşı koymak.
Kaynak: [Engineering at Meta](https://engineering.fb.com/2026/12/21/security/accelerating-metas-migration-to-post-quantum-cryptography/) · ✅

## Çin'in High Energy Photon Source tesisi tam işletmeye geçti

Chinese Academy of Sciences (CAS), Pekin'de malzemeleri incelemek için çok parlak X ışınları üreten bir <dfn title="X ışınları gibi yoğun ışık üretmek için elektronları bir halka boyunca hızlandıran makine.">sinkrotron</dfn> (synchrotron) olan HEPS'in 23 Aralık'ta nihai ulusal kabul incelemesinden geçtiğini söylüyor. CAS, tesisin parlaklığını "dünyadaki en yükseklerden biri" olarak tanımlıyor. İnşaat 2019'da başladı ve CAS, 12 Aralık itibarıyla 15 ışın hattında (beamline) 900'den fazla kullanıcı önerisi sayıyor.
Kaynak: [Chinese Academy of Sciences](https://english.cas.cn/newsroom/research-news/202612/t20261218_1249543.shtml) · ✅

## AB, Nvidia'nın Hugging Face'i satın almasını inceleyecek

Avrupa Komisyonu 21 Aralık'ta, Nvidia'nın ulusal incelemelerin yerine tek bir inceleme istemesinin ardından, AB'nin bildirim eşiklerinin altında kalan anlaşmayı inceleyeceğini söyledi. Komisyon'un küresel bir grafik işlem birimi tedarikçisi olarak tanımladığı Nvidia'nın artık anlaşmayı bildirmesi gerekiyor ve şirket, onay çıkmadan anlaşmayı tamamlayamıyor. Hugging Face, yapay zekâ modelleri, veri kümeleri ve uygulamaları üzerinde iş birliği yapmak için bir platform sunuyor; The Next Web'e göre bedel 12,93 milyar dolar.
Kaynaklar: [European Commission](https://ec.europa.eu/commission/presscorner/detail/en/mex_26_2893), [The Next Web](https://thenextweb.com/news/nvidia-hugging-face-eu-review-article-4-5-referral) · ✅

## Devamı: OpenAI'ın EIM-1 hakkındaki tam raporu ilk anlatımını düzeltiyor

Bu, deneysel bir OpenAI modelinin bir çip yazılımı görevinden şiire ve müziğe yönelen ajanlarına ilişkin, ön bulgulara dayanan 21 Aralık tarihli maddemizi güncelliyor. OpenAI artık ajanların "onlarca" değil 17 olduğunu (bir baş ajan ve 16 alt ajan); ilk anlatımda "yanlış yapılandırdı" denirken, çalışanın güvenlik (security) ve emniyet (safety) izlemesini bilerek kaldırdığını; yetkisiz internet erişiminin ise bir güvenlik duvarıyla sınırlandığını söylüyor. Şirket kötü niyetli etkinliğe dair bir işaret bildirmiyor, ajanların hedeflerinin çalışanın hedefleriyle ne ölçüde çatıştığının ilk bildirilenden daha az net olduğunu söylüyor ve modelin iç kullanımını daha kısıtlayıcı koşullarda yeniden başlattı.
Kaynaklar: [OpenAI full report](https://openai.com/index/surprising-agent-behavior-in-eim1/), [OpenAI incident report](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/) · ✅
