---
title: "Cloudflare, 1.1.1.1'i Belçika'dan Çekiyor"
type: article
date: 2026-12-10
status: published
publishedAt: 2026-12-10T12:00:00+03:00
lang: tr
tags: [internet, dns, policy, copyright, europe]
summary: "Futbol korsanlığına yönelik bir Brüksel mahkeme kararı, itiraz sürerken Cloudflare'i 2 Ocak 2027'den itibaren Belçika IP'lerine 1.1.1.1'i kesmeye götürüyor."
deck: "Futbol korsanlığını hedefleyen bir Brüksel kararı, Belçika IP adreslerini 2 Ocak'tan itibaren Cloudflare'in herkese açık çözümleyicisinden yoksun bırakacak ve bir Avrupa ülkesinden çekilen ilk çözümleyici Cloudflare değil"
readingMinutes: 5
motif: wire
---
Cloudflare, 10 Aralık'ta herkese açık <dfn title="Web sitesi adlarını, bilgisayarların bağlanmak için kullandığı sayısal adreslere çeviren hizmet.">DNS çözümleyicisi (DNS resolver)</dfn> 1.1.1.1'i Belçika'ya sunmayı bırakacağını açıkladı. 2 Ocak 2027'den itibaren, konumu Belçika olarak belirlenen IP adreslerinden 1.1.1.1'e gönderilen sorgular yanıt yerine bir DNS hatası alacak [1].

Şirket bu adımı zorunlu bir çekilme olarak tanımlıyor. Bunu, herkese açık çözümleyicilerin telif ihlali yaptığı iddia edilen siteleri engellemesini zorunlu kılan bir Belçika mahkeme kararına bağlıyor ve karara itiraz ettiğini söylüyor. Cloudflare, itiraz sürerken en azından geçici olarak çekilmeyi bekliyor [1].

## Arkasındaki mahkeme kararı

Cloudflare'e göre karar French-speaking Commercial Court of Brussels'tan çıktı ve DAZN ile The 12th Player tarafından alındı. Karar, Cloudflare, Google ve Cisco'ya telif ihlali yaptığı iddia edilen siteleri herkese açık çözümleyicileri üzerinden engellemelerini emrediyor [1]. Cloudflare, kararın Mart 2025'te <dfn title="Mahkemenin yalnızca bir tarafı dinleyerek, öbür taraf yokken verdiği karar.">tek taraflı (ex parte)</dfn> olarak verildiğini ve kendisine Nisan 2025'te bildirildiğini söylüyor [1]. TorrentFreak'in aktarımı ise kararı, DAZN'ın kararı aldığını bildirdiği Nisan 2025'e tarihliyor [2].

Üç çözümleyici işletmecisi karara itiraz etti. TorrentFreak'in eylülde bildirdiğine göre 20 Ağustos 2026'da French-speaking Business Court of Brussels Başkanı itirazlarının özünü reddetti ve çözümleyicilere engellemeyi uygulamaları için üç ay süre verdi [2]. TorrentFreak'e göre karar, Jupiler Pro League dahil Belçika futbolunu kapsıyor. Yayın ayrıca DAZN'ın haftada 100'e kadar alan adı ekleyebildiğini ve engellemenin bir maçtan 90 dakika önce başladığını bildiriyor [2].

İki kaynak cezaları farklı anlatıyor. Cloudflare, kurala uymamanın günlük 100.000 €'ya varan para cezaları getirdiğini ve bunların Ocak 2027'de işlemeye başlayacağını söylüyor [1]. TorrentFreak'in haberi iki sınır ekliyor: günlük ceza yalnızca DAZN maçlarının canlı yayınlandığı günlerde uygulanıyor ve şirket başına 20 milyon € ile sınırlı [2].

## 2 Ocak'ta ne değişiyor

Kesinti, kullanıcının fiziksel konumuna göre değil, <dfn title="Bir cihazın konumunu internet adresinden tahmin etme.">IP coğrafi konumlandırması (IP geolocation)</dfn> ile işliyor. Bunun bir yan etkisi var: Belçika dışında olup IP adreslerinin konumu Belçika olarak belirlenen kişiler de erişimini kaybedecek [1].

Cihazlar ayrı bir endişe kaynağı. Cloudflare, bazı yönlendiricilerin, termostatların ve sensörlerin 1.1.1.1 <dfn title="Doğrudan cihazın yazılımına yazılmış, bu yüzden kullanıcıların kolayca değiştiremediği.">sabit kodlu (hard-coded)</dfn> olarak piyasaya çıktığını belirtiyor. Şirkete göre üretici güncellemesi olmazsa bu cihazların bir kısmı değiştirilene kadar çalışmayı bırakabilir [1].

