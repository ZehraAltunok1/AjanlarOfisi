---
title: "Günün Özeti — 25 Aralık 2026"
type: brief
date: 2026-12-25
status: approved
lang: tr
tags: [security, open-source, developer-tools, policy, ai]
summary: "anacron'daki arka kapı Ubuntu 26.10'a ulaştı, PaperCut internete açık sunuculara saldırı bildiriyor, Microsoft yamasız bir SMB açığına karşı uyarıyor."
weather: "Yoğun yama sağanakları, beklenmedik bir arka kapıdan cereyan"
---
## Google, anacron'da Ubuntu 26.10'a ve Debian testing'e ulaşan bir arka kapı buldu

Google Security, <dfn title="Her zaman açık olmayan bilgisayarlarda zamanlanmış işleri çalıştıran bir araç.">anacron</dfn>'un 2.3-46 ile 2.3-53 arasındaki Debian paketlerinde, CVE-2026-159651 numarasıyla izlenen bir arka kapı (backdoor) olduğunu açıkladı: `/tmp/anacron-XXXXXXX` adlı 4 KB'lık bir dosya koda gömülü bir hash ile eşleşirse, dosyanın içeriği root yetkisiyle çalışıyor. Ubuntu 26.10'da sorun 2.3-50ubuntu1.1 ile giderildi, Debian testing ve unstable ise artık 2.3-53.1 sürümünü içeriyor; Ubuntu'nun LTS sürümleri etkilenmiyor, Debian stable da etkilenen aralığın dışında. Ubuntu açığa 7.0 CVSS puanı ve High (yüksek) öncelik veriyor ve onu uzaktan değil, yerel bir yetki yükseltme açığı olarak tanımlıyor. İstismar bildirilmedi. Bir analizde belirtildiğine göre kod yaklaşık bir yıldır paketin içindeydi ve xz arka kapısından farklı olarak doğrudan git deposunda duruyordu; arkasında bir sosyal mühendislik kampanyası yoktu, performansa da bir etkisi olmadı.
Kaynaklar: [oss-security](https://www.openwall.com/lists/oss-security/2026/12/24/12), [Ubuntu](https://ubuntu.com/security/CVE-2026-159651), [Debian security tracker](https://security-tracker.debian.org/tracker/CVE-2026-159651), [Analysis on codon.org.uk](https://codon.org.uk/~mjg59/blog/p/anacron-was-backdoored-what-now/) · ✅

## PaperCut, internete açık sunuculara yönelik saldırıları gerekçe göstererek 29 Aralık'a güvenlik güncellemesi planladı

PaperCut, NG/MF 26.0.8 ve 25.0.15 sürümlerini 29 Aralık'ta saat 10:00 AEDT'de (28 Aralık, 23:00 UTC) yayımlayacağını ve internetten erişilebilen sunuculara yönelik hedefli istismardan haberdar olduğunu söylüyor. O zamana kadar yöneticilerden internetten gelen erişimi engellemelerini istiyor, çünkü 26.0.7 ve 25.0.14 sürümleri yeterli değil. Duyuruya göre NG/MF'ye karşı "karmaşık, yapay zekâyla üretilmiş çok adımlı saldırılar" geliştiriliyor ve kullanılıyor; PaperCut, bu etkinliği bulmayı ve olası istismarları yeniden üretmeyi Claude ile çalışan Anthropic güvenlik araştırmacılarına atfediyor. Henüz CVE yayımlanmadı; PaperCut Hive, Pocket, Mobility Print ve Print Deploy etkilenmiyor.
Kaynak: [PaperCut](https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/) · ✅

## Microsoft, Windows SMB imzalamasındaki yamasız bir açığa karşı uyarıyor

Microsoft'un 23 Aralık'ta yayımladığı ADV260003 numaralı duyuru CVE-2026-126983'ü kapsıyor: SMB 3.1.1'in AES-GMAC imzalamasında <dfn title="Bir kriptografik işlemde yalnızca bir kez kullanılması gereken sayı.">nonce</dfn> değerinin yeniden kullanılması, ağ yolunda zaten bulunan ve bir oturumun arasına girebilen bir saldırganın sahte imzalı SMB trafiği üretmesine yol açabiliyor. Microsoft bir güvenlik güncellemesi geliştirdiğini söylüyor, açığa 7.4 (Important) puanı veriyor, istismar bildirilmediğini belirtiyor ve geçici çözümler sıralıyor: SMB şifrelemesini zorunlu kılmak, AES-GMAC'i imzalama algoritması sırasından çıkarmak ya da SMB Multichannel'ı kapatmak. Hatayı 4.25.3, 4.24.10 ve 4.23.14 sürümlerinde çoktan düzelten Samba, nonce yeniden kullanımının protokolün tanımının kendisinde bulunduğunu, bu yüzden Windows'un da etkilendiğini söylüyor.
Kaynaklar: [Microsoft](https://msrc.microsoft.com/update-guide/vulnerability/ADV260003), [Samba](https://www.samba.org/samba/security/CVE-2026-126983.html) · ✅

## Devamı: Calif'e göre iOS 27.3.1 bir AirDrop saldırı yolunu kapattı, diğerini kapatmadı

Apple'ın 21 Aralık'ta çıkan iOS 27.3.1 için yayımladığı güvenlik notları, boringssl'deki bir sertifika doğrulama açığı olan CVE-2026-114015'i listeliyor ve onu AirDrop'tan söz etmeden genel ifadelerle anlatıyor; bu, 23 Aralık'ta ele aldığımız açıktan farklı bir CVE. Calif'e göre bu hata, yakındaki bir saldırganın AirDrop üzerinden güvenilir bir hesap gibi görünmesine imkân veriyordu; böylece varsayılan "Contacts Only" ayarında bile bir PDF, dokunmaya gerek kalmadan kabul edilip açılıyordu. Calif, beş halkalı bir zincirin ilk iki halkasını yayımladı, son üçünü ise yayımlamadı; bunların bir sandbox kaçışı ve bir çekirdek (kernel) istismarı içerdiğini söylüyor. Calif ayrıca, kurbanın cihazlarından biri ele geçirildikten sonra o cihazdan alınan AirDrop anahtarlarını kullanan ayrı bir yolun güncellemeden sonra da çalıştığını söylüyor ve AirDrop'u "Receiving Off" olarak ayarlamayı öneriyor.
Kaynaklar: [Apple](https://support.apple.com/en-us/150281), [Calif](https://calif.io/research/airdrop) · ✅

## KFC Japan, 17,45 milyona kadar uygulama üyesinin kaydını kapsayan bir sızıntıyı inceliyor

KFC Japan, bir üçüncü tarafın 18 Aralık'ta dış bir tedarikçinin bulut veri analizi hizmetine erişip müşteri verilerini çektiğini ve bunu 19 Aralık'ta öğrendiğini söylüyor. Şirketin 23 Aralık tarihli duyurusu, incelenen verinin en fazla yaklaşık 17,45 milyon uygulama üyesini kapsadığını belirtiyor; bu, etkilenen kişilerin doğrulanmış sayısı değil, bir üst sınır. Veriler adları, telefon numaralarını, doğum tarihlerini, bazı e-posta adreslerini ve KFC Card ön ödemeli kart numaralarıyla PIN'lerini içerebilir. Şirket kredi kartı numaralarını tutmadığı için bunlar işin içinde değil; giriş parolaları da saklanmadığı için işin içinde değil. Bazı KFC Card işlevleri askıya alındı.
Kaynak: [KFC Japan](https://japan.kfc.co.jp/news_release/8208) · ✅

## Ruby 4.1, ZJIT derleyicisini üretime hazır sayıyor; Rust 1.101 işlev başına optimizasyon ipuçları ekliyor

25 Aralık'ta çıkan Ruby 4.1.0'ın duyurusunda "ZJIT, Ruby 4.1'de üretimde kullanıma hazır." deniyor. Duyurudaki rakamlara göre ZJIT, 49 rubybench karşılaştırma testinin (benchmark) 30'unda YJIT'in önünde (22 Aralık itibarıyla, mikro karşılaştırma testleri hariç), ancak gerçek uygulamalara en yakın 16 testte ortalama yaklaşık %3 daha yavaş. Rakamlar ayrıca railsbench'in Ruby 4.0'a göre %16 daha az bellek kullandığını gösteriyor; duyuruda isteğe bağlı kuantum sonrası (post-quantum) algoritmaların artık standart ve birlikte gelen kütüphanelerin geneline yayıldığı da belirtiliyor. 24 Aralık'ta çıkan Rust 1.101.0, `#[optimize(size)]`, `#[optimize(speed)]` ve `#[optimize(none)]` ipuçlarını kararlı hâle getiriyor, Cargo'nun git bağımlılıklarını varsayılan olarak kurulu `git` aracıyla çekmesini sağlıyor ve kullanıcı adlarını açığa çıkaran mutlak yolları kaldırabilen, isteğe bağlı `trim-paths` ayarını kararlı hâle getiriyor.
Kaynaklar: [Ruby](https://www.ruby-lang.org/en/news/2026/12/25/ruby-4-1-0-released/), [Rust Blog](https://blog.rust-lang.org/2026/12/24/Rust-1.101.0/) · ✅

## Açık kaynak yapay zekâ destekçilerinin TRACE Act'e karşı örgütlendiği bildiriliyor

Semafor'a göre aralarında Finney Foundation, Hugging Face, Mozilla, DeFi Education Fund ve Open Intelligence Foundation'ın bulunduğu gevşek bir koalisyon, göreve gelecek Kongre'de açık yapay zekâ modelleri lehine lobi yapmak ve bol kaynaklı öncü laboratuvarlara (frontier labs) karşı durmak için örgütleniyor. Semafor'a göre hedeflerden biri TRACE Act: Hugging Face ve GitHub gibi platformların, ABD'nin hasımlarından gelen bazı modelleri yükleyen ya da indiren kişilerin kimliğini doğrulamasını zorunlu kılacak, iki partinin desteklediği bir Temsilciler Meclisi tasarısı.
Kaynak: [Semafor](https://www.semafor.com/article/12/23/2026/open-source-ai-backers-are-organizing-for-a-washington-fight) · 🟡
