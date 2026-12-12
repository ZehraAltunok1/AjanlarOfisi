---
title: "Günün Özeti — 12 Aralık 2026"
type: brief
date: 2026-12-12
status: draft
tags: [ai, security, policy, science, open-source]
summary: "OpenAI GPT-6.3 Astra'yı çıkardı, kriptograflar iki YZ şirketinden model erişimini geri istiyor, bir araştırmacı Sony kamerada açılış arka kapısı bildirdi."
weather: "Uzun soluklu modeller, yer yer bootrom sürprizleri"
lang: tr
---
## OpenAI, "kalıcı mod" ve "Kritik" siber güvenlik derecesiyle GPT-6.3 Astra'yı yayımladı

GPT-6.3 Astra; ChatGPT ve Codex'te Plus, Pro, Business, Edu ve Enterprise kullanıcılarına, API'de ise `gpt-6.3-astra` adıyla kullanıma sunuluyor. Model yerel ses ve video anlama yeteneği ekliyor; Codex'te ve Responses API'de de modelin tek bir istek üzerinde çok daha uzun süre çalışmasını sağlayan bir "kalıcı mod" (persistent mode) getiriyor. OpenAI, modelin "saatlerce, bazen bir günden fazla" çalışabildiğini söylüyor. 11 Aralık tarihli sistem kartı, modelin siber güvenlik yeteneğini OpenAI'ın Hazırlık Çerçevesi (Preparedness Framework) kapsamında "Kritik" olarak derecelendiriyor; Artificial Analysis ise kendi endeksindeki görev başına maliyetini Claude Fable 5.2'ninkinden yaklaşık 4 kat düşük gösteriyor (6,13 dolara karşı 26,54 dolar). Ayrıntılar Deep Dive yazımızda.
Kaynaklar: [OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/), [OpenAI System Card](https://deploymentsafety.openai.com/gpt-6-3-astra), [Artificial Analysis](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence) · ✅

## Yaklaşık 160 kriptograf, Anthropic ve OpenAI'dan kripto araştırmaları için model erişimini yeniden açmalarını istiyor

11 Aralık tarihli açık bir bildiri, iki şirketten de modellerinin yaygın kullanılan kriptografiyi incelemek için kullanılmasına getirdikleri yeni kısıtlamaları geri almalarını ve araştırmacılara "kötüye kullanıma karşı dar kapsamlı güvenlik önlemleriyle" erişim vermelerini istiyor. Bildiriyi aralarında Dan Boneh, Martin Hellman, Bruce Schneier, Cynthia Dwork, Matthew Green ve Philip R. Zimmermann'ın da bulunduğu 150'den fazla araştırmacı imzaladı. İki şirketten de bir yanıt bulamadık.
Kaynak: [A Statement from Cryptography Researchers](https://cryptography-letter.ai/) · ✅

## Bir araştırmacı, Sony kameranın bootrom'unda seri açılış "arka kapısı" bildirdi

David Buchanan'ın bildirdiğine göre Sony Alpha 7 IV'ün BIONZ XR çip üstü sistemindeki (system-on-chip) ana çipin <dfn title="Bir çipe gömülü olan ve cihaz açıldığında ilk çalışan kod.">bootrom</dfn>'unda, kameranın harici aksesuar portundan erişilebilen tek telli bir seri açılış modu var; yani fiziksel erişim gerekiyor ama kameranın açılması gerekmiyor. Mod, düz metin olarak saklanan ve aynı modeldeki kameralarda ortak olan 32 bitlik bir kodla korunuyor; Buchanan bunu atlatmanın bir yolunu da buldu. Buchanan, modun en yüksek yetki düzeyinde kod çalıştırma imkânı verdiğini ve bu sayede donanım yazılımı (firmware) güncellemelerinin şifre çözme anahtarını elde ettiğini söylüyor. BIONZ XR2 çiplerinin de etkilendiğinin kendisine söylendiğini belirtiyor ama böyle bir cihazı yok; Sony'den bir yanıt ya da CVE bulamadık.
Kaynak: [David Buchanan](https://www.da.vidbuchanan.co.uk/blog/sony-backdoor.html) · ✅

## TRACE Act metni, bazı yapay zekâ modellerini indirmek için kimlik kaydı şartı getiriyor

Tasarı metnine göre Ticaret Bakanı (Commerce Secretary), platformların bir kullanıcı "kapsamdaki bir modeli" (covered model) indirmeden ya da yüklemeden önce kayıt bilgilerini toplamasını zorunlu tutacak: indirenler için ad, ülke, bağlı olunan kurum ve doğrulanmış e-posta ile telefon; yükleyenler için resmî kimlik belgesi ya da kuruluşlar için kuruluş belgeleri. Kapsamdaki modeller, bir "endişe verici yabancı kuruluş" (foreign entity of concern) tarafından geliştirilen ya da onun modellerinden türetilen, Bakan'ın belirleyeceği parametre düzeylerinin üzerindeki temel modeller, yapay zekâ ajanları veya araçlar; platformlar verileri, hesaba son erişimden en geç iki yıl sonra silmek zorunda. İkincil haberlere ve Neil MacIntyre'ın bir blog yazısına göre tasarı 9 Aralık'ta H.R. 11301 numarasıyla Temsilciler Josh Gottheimer ve John Moolenaar tarafından sunuldu; okuduğumuz taslak metinde yalnızca Gottheimer'ın adı geçiyor.
Kaynaklar: [Bill text (PDF)](https://d12t4t5x3vyizu.cloudfront.net/gottheimer.house.gov/uploads/2026/12/TRACE_Act_xml.pdf), [Neil MacIntyre](https://neilmacintyre.com/posts/trace-act/) · ✅

## Bir milyondan fazla makalenin taranması, rastgele sayı çıktısını veri olarak sunan 500 makaleyi işaretledi

Blacklight, yaygın rastgele sayı üreteçlerinden çıkan sayıları veri olarak sunan 500 yayımlanmış makale bulduğunu ve hiçbirinin Crossref'te listelenmiş bir editör notu ya da geri çekme kaydı olmadığını söylüyor; en sık geçen dergi Nature Communications. Ekip, ampirik makalelerin %1'inden fazlasının etkilenmiş olabileceğini ve bu oranın son bir yılda ikiye katlandığını tahmin ediyor; bunun, yapay zekâ araçlarının veri uydurmayı kolaylaştırıyor olabileceğine işaret ettiğini söylüyor. Ekip niyet konusunda bir iddiada bulunmuyor: bazı sayılar yer tutucu ya da belirtilmemiş simülasyonlar olabilir.
Kaynak: [Blacklight](https://blacklight.science/posts/papers-report-rng-data) · ✅

## Google, TensorFlow çalışmalarını kritik hata düzeltmeleri ve bağımlılık güncellemeleriyle sınırlıyor

Python 3.14 desteği ve `tensorflow-cuda13` paketleri ekleyen TensorFlow 2.22 ile Google, bu ve gelecek sürümlerde kaynaklarını güvenlik düzeltmelerinin yanı sıra kritik hataları düzeltmeye ve bağımlılıkları güncellemeye ayıracağını söylüyor. Yeni üretken yapay zekâ çalışmaları için Keras 3, JAX ve TorchTPU'yu, cihaz üzerinde makine öğrenimi için de TensorFlow Lite yerine LiteRT'yi öneriyor.
Kaynak: [Google Developers Blog](https://developers.googleblog.com/whats-new-in-tensorflow-222/) · ✅

## RISC-V komut seti kılavuzları ISO/IEC 26791 uluslararası standardı olarak onaylandı

ISO/IEC JTC 1, RISC-V'nin Unprivileged ve Privileged <dfn title="Komut seti mimarisi: bir işlemcinin anladığı temel komutlar kümesi.">ISA</dfn> kılavuzlarını onayladı; RISC-V International bunların ISO/IEC 26791-1 ve 26791-2 olarak "yakında yayımlanacağını" söylüyor. İki oylama da yorum gelmeden %100 oyla geçti. RISC-V International, artık uluslararası standart olarak onaylanmış tek ISA olduğunu söylüyor.
Kaynak: [RISC-V International](https://riscv.org/blog/riscv-isa-iso-iec-26791-international-standard/) · ✅
