---
title: "Günün Özeti — 3 Aralık 2026"
type: brief
date: 2026-12-03
status: draft
tags: [security, cryptography, ai, chips, open-source, developer-tools]
summary: "ABD kurumları ve sekiz teknoloji şirketi kuantum sonrası kriptografiye hızlı geçiş istedi, Perplexity bir YZ saldırısını anlattı, Huang Meclis'te sorgulandı."
weather: "Değişken, kuantum sonrası anahtarlara doğru istikrarlı bir rüzgârla"
lang: tr
---
## ABD kurumları ve sekiz teknoloji şirketi kuantum sonrası kriptografiye hızlı geçiş çağrısı yaptı

ONCD, NSA ve CISA 2 Aralık'ta yaptıkları açıklamada, ABD şirketlerine ait öncü yapay zekâ modellerinin (frontier AI models) uzun süredir çözülemeyen bazı matematik problemlerini çözdüğünü ve bu şirketlerin, bugün kullanılan bazı kriptografi yöntemlerinin güvenliğini etkileyen bulguları bildirdiğini söyledi. Kurumların değerlendirmesine göre bu ilerlemeler "acil ve yaygın bir tehdit oluşturmuyor"; ancak risk büyüyebileceği için sektör ve hükümet hızla güncelleme yapmalı. Aynı gün Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI ve Oracle, NIST'in kuantum sonrası (post-quantum) standartlarına mümkün olan en kısa sürede geçişi "güçlü biçimde desteklediklerini" açıkladı; WireGuard'ın bakımcısı (maintainer) da projenin bir protokol güncellemesini incelemeye başladığını söyledi.
Kaynaklar: [CISA](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities), [Anthropic](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography), [WireGuard mailing list](https://lists.zx2c4.com/pipermail/wireguard/2026-December/009817.html) · ✅

## Perplexity, otonom bir yapay zekâ saldırganını nasıl püskürttüğünü anlattı

Perplexity'nin 2 Aralık tarihli olay sonrası değerlendirmesi (postmortem), 24 Ekim–8 Kasım arasında süren ve açık kaynaklı bir ajan çatısı (agent harness) olan Cairn'i kullanarak, Amazon Bedrock üzerinden iki öncü modeli çağırabilecek bulut kimlik bilgilerini arayan bir kampanyayı anlatıyor. Perplexity'ye göre saldırgan şirketin iç hizmetlerinin, özel müşteri verilerinin ya da platform sırlarının hiçbirine ulaşamadı; şirket yalnızca 2 Kasım'da 13 dakikada yaklaşık 48.000 istek saydı. Bu süreçte iki başka şirket ele geçirildi, ancak Perplexity'ye göre üç kampanyanın hiçbiri Bedrock'a ulaşamadı; Perplexity, saldırganın açıkta kalan sunucusunu bulduktan sonra diğer hedefleri bilgilendirdi.
Kaynak: [Perplexity](https://www.perplexity.ai/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker) · ✅

## Jensen Huang'ın Meclis görüşmesi: Megaspeed ayrıntılarını hatırlamadı

Temsilciler Meclisi Dış İlişkiler Komitesi'nin (House Foreign Affairs Committee) 1 Aralık tarihli özetine göre Jensen Huang, Nvidia'nın Megaspeed ile ilişkilerine dair çip sayıları, durum tespiti (due diligence) ve satışların neden durduğu gibi temel bilgileri hatırlayamadı. Huang, çip kaçakçılığı yapıldığına dair haberleri gördüğünü kabul etti, bunu "karmaşık bir sorun" olarak nitelendirdi ve 2025'te yaptığı, yönlendirmeye (diversion) dair "hiçbir kanıt" olmadığı yönündeki açıklamasının arkasında durup durmadığını söylemeyi reddederek Nvidia'nın uyum prosedürlerini işaret etti. Genel Hukuk Müşaviri (General Counsel) Tim Teter'in ertesi gün tutanaklı bir görüşmeye (transcribed interview) katılması planlanıyordu.
Kaynak: [House Foreign Affairs Committee](https://foreignaffairs.house.gov/news/press-releases/top-five-takeaways-from-jensen-huang-s-transcribed-interview-with-the-house-foreign-affairs-committee) · ✅

## Jeff Dean'in Discovery Loop'u 1,2 milyar dolarlık tohum yatırımı aldı

Ağustosta kurulan ve Jeff Dean'in kurucu ortak ve CEO olduğu Discovery Loop, Radical Ventures ve Khosla Ventures liderliğinde 1,2 milyar dolarlık bir tohum yatırım turu (seed round) açıkladı. Tura Lightspeed, Kleiner Perkins, Doerr Capital, Alphabet ve 200'den fazla bireysel yatırımcı da katıldı. Şirket 43 kişilik bir kamu yararı şirketi (public benefit corporation) ve henüz bir ürün açıklamadı.
Kaynak: [Discovery Loop](https://www.discoveryloop.com/blog/our-seed-round/) · ✅

## GitHub Actions, etkilenen herkese açık depolarda `pull_request_target`'ı artık varsayılan olarak engelliyor

2 Aralık'tan bu yana GitHub Free, Team ve Enterprise Cloud'daki etkilenen herkese açık depolarda `pull_request_target` iş akışları, yalnızca bir Actions olay politikası bunlara açıkça izin veriyorsa çalışıyor; özel ve dahili (internal) depolar bu değişiklikten etkilenmiyor. Bu iş akışları, sırlara erişimi olan temel deponun bağlamında çalıştığı için güvenilmeyen bir çatallamadan (fork) gelen kod bu sırları sızdırabilir. GitHub değişikliği ilk olarak 2 Kasım'da duyurmuştu; engellenen çalıştırmalar "Policy insights" altında görünüyor.
Kaynak: [GitHub Changelog](https://blog.github.com/changelog/2026-12-02-github-actions-will-block-pull-request-target-by-default-in-affected-public-repo/) · ✅

## Mastodon 5.0, listeleri Özel Akışlara dönüştürüyor ve büyük yapay zekâ tarayıcılarına karşı varsayılan bir robots.txt getiriyor

Projenin 10. yaş gününe denk gelen dönemde yayımlanan Mastodon 5.0, Listeler'in (Lists) adını Özel Akışlar (Custom Feeds) olarak değiştiriyor, yeni bir yazma alanı (composer) ve beş tema rengi ekliyor; "Bookmark"ın adını "Save Post", "Favourite"in adını ise "Like" olarak değiştiriyor. Sunucu yöneticileri için bir sunucu sağlık sayfası, isteğe bağlı (opt-in) ve yalnızca yayın yapan (broadcast-only) aktarıcılar (relays) ve büyük yapay zekâ tarayıcılarının dizinleme yapmasını engellemeye yönelik, yöneticilerin değiştirebileceği varsayılan bir robots.txt ekliyor.
Kaynak: [Mastodon blog](https://blog.joinmastodon.org/2026/12/mastodon-5.0/) · ✅

## OpenAI: İşletme kullanıcılarının öncü model istekleri yedi ayda 3,5 kat arttı

OpenAI'ın ekonomik araştırma ekibine göre, aktif ChatGPT işletme kullanıcısı başına haftalık öncü model istekleri 20 Nisan ile 22 Kasım 2026 arasında 3,5 kat artarken, tüm isteklerdeki artış 1,4 kat oldu. Mühendislik ve BT gibi teknik alanlar büyük akıl yürütme modellerini (reasoning models) daha çok kullandı. Yazının alt başlığında "üç kat" denirken metinde 3,5 kat veriliyor; veriler OpenAI'ın kendisine ait ve bağımsız olarak doğrulanmadı.
Kaynak: [OpenAI](https://openai.com/index/the-demand-for-frontier-intelligence/) · ✅