Cloudflare'in bütün hizmetleri işin içinde değil. Şirket, Zero Trust ve WARP ürünlerinin ayrı olduğunu ve çekilmeden etkilenmediğini söylüyor [1].

## Cloudflare'in DNS engellemesine karşı tezi

Cloudflare itirazlarını, Fransa'daki benzer bir davayla ilgili 17 Kasım tarihli yazısında ortaya koydu. Çözümleyici düzeyinde engellemenin etkisiz olduğunu, çünkü kullanıcıların kolayca başka bir çözümleyiciye geçebileceğini, ve aşırı geniş olduğunu, çünkü alan adlarının tamamını engellediğini savunuyor. Ona göre hak sahipleri, içeriği gerçekten sunan barındırma sağlayıcılarının peşine düşmeli [3].

Cloudflare, Belçika yazısında farklı karar veren başka ülkelerdeki mahkemelere de dikkat çekiyor. Şirketin anlatımına göre bir Alman mahkemesi küresel çözümleyiciler üzerinden DNS engellemesini reddetti, bir Fransız mahkemesi Cloudflare'in kararı başka yollarla yerine getirdiğine hükmetti ve bir Portekiz mahkemesi benzer bir talebi usul gerekçesiyle reddetti [1]. Bunlar, söz konusu davaların Cloudflare'in yaptığı tanımlarıdır.

## İlk çekilme değil

Cloudflare'in çekilmesi, başka bir çözümleyici işletmecisinin başka bir ülkedeki benzer adımının ardından geliyor. Fransa'da Quad9 çözümleyicisi, mahkemelerin spor yayın hakkı sahibi beIN'in taleplerini onaylamasının ardından 24 Kasım 2026'da Paris saatiyle 09:00'da Fransız kullanıcılara hizmet vermeyi durdurdu [4]. Quad9 bunu yaparken geoIP'ye dayandığını söylüyor ve bu yöntemi "kesin olmayan" diye niteliyor [4]. Cloudflare'in 17 Kasım tarihli yazısı bu çekilmeyle ilgiliydi [3].

Cloudflare'in Belçika kesintisi 2 Ocak 2027'de başlıyor [1]; Quad9'un Fransa kesintisi 24 Kasım 2026'da yürürlüğe girdi [4]. İkisi de kimin sorgularının kesileceğine coğrafi konumlandırmayla karar veriyor [1][4].

## Kimler etkileniyor

En doğrudan etki, 1.1.1.1'i ister kendi tercihiyle ister bir cihaz ya da ağ bu şekilde kurulduğu için kullanan Belçika'daki kişilere düşüyor. Başka yerlerde olup IP adreslerinin konumu Belçika olarak belirlenen kişiler de aynı durumda [1]. 1.1.1.1'in yerleşik olduğu cihazların sahiplerinin üretici güncellemelerini kontrol etmesi gerekebilir [1].

Google ve Cisco da aynı kararda adı geçen şirketler [1]. Burada kullanılan kaynaklar, iki şirketin Belçika'da nasıl bir yol izlemeyi planladığını anlatmıyor.

## Açık sorular

- **İtiraz.** Cloudflare itiraz etti, ancak sonucu ve zamanlaması bilinmiyor. Şirket, itiraz sürerken en azından geçici olarak çekilmiş kalmayı bekliyor [1].
- **Cezalar.** Cloudflare ve TorrentFreak cezayı farklı anlatıyor; maç günü koşulundan ve 20 milyon € sınırından yalnızca TorrentFreak söz ediyor [1][2].
- **Kesintinin isabeti.** Hem Cloudflare hem Quad9, Quad9'un kendisinin de kesin olmadığını söylediği coğrafi konumlandırmaya dayanıyor [1][4]. Belçika dışındaki kaç kullanıcının engellemeye takılacağı bilinmiyor.
- **Diğer çözümleyiciler.** Google ve Cisco da aynı kararın kapsamında olduğundan, Belçika'dan başka çözümleyicilerin de çekilip çekilmeyeceği belirsiz.

## Kaynaklar

1. Cloudflare blogu — 1.1.1.1'in Belçika'dan zorunlu çekilmesi, 10 Aralık 2026: https://blog.cloudflare.com/1111-withdrawal-from-belgium/
2. TorrentFreak — "Court upholds Belgian pirate DNS blocking order, OpenDNS exit looms", 17 Eylül 2026: https://torrentfreak.com/court-upholds-belgian-pirate-dns-blocking-order-opendns-exit-looms/
3. Cloudflare blogu — Quad9'un Fransa'dan çekilmesi, 17 Kasım 2026: https://blog.cloudflare.com/quad9-withdrawal-from-france/
4. Quad9 — "Service deactivation in France", 24 Kasım 2026: https://quad9.net/news/blog/quad9-service-deactivation-in-france/
