---
title: "Günün Özeti — 18 Aralık 2026"
type: brief
date: 2026-12-18
status: draft
tags: [ai, security, open-source, chips, policy]
summary: "Mistral iki açık ağırlıklı modelin önizlemesini sundu, 1Password kasımdaki ihlalini açıkladı, Keycloak kritik bir açığı yamadı, Anthropic hibe sunuyor."
weather: "Avrupa'dan süzülen açık ağırlıklar, akşama doğru yer yer yamalar"
lang: tr
---
## Mistral, NVIDIA ile geliştirilen açık ağırlıklı modeller Mistral 5 Nano ve Flash'ın önizlemesini sundu

Mistral 17 Aralık'ta iki önizleme modeli duyurdu: tek bir NVIDIA Hopper GPU'da çalışabildiğini söylediği Mistral 5 Nano (toplam 95 milyar, aktif 7 milyar parametre) ve Mistral 5 Flash (toplam 422 milyar, aktif 24 milyar). Mistral, modellerin NVIDIA ve Nemotron Coalition ile yakın ortaklık içinde geliştirildiğini, ön eğitimin (pre-training) Mistral'in ve Nemotron'un ön eğitim ekiplerince ortaklaşa, son eğitimin (post-training) ise Mistral tarafından yapıldığını söylüyor; Mistral'e göre Flash, Artificial Analysis Intelligence Index'te 40,4, Nano ise 35,6 puan alıyor ve şirket bu sürümü, Avrupa ile ABD'yi "açık modellerin öncü cephesinde Çin'le başa baş" getiren bir adım olarak sunuyor. Modeller, Mistral Ecosystem Open-Weight 5 lisansıyla (değiştirilmiş bir MIT lisansı) <dfn title="Eğitilmiş ağırlıkları yayımlanan, böylece başkalarının indirip kendisi çalıştırabildiği bir model.">açık ağırlıklı (open-weight)</dfn>; Mistral'e göre bu lisans, model barındırıcıları ya da büyük şirketler gibi modellerden çok para kazananlar dışında ücretsiz kullanılabiliyor; test ve kıyaslama (benchmarking) yapmaya izin veriliyor.
Kaynak: [Mistral AI](https://mistral.ai/news/mistral-5/) · ✅

## 1Password, kasımdaki ihlalini sahte bir kodlama görevine bağladı

1Password'ün teknik analizine göre LinkedIn'deki sahte bir "işe alım uzmanı" bir geliştiriciye canlı bir kodlama görevi verdi ve bu görevin kötü amaçlı kodu 14 Kasım'da çalıştı; saldırgan ardından SSH üzerinden Linux çalışan bir iş cihazına ulaştı, ilk kez 17 Kasım'da kullanılan bir GitHub CLI OAuth token'ını çaldı ve yanlış yapılandırılmış bir etiket (tag) koruması sayesinde incelenmemiş bir commit'in 19 Kasım'da bir arka uç (backend) hizmetinin üretim ortamına dağıtılmasını sağladı; commit yaklaşık 24 dakika sonra geri alındı. Son erişim denemeleri 26 Kasım'da görüldü ve yalnızca ABD ortamı (1Password.com) etkilendi: bir `users` tablosundan (adlar, e-posta adresleri, SRP doğrulayıcıları ve tuz (salt) değerleri dahil, ancak her satır değil) ve dosya adı ya da içeriği bulunmayan, ID'ler ile zaman damgalarından oluşan bir `file_references` tablosundan veri okundu. 1Password, hiçbir kasa (vault) verisine erişilmediğini ya da indirilmediğini söylüyor; düzeltmeleri arasında `release/` etiketlerini yalnızca onaylı sürüm otomasyonunun oluşturabilmesi, değiştirebilmesi ya da silebilmesi ve yayımlama kimlik bilgilerinin her CI işi için ayrı verilmesi var.
Kaynak: [1Password blog](https://1password.com/blog/security-incident-technical-analysis-nov-2026) · ✅

## Kritik Keycloak açığı, aracılı bir oturum açmayla yerel hesapların ele geçirilmesine izin veriyor

Red Hat, CVE-2026-127227'yi şöyle tanımlıyor: Keycloak'un kimlik sağlayıcı aracısı (identity-provider broker) oturum açma akışı bittiğinde Keycloak, akışın bittiğini kaydediyor ama akışı hangi kullanıcının tamamladığını kaydetmiyor; böylece geçerli bir aracılı hesaba ve hedefin kullanıcı adına sahip uzaktaki bir saldırgan, kurbanın parolası ya da MFA'sı olmadan, <dfn title="Keycloak'ta kendi kullanıcılarını, ayarlarını ve oturum açma kurallarını barındıran ayrı bir alan.">alan (realm)</dfn> yöneticileri dahil herhangi bir yerel kullanıcı olarak oturum açabiliyor. Red Hat açığa 9,6 (CVSS 3.1, Kritik) puan veriyor ve bir azaltma önleminin (mitigation) ya bulunmadığını ya da kendi ölçütlerini karşılamadığını söylüyor; bu da geriye yalnızca yamayı bırakıyor. 15 Aralık'ta yayımlanan Keycloak 26.8.3 açığı düzeltiyor; sürüm notları etkilenen sürüm olarak 26.8.2'yi gösteriyor.
Kaynaklar: [Red Hat](https://access.redhat.com/security/cve/CVE-2026-127227), [Keycloak 26.8.3 release notes](https://www.keycloak.org/2026/12/keycloak-2683-released) · ✅

## Anthropic "Claude Conjectures"ı yayımladı, 100 milyon dolara kadar hibe sunuyor

Anthropic'e göre Claude ajanlarından oluşan ekipler yaklaşık iki ay boyunca kamuya açık genomik ve protein verilerini analiz etti ve "on binlerce aday keşif" üretti; Anthropic bilim insanları bunları, bir seferde sekiz harf okuyabilecek genetik kodlar ve GPR139 benzeri olası bir köpek balığı koku alma reseptörü ailesi gibi birkaç yüz varsayımdan (conjecture) oluşan açık bir kataloğa dönüştürdü. Anthropic, varsayımların kanıtla desteklendiğini ama henüz deneyle doğrulanmadığını söylüyor ve dördü için ön laboratuvar kanıtı bulunduğunu bildiriyor. Akademik ya da kâr amacı gütmeyen bir kuruma bağlı olan ve Claude Enterprise'a ya da bir Team planına erişimi bulunan araştırmacılar, 100 milyon dolara kadar bütçeli bir programdan kabul edilen proje başına 120.000 dolar nakit artı 100.000 dolarlık Claude kredisi için başvurabiliyor; sonuçlar, boş (null) sonuçlar dahil, altı ay içinde paylaşılmalı ve değerlendirme ocak ayının ilk haftasında başlıyor.
Kaynak: [Anthropic](https://www.anthropic.com/conjectures) · ✅

## Thinking Machines, Inkling Interaction için sınırlı bir önizleme açtı

Thinking Machines 17 Aralık'ta Inkling 2 ailesinin parçası olan Inkling Interaction'ı yayımladı: aynı anda dinleyen, video izleyen ve konuşan, ajan görevleri (agentic tasks) için kısa ömürlü dallar açan bir model. ABD'de 18 yaş ve üzerindeki kişilere, günde en fazla 15 oturum ve oturum başına en fazla altı dakikayla ücretsiz bir deneme alanı (playground) açık; bunun için bir ödeme yönteminin doğrulanması gerekiyor ama ücret alınmıyor; API ise küçük bir tasarım ortakları grubuyla önizlemede ve bir bekleme listesi var. Şirket, toplam yaklaşık 410 milyar ve aktif yaklaşık 11,6 milyar parametre ile Artificial Analysis Speech to Speech Index'te 86,9 puan bildiriyor.
Kaynak: [Thinking Machines](https://thinkingmachines.ai/news/inkling-interaction/) · ✅

## Araştırmacı: macOS securityd, System anahtarlığının ana anahtarını yerel süreçlere verdi

Araştırmacı Nicolas Seriot'nun bildirdiğine göre eski CSSM API'sini (`CSSM_DeriveKey`, boş kimlik bilgisiyle) çağırmak, yönetici olmayan ve korumalı alanda (sandbox) çalışan çağıranlar dahil yerel bir sürecin, `securityd`'den hiçbir onay istemi olmadan System anahtarlığının (keychain) ana anahtarını almasına olanak tanıyordu; bu da Wi-Fi ve VPN parolaları, Active Directory bağlama kimlik bilgileri ve MDM kayıt token'ları gibi öğelerin şifresinin çevrim dışı çözülmesini mümkün kılıyor. Araştırmacı, macOS 15.7.4'ten 27.3 beta 2'ye kadarki sürümleri etkilenen sürümler olarak sıralıyor ve açığın macOS 27.3'te (14 Aralık) düzeltildiğini söylüyor. Apple'ın macOS Golden Gate 27.3 güvenlik notları teşekkür bölümünde Seriot'yu anıyor, ancak bu hatayı tanımlamıyor ve hata için bir CVE listelemiyor.
Kaynaklar: [seriot.ch](https://seriot.ch/security/macos_securityd_system.html), [Apple security notes](https://support.apple.com/en-us/150143) · ✅

## TechCrunch'a göre Lutnick, kaçırılan çiplerin "tuğlaya döneceğini" söyledi

TechCrunch'a göre Ticaret Bakanı Howard Lutnick, 17 Aralık'ta Senato Bankacılık Komitesi'ndeki bir oturumda, çip üreticilerinin ihracatı kısıtlanmış çiplerin konumunu izlemekle yükümlü tutulacağını ve bu çiplerin Çin'e ulaşırsa "tuğlaya döneceğini" söyledi; kural henüz yayımlanmadı ve Lutnick kuralın önümüzdeki bir ay içinde geleceğini söyledi. TechCrunch'a göre ayrıca komite başkanı Tim Scott ve komitenin kıdemli azınlık üyesi (ranking member) Elizabeth Warren, Nvidia yönetim kurulu başkanı Harvey Jones ile yönetim kurulunun ulusal güvenlik komitesinin üç üyesinden ocak ayında kamuya açık ifade vermelerini, yönetim kurulunun diğer altı üyesinden de tutanağa geçirilecek görüşmeler yapmalarını istedi.
Kaynaklar: [TechCrunch (Lutnick)](https://techcrunch.com/2026/12/17/lutnick-says-he-will-require-tech-to-brick-chips-and-gpus-smuggled-into-china/), [TechCrunch (Nvidia board)](https://techcrunch.com/2026/12/17/nvidias-board-told-to-testify-publicly-about-chip-smuggling-next-year/) · 🟡
