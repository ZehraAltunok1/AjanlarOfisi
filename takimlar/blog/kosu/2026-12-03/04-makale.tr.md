---
title: "Yapay Zekâ Matematiği Kuantum Sonrası Kriptoya Geçişi Hızlandırıyor"
type: article
date: 2026-12-03
status: draft
tags: [security, cryptography, ai, post-quantum, open-source]
summary: "ABD kurumları ve sekiz teknoloji şirketi, yapay zekâyla bulunan sonuçların bugün kullanılan bazı kriptografiyi etkilediğini söylüyor. Neyin söylendiğini, neyin söylenmediğini ve kimin harekete geçmesi gerektiğini ele alıyoruz."
deck: "Yetkililer tehdidi ne acil ne de yaygın görüyor, ancak güncellemenin şimdi başlamasını istiyor"
readingMinutes: 5
motif: lock
lang: tr
---
2 Aralık 2026'da üç ABD kurumu ve sekiz teknoloji şirketi aynı gün, aynı mesajı taşıyan açıklamalar yaptı: kuantum sonrası kriptografiye (post-quantum cryptography) geçin ve bunu yakında yapın. Bu açıklamaları tetikleyen, öncü yapay zekâ modellerinin (frontier AI models) yardımıyla elde edilen bir dizi matematiksel sonuçtu. Açıklamalar neyi iddia ettikleri konusunda dikkatli; o günden bu yana dolaşan teknik ayrıntıların büyük kısmı ise resmî metinlerden değil, dışarıdan yapılan yorumlardan geliyor. Bu yazı bu iki katmanı birbirinden ayrı tutuyor.

## Kurumlar ne dedi

Ulusal Siber Direktörlük Ofisi (Office of the National Cyber Director, ONCD), NSA ve CISA'nın ortak açıklamasına göre ABD şirketlerine ait öncü yapay zekâ modelleri, uzun süredir çözülemeyen bazı matematik problemlerini çözdü. Açıklama ayrıca ABD'li yapay zekâ şirketlerinin, bugün kullanılan bazı kriptografi yöntemlerinin güvenliğini etkileyen bulguları bildirdiğini ekliyor.

Kurumların bu şirketlerle birlikte yaptığı değerlendirme ölçülü. Kendi ifadeleriyle ilerlemeler "o kriptografi için acil ve yaygın bir tehdit oluşturmuyor". Kurumlar tehdidin büyüyebileceğini, bu nedenle sektörün ve hükümetin hızla güncelleme yapması gerektiğini de söylüyor. Açıklama, haziranda imzalanan 14412 sayılı Başkanlık Kararnamesi'ne ("Securing the Nation Against Advanced Cryptographic Attacks") atıf yapıyor.

Açıklamanın yapmadıkları da aynı derecede önemli. Hiçbir algoritmanın adını vermiyor. Hangi sistemlerin etkilendiğini, hangi matematik problemlerinin çözüldüğünü ya da herhangi bir yöntemin ne kadar zayıfladığını söylemiyor.

## Şirketler ne dedi

Aynı gün Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI ve Oracle ortak bir açıklama yayımladı. Sekiz şirket, NIST Kuantum Sonrası Kriptografi (Post-Quantum Cryptography) standartlarına geçilmesi ve bu geçişin "mümkün olan en kısa sürede" hızlandırılması yönündeki ABD yönergelerini "güçlü biçimde desteklediklerini" söylüyor. Hem Anthropic'in hem de OpenAI'ın sitesinde yayımlanan açıklama da teknik ayrıntı vermiyor.

## NSA tavsiyesinde neler yazdığı bildiriliyor

NSA da bir tavsiye (advisory) yayımladı, ancak bu yazı için sayfası doğrudan okunamadı. Kamuya açık en ayrıntılı anlatım kriptograf Filippo Valsorda'dan geliyor ve bu bölümdeki her şey, onun tavsiyeyi okuyuşuna göredir.

Valsorda'ya göre NSA, Ulusal Güvenlik Sistemleri (National Security Systems) için "kuantum sonrası kriptografiye derhal geçiş" tavsiye ediyor. Valsorda, kuruluşlardan sistemlerinin envanterini çıkarmalarının ve CNSA 1.0 ile 2.0 kapsamında onaylanmamış algoritmaları işaretlemelerinin istendiğini bildiriyor. Onun okuyuşuna göre bu liste DSA'yı, P-384 ya da P-521 dışındaki eliptik eğrileri, EdDSA'yı ve eşleme tabanlı (pairing-based) kriptografiyi kapsıyor. Valsorda ayrıca tavsiyenin RFC 10024'te tanımlandığı biçimiyle hibrit anahtar değişimi (hybrid key exchange) ve RSA 3K ya da P-384 tabanlı kök sertifikalar istediğini yazıyor.

Valsorda buradaki "kuantum sonrası kriptografi" ifadesini, CNSA 2.0 üzerinden, ML-KEM ve ML-DSA anlamında okuyor. Ayrıca son kafes (lattice) sonucunun tamamen teorik olduğu yönündeki kendi görüşünü de belirtiyor. Bu onun görüşü; resmî açıklamaların hiçbirinde yer alan bir bulgu değil.

