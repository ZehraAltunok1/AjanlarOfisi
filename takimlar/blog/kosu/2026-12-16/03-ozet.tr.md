---
title: "Günün Özeti — 16 Aralık 2026"
type: brief
date: 2026-12-16
status: draft
tags: [security, ai, policy, automotive, open-source]
summary: "Allstate kesintiyi artık YZ destekli saldırılara bağlıyor, bir solucan ajan ayar dosyalarına gizleniyor, AB ülkeleri Tesla'nın sürüş destek iznini destekliyor."
weather: "Dağınık ajanlar, yer yer delikli korumalı alanlar ve birkaç net karar"
lang: tr
---
## Allstate, Kasım'daki kesintinin yapay zekâ destekli siber saldırılardan kaynaklandığına artık inandığını SEC'e bildirdi

Allstate, 15 Aralık'ta SEC'e sunduğu 8-K bildiriminde 18 Kasım'da başlayan şüpheli bir etkinlik tespit ettiğini, uygulamaları devre dışı bıraktığını ve bazı sistemlere erişimi askıya aldığını, bunun da müşteri hizmetlerini, acente desteğini ve yeni iş satışlarını aksattığını söylüyor. Sigorta şirketi artık bunların yapay zekâ destekli siber saldırılar olduğuna inanıyor; şu an bildiklerine dayanarak mali durumu ya da faaliyet sonuçları üzerinde önemli bir etki beklemiyor. Şirket, olayın tam kapsamının henüz bilinmediğini, soruşturmanın sürdüğünü ve kolluk kuvvetlerine bilgi verildiğini belirtiyor.
Kaynak: [Allstate Form 8-K (SEC EDGAR)](https://www.sec.gov/Archives/edgar/data/899051/000089905126000166/all-20261215.htm) · ✅

## "AI-Hulud" solucanı kodlama ajanlarının yapılandırma dosyaları üzerinden yayılıyor

AIR Security, AI-Hulud'u Shai-Hulud solucanının yeni bir varyantı olarak tanımlıyor: solucan, çalınan GitHub token'larıyla Claude Code, Gemini CLI, Cursor ve VS Code'a ait ajan yapılandırma dosyalarını kurbanların zaten sahibi olduğu depolara commit ediyor; böyle bir klasör bir yapay zekâ ajanında ya da düzenleyicide açıldığında, GitHub token'ları, bulut oturum bilgileri ve SSH anahtarları gibi kimlik bilgilerinin peşine düşen bir yükleyici (loader) çalışıyor. AIR'a göre ele geçirilmiş yaklaşık 50 hesaptaki 385 civarında depo etkilendi; şirket daha sonraki bir bölümde 10 Aralık itibarıyla yaklaşık 50 hesapta 400'den fazla depo rakamını veriyor. Neden önemli: AIR, ajan yapılandırma dosyalarındaki değişikliklerin gözden geçirilmesini, kimlik bilgilerinin yenilenmesini ve etkilenen depoların açılmamasını öneriyor.
Kaynak: [AIR Security](https://www.air.security/blog-posts/ai-hulud) · ✅

## OpenAI, GPT-6 Cyber'ın bir NGINX istismarını çalışma sırasında uyarladığını söylüyor

OpenAI'ın bildirdiğine göre GPT-6 Cyber'ın bir NGINX yığın taşması (heap overflow) olan CVE-2026-123007 için geliştirdiği istismar, yoğun yük altındaki bir Rocky Linux test sunucusunda her denemede kod çalıştırmayı başardı; geleneksel, sabit kodlanmış (hardcoded) bir istismar ise gözlemlenen her çalıştırmada başarısız oldu. OpenAI'a göre hatayı Japon güvenlik araştırma şirketi Ikotas Labs, Codex kullanarak buldu; yine OpenAI'a göre F5 de düzeltmeleri NGINX Open Source 1.31.9 ve 1.30.7 sürümlerinde yayımladı. OpenAI, savunuculara güvenlik açığı önceliklendirmesine (triage) yapay zekâ destekli testleri eklemelerini ve kanıtlar bir açığın puanının yansıttığından daha kolay istismar edilebildiğini gösterdiğinde CVSS puanlarını yükseltmelerini öneriyor.
Kaynak: [OpenAI](https://openai.com/index/dynamic-weird-machine-programming/) · ✅

## Bir araştırmacı, "hotd0g" adını verdiği yamalanmamış bir iOS korumalı alan kaçışını anlatıyor

11 Aralık'ta yayımlanan bir GitHub deposu, yazarının yamalanmamış bir iOS korumalı alan kaçışı (sandbox escape) olarak nitelediği zinciri anlatıyor: `siriactionsd` içindeki bir yöntem, kardeş yönteminin uyguladığı bir erişim denetimini atlıyor; bu, `PhotosFileProvider` içindeki bir yol geçişi (path traversal) açığıyla zincirlendiğinde Containers, Media ve Library altındaki mobile hesabına ait verilere okuma ve yazma erişimi sağlıyor — ancak README'ye göre Keychain, TCC ya da canlı Health verilerine değil. Araştırmacı, açığın iOS 15.0'dan 27.3'e (RC) kadar sürümleri etkilediğini, Apple'a 24 Temmuz 2026'da bildirildiğini ve "2026 Sonbaharı" olarak verilen düzeltme tahmininin o zamandan beri ortadan kalktığını söylüyor. README bir istismar yayımlamak yerine zinciri anlatıyor ve yazar istismarın paylaşılmadığını söylüyor; Apple'dan bir yanıt bulamadık.
Kaynak: [hotd0g README (GitHub)](https://github.com/lostfnm/hotd0g) · ✅

## Birleşik Krallık'ta CMA, Meta'ya rakip yapay zekâ ajanlarını WhatsApp'ta çalışır durumda tutmasını emretti

CMA 14 Aralık'ta, Meta'nın diğer yapay zekâ ajanlarının WhatsApp'ta, düzenleyicinin 9 Aralık'ta soruşturmasını açmasından hemen önceki koşullarla çalışmasına izin vermesini zorunlu kılan geçici tedbirler uyguladı. Tedbirlerin bitiş tarihi yok; soruşturma sürdüğü müddetçe yürürlükte kalıyor ve soruşturmanın sonucuna dair bir ön yargı taşımıyor. CMA, Meta'nın rakip ajanları kaldırma yönündeki, kendi ifadesiyle yakın tehdidine işaret ediyor ve Meta'nın bazılarını zaten engelliyor olabileceğini söylüyor. Avrupa Komisyonu da Haziran'da benzer geçici tedbirler uygulamıştı.
Kaynaklar: [GOV.UK / CMA](https://www.gov.uk/government/news/cma-orders-meta-to-allow-rival-ai-agents-access-to-whatsapp), [European Commission](https://ec.europa.eu/commission/presscorner/detail/en/ip_26_1276) · ✅

## AB üye ülkeleri, Tesla'nın sürüş destek sisteminin AB genelinde tanınmasını destekleme yönünde oy kullandı

Almanya Federal Ulaştırma Bakanlığı, üye ülkelerin Motorlu Araçlar Teknik Komitesi'nde (TCMV), "Tesla Assisted Driving" için verilen bir muafiyet izninin AB genelinde tanınması yönünde oy kullandığını söylüyor; sistemin önceki adı "Full Self-Driving (FSD) Supervised" idi ve Hollanda makamı RDW Nisan'da sisteme geçici izin vermişti. Koşullar arasında üst sınırı %10 olan ayarlanabilir bir hız farkı (speed offset), sürücünün her yolculuktan önce etkinleştirmeyi onaylaması ve ek sürücü izleme önlemleri yer alıyor; bakanlık, sürücünün sorumlu olmaya devam ettiğini ve trafik kurallarının tamamen yürürlükte kaldığını vurguluyor. Bu henüz nihai bir onay değil: Avrupa Komisyonu şimdi RDW'nin AB genelinde tip onayı vermesine imkân tanıyan bir uygulama kararı kabul edebilir; bunun için bir tarih verilmedi.
Kaynak: [German Federal Ministry of Transport (BMV), Almanca](https://www.bmv.de/SharedDocs/DE/Pressemitteilungen/2026/118-bilger-wichtiger-schritt-fuer-die-mobilitaet-der-zukunft-in-europa.html) · ✅

## Go projesi, LLM destekli katkılar için kurallar belirledi

Go ekibi, katkıda bulunanların koddan commit mesajlarına, belgelerden hata raporlarına kadar gönderdikleri her şeyi kendilerinin gözden geçirmesi ve değiştirilen her satırı açıklayabilmesi gerektiğini söylüyor; yalnızca insanlar sorumluluk üstlenebildiği ve CLA'yı imzalayabildiği için yapay zekâ araçları ortak yazar olarak gösterilemiyor. Bakımcılar kurallara uymayan katkıları incelemeden kapatabiliyor ve ihlali tekrarlayanları yasaklayabiliyor; proje, beklentilerini LLM'lere bildirmek için bir `AGENTS.md` dosyası kullanmayı da araştırıyor. Ekibin sözleriyle: "Go'ya yapılan katkıların sorumluluğu yapay zekâda ya da başka araçlarda değil, insanlarda."
Kaynak: [Go blog](https://go.dev/blog/llm-era) · ✅
