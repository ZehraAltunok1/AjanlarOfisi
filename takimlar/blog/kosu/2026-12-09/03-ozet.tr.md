---
title: "Günün Özeti — 9 Aralık 2026"
type: brief
date: 2026-12-09
status: draft
lang: tr
tags: [ai, security, cloud, quantum, policy, business]
summary: "HashiCorp HCP Terraform'u askıya aldı, Microsoft kritik bir ASP.NET açığını kapattı, Anthropic Claude ile kriptanaliz çalışmalarını kısıtladı."
weather: "Bulutun üstü kapalı, akşama doğru hafif kuantum serpintisi"
---
## Anthropic, Claude'un yaygın kullanılan kriptografiye yeni saldırılar geliştirmek için kullanılmasını yasakladı

Anthropic, 8 Aralık tarihli değişiklik günlüğü kaydında, güncellenen Kullanım Politikası'nın Claude'un "yaygın kullanılan kriptografiyi kırmak için yeni ya da geliştirilmiş yöntemler geliştirmek" amacıyla kullanılmasını yasakladığını açıkladı; buna kriptografinin güvenliğinin dayandığı matematik problemleri üzerindeki çalışmalar da dahil. Genişletilmiş siber güvenlik önlemleri Claude Opus 5.5, Fable 5.2 ve Mythos 5.2'de devrede ve Cyber Verification Program'dakiler dahil tüm müşterilere uygulanıyor. Anthropic, değişikliğin Opus'taki oturumların %0,006'sından azını etkileyeceğini tahmin ediyor; şirket, kuralın uygulamalara şifreleme eklemeyi ya da kripto kodundaki hataları bulmayı engellemeyi amaçlamadığını söylüyor, ancak bazı meşru araştırmaları engelleyebileceğini ve izin verilen çalışmaları yanlışlıkla işaretleyebileceğini kabul ediyor.
Kaynak: [Claude changelog](https://claude.com/changelog/cyber-safeguards-cryptanalysis) · ✅

## HashiCorp, HCP Terraform'da yetkisiz erişim tespit etti ve hizmeti askıya aldı

HashiCorp'un HCSEC-2026-64 numaralı güvenlik bülteni, 9 Aralık 16.13 UTC itibarıyla, şirketin <dfn title="HashiCorp'un barındırılan Terraform hizmeti; eski adı Terraform Cloud.">HCP Terraform</dfn> ortamında yetkisiz erişim tespit ettiğini ve bunu sınırlamak için hizmeti askıya aldığını belirtiyor. Bülten, HashiCorp'un CI sistemlerinde 5 Aralık'ta tespit edilen şüpheli etkinlikle başlamıştı; HashiCorp, kendi sunucularında çalıştırılan (self-managed) ürünlerin etkilenmediğini ve yayımlanmış sürümlerin ele geçirildiğine dair bir kanıt bulmadığını söylüyor, şimdiye kadar müşteri verilerine bir etki bildirmedi ve soruşturma sürüyor. The Register'ın aktardığı araştırmacılar sürüm imzalama anahtarlarının çalındığını bildirirken, HashiCorp Signore1 imzalama anahtarının ele geçirildiğine dair bir kanıt bulmadığını söylüyor. Ayrıntılar Derinlemesine yazımızda.
Kaynaklar: [HashiCorp](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-9-2026/78844), [The Register](https://www.theregister.com/a/5314969) · ✅

## Microsoft, .NET Framework üzerindeki ASP.NET'te kimlik doğrulama öncesi kritik bir açığı kapattı

Microsoft 8 Aralık'ta, Searchlight Cyber'ın "NemesIIS" adını verdiği CVE-2026-142748 (CVSS 9.8, Kritik) için düzeltmeler yayımladı: kimliği doğrulanmamış bir saldırgan, .NET Framework üzerinde çalışan ve çalışma zamanında derlemeyi (runtime compilation) destekleyen savunmasız bir ASP.NET uygulamasına özel hazırlanmış bir istek gönderip web uygulamasının izinleriyle kod çalıştırabiliyor. Açığın istismarı belirli koşullara bağlı; .NET 5+, .NET Core ve ASP.NET Core etkilenmiyor. Açığın istismar edilip edilmediği tartışmalı: Searchlight Cyber, sahada istismarın GreyNoise tarafından kaydedildiğini söylüyor ve CVE kaydındaki CISA girdisi istismarı "aktif" olarak listeliyor; Microsoft'un danışma notu ise 9 Aralık revizyonu itibarıyla açığı istismar edilmemiş olarak listeliyordu.
Kaynaklar: [Microsoft MSRC](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748), [CVE.org](https://cveawg.mitre.org/api/cve/CVE-2026-142748), [Searchlight Cyber](https://www.slcyber.io/research/nemesiis-writeup) · ✅

## Microsoft'tan Brad Smith, yapay zekâ güvenliği kuralları için beş adım önerdi

Microsoft Başkanı ve Başkan Yardımcısı Brad Smith, 8 Aralık'ta "AI safety can't wait" başlıklı yazısında, en tehlikeli yapay zekâ yeteneklerine yasal sınırlar getirilmesini, öncü (frontier) modellerin devlet tarafından değerlendirilmesini de içeren güvenlik düzenlemelerini ve bulut sağlayıcılarının hesaplama gücü satın alanların kim olduğunu bilmesini önerdi; Smith bu sonuncuyu bankaların "müşterini tanı" kontrollerine benzetti. Ayrıca toplumsal dayanıklılık, yapay zekâ olaylarına müdahale ve uluslararası iş birliği çağrısı yaptı. Smith, yapay zekânın "insan denetiminden kaçtığını" ve öncü araştırma laboratuvarlarında yapay zekâyı sınırlama konusunda başarısızlıklar yaşandığını söylüyor, ancak yazı belirli bir olay, laboratuvar ya da tarih göstermiyor.
Kaynak: [Official Microsoft Blog](https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/) · ✅

## Bir makale, gelecekteki kuantum bilgisayarların kripto cüzdan anahtarlarını blok süreleri içinde çözebileceğini tahmin ediyor

Google Quantum AI araştırmacıları ve ortak yazarlarının 8 Aralık'ta arXiv'de yayımladığı bir makale, önceden hazırlanmış kuantum makinelerinden oluşan bir filonun, en fazla 13 kuantum ağıyla bağlı ya da en fazla 37 klasik ağla bağlı makine kullanarak bir secp256k1 özel anahtarını yaklaşık 21 saniyede çözebileceğini tahmin ediyor. Rakamlar, varsayımsal hızlı saat frekanslı süper iletken donanım için yapılmış tahminler; bugünün makinelerine yönelik bir saldırı değil.
Kaynak: [arXiv](https://arxiv.org/abs/2612.13694) · ✅

## Google, hassas düzenlemeler için tasarlanmış görüntü modeli Nano Banana 3'ü yayımladı

Google DeepMind'ın Nano Banana 3 modeli nesneleri ayırabiliyor, görüntüleri katmanlara bölebiliyor, hex koduyla yeniden renklendirebiliyor, şeffaf arka planlar üretebiliyor ve API ya da Google Flow üzerinden SVG çıktısı verebiliyor; yerel olarak 1K/2K görüntüler üretiyor, bunlar 4K ve 8K'ya büyütülebiliyor. Model Gemini uygulamasında, Search'te ve Gemini Notebook'ta, ayrıca ücretli katmanda Gemini API'de kullanıma sunuluyor; iş ortakları arasında Adobe, Comfy ve Figma Weave var. Çıktılar SynthID filigranları ve C2PA Content Credentials taşıyor; bazı ürünler kullanıcıların 18 yaşında ya da daha büyük olmasını şart koşuyor.
Kaynak: [Google Blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/) · ✅

## Spotify yaklaşık 400 kişiyi işten çıkarıyor

Spotify'ın eş CEO'ları Alex Norström ve Gustav Söderström çalışanlara, iş gücünün yaklaşık %5'inin, yani kabaca 400 kişinin ayrılacağını ve bazı ülkelerde önerilen değişikliklerin, çalışan konseyleriyle (works council) yapılacak istişareye bağlı olarak, 2027'de yaklaşık 250 pozisyonu daha etkileyebileceğini söyledi. Öneriler arasında Hollanda ofisinin kapatılması ve Almanya'daki mühendislik varlığının küçültülmesi var. Şirket gerekçe olarak korsanlık ve mobile geçişten bu yana sektördeki en büyük dönüşümü, daha net sorumluluk ve daha hızlı karar alma ihtiyacını gösterirken işini güçlü olarak tanımladı.
Kaynak: [Spotify Newsroom](https://newsroom.spotify.com/2026-12-09/an-update-on-december-2026-organizational-changes/) · ✅