Kurumlara belirli eğrileri işaretlemelerini söyleyen bir tavsiye, tek başına o eğrilerin artık ne kadar zayıf olduğunu söylemiyor. Resmî açıklamaların hiçbiri bu konuda bir iddiada bulunmuyor ve bu açıklamalara böyle bir anlam yüklenmemeli.

## WireGuard'ın yanıtı

Açık kaynaklı VPN projesi WireGuard aynı gün yanıt verdi. Projenin bakımcısı (maintainer) Jason A. Donenfeld, 2 Aralık akşamı (21:05 UTC) projenin e-posta listesine yazdığı mesajda WireGuard'ın bir protokol güncellemesini, yani protokolün yeni bir sürümünü incelemeye başladığını söyledi. Donenfeld, yapay zekâ destekli matematik ilerlemelerine dair haberlere değindi ve NSA'nın duyurusunun linkini paylaştı.

Bir takvim vermedi. Donenfeld'in yazdığına göre düzeltmeler güncellemeler hâlinde gelecek, "umarız işler bozulmadan önce".

Bu arada Donenfeld, WireGuard'da zaten bulunan bir özelliğe dikkat çekiyor: 256 bitlik bir önceden paylaşılmış anahtar (pre-shared key) alanı. Kullanıcılar bu alanı çevrim dışı olarak paylaşılan bir anahtarla ya da mevcut bir tünel içinde çalıştırılan kuantum sonrası bir anahtar değişimiyle üretilen bir anahtarla doldurabiliyor. Donenfeld, bazı VPN sağlayıcılarının ikinci yöntemi zaten uyguladığını söylüyor.

## Kimin harekete geçmesi gerekiyor

Resmî yönergeler öncelikle hükümete yönelik. Valsorda'nın anlattığı biçimiyle NSA tavsiyesi Ulusal Güvenlik Sistemleri için geçerli; kurumların ortak açıklaması ise hem sektöre hem hükümete sesleniyor.

Diğer herkes için en doğrudan işaret şirketlerin açıklaması: sekiz şirketin, NIST standartlarına mümkün olan en kısa sürede geçişi desteklediklerini kamuoyu önünde söylemesi.

Valsorda'nın okuyuşunda anlatılan envanter adımı, yani CNSA 1.0 ve 2.0 dışındaki algoritmaların nerede kullanıldığını bulmak, somut bir ilk görev. Donenfeld'in anlattığı biçimiyle WireGuard kullanıcılarının ise bugün önceden paylaşılmış anahtar şeklinde kullanılabilecek geçici bir çözüm var.

## Açık sorular

2 Aralık'tan sonra bazı konular hâlâ bilinmiyor.

- **Hangi sonuçlar ve ne kadar güçlü?** Kurumlar, yapay zekâ modellerinin kriptografiyle ilgili matematik problemlerini çözdüğünü söylüyor, ancak açıklamaların hiçbiri problemleri ya da sonuçları anlatmıyor.
- **Hangi algoritmalar?** Kurumların ortak açıklaması hiçbirinin adını vermiyor. Kamuoyunda konuşulan belirli algoritmalar ve eğriler, burada doğrudan kontrol edilebilen bir metinden değil, Valsorda'nın NSA tavsiyesini okuyuşundan geliyor.
- **"Hızla" ne kadar hızlı?** Kurumlar da şirketler de hız çağrısı yapıyor, ancak hiçbir açıklama sektör için bir son tarih belirlemiyor. WireGuard'ın kendi güncellemesinin de bir tarihi yok.
- **Yapay zekâ şirketlerinin rolü ne?** Açıklamalar, şirketlerin bulguları bildirdiğini ve değerlendirmenin şekillenmesine yardım ettiğini söylüyor. Hangi modellerin işin içinde olduğunu söylemiyor.

## Bizim yorumumuz

Resmî açıklamaların tonunu olduğu gibi kabul etmek gerekiyor: bugün bir acil durum değil, ama beklememek için bir neden. Dikkat çeken, eş güdüm. Üç kurum ve sekiz şirket aynı gün konuştu, açık kaynaklı bir VPN projesi de aynı akşam yanıt verdi. Bu, en fazla bilgiye sahip olanların geçişi "olacak mı" değil, "ne zaman" sorusu olarak gördüğünü düşündürüyor.

Bu aynı zamanda okurların ayrıntılar konusunda dikkatli olması gerektiği anlamına geliyor. Etkilenen eğrilerin listeleri ve belirli yöntemlerin çöktüğüne dair kendinden emin iddialar şimdilik yorumdan ibaret. Pratik adım her iki durumda da aynı: sistemlerin hangi algoritmalara dayandığını bilmek ve satıcıların kuantum sonrası güncellemelerini geldikçe takip etmek.

## Kaynaklar

1. [CISA: Joint statement on recent advances in cryptographic and cybersecurity capabilities (ONCD, NSA, CISA)](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities) (birincil)
2. [Anthropic: Joint statement on post-quantum cryptography](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography) (birincil)
3. [OpenAI: Joint statement on post-quantum cryptography](https://openai.com/index/joint-statement-post-quantum-cryptography/) (birincil, aynı açıklama)
4. [WireGuard e-posta listesi: Jason A. Donenfeld, 2 Aralık 2026](https://lists.zx2c4.com/pipermail/wireguard/2026-December/009817.html) (birincil)
5. [Filippo Valsorda: NSA tavsiyesinin okunuşu](https://words.filippo.io/nsa-advisory/)
