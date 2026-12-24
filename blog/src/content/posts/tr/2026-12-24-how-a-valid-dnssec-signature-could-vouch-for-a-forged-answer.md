---
title: "Geçerli Bir DNSSEC İmzası Sahte Bir Yanıta Nasıl Kefil Olabiliyordu"
type: article
date: 2026-12-24
status: published
publishedAt: 2026-12-24T12:00:00+03:00
lang: tr
tags: [security, networking]
summary: "Unit 42, DNSSEC standartlarında geçerli imzaların var olmayan adlara dair sahte yanıtları desteklemesine yol açan boşluğu anlatıyor. Düzeltmeler Temmuz'dan."
deck: "İnternet standartları arasındaki bir boşluk, imzalı bir alan adının sahibinin, bir üstündeki alan adında var olmayan adlar için sahte yanıtlar yerleştirmesine izin veriyordu"
readingMinutes: 5
motif: wire
---
Unit 42 araştırmacıları 22 Aralık'ta, yazılımların, internetin adres defterine kriptografik imzalar ekleyen DNSSEC'i denetleme biçimindeki bir açığın anlatımını yayımladı. Doğru imzalanmış bir kayıt, imzalayanın denetiminde olmayan bir ada dair sahte bir yanıta kefil olabiliyordu [1]. Açık yeni değil ve düzeltmeleri var: BIND, PowerDNS ve Knot Resolver kendi düzeltmelerini 22 Temmuz 2026'da yayımladı [3][4][6]; The Hacker News, Unbound için de aynı tarihi veriyor [7].

Araştırma makalesi Kasım'da sunuldu. Bu hafta yeni olan, Unit 42'nin yazısı. Unit 42, DNS güvenliği ürünleri satan Palo Alto Networks'e bağlı. Diğer araştırmacılar Purdue University, University of Texas at Dallas ve UC Irvine'dan [1].

Araştırmacıların tavsiyesi, düzeltilmiş sürümlere yükseltmek ve DNSSEC doğrulamasını açık tutmak [1].

## Arka plan

DNS, alan adlarını IP adreslerine çevirir. Bir hiyerarşidir: önce kök, sonra .com gibi üst düzey alan adları, sonra tek tek alan adları [2]. Bu ağacın tek bir işletmeci tarafından yürütülen bölümüne <dfn title="Alan adı ağacının tek bir işletmeci tarafından yönetilen bölümü.">bölge</dfn> (zone) denir. Çözümleyici (resolver) adı verilen yazılım, istemciler için adları sorgular ve sonuçları önbelleğe alır [2].

Özgün DNS'in hiçbir güvenlik güvencesi yoktu; bu da onu <dfn title="Bir çözümleyicinin sakladığı sonuçların arasına sahte yanıtlar yerleştirmek.">önbellek zehirlenmesine</dfn> (cache poisoning) açık bırakıyordu [2]. DNSSEC ile doğrulama yapan bir çözümleyici, kökten başlayıp her bölgeden geçerek aşağı inen bir güven zincirini izler [2]. Denetim başarılı olursa, istemcilerin güvendiği, doğrulanmış veri (authenticated data, AD) biti adlı bir işareti ayarlayabilir [1].

Bu denetimi tek bir belge tanımlamıyor. Çözümleyici, internetin standart belgeleri olan RFC'lerin birçoğundaki kuralları birleştiriyor [1]. Açık, bu kuralların arasında duruyordu.

## Açık nasıl işliyor

DNS <dfn title="Tek tek listelenmemiş birçok adın yerine geçen tek bir DNS kaydı.">joker kayıtlara</dfn> (wildcards) izin verir: `*.example.` gibi bir kayıt, var olmayan adlar için yanıt verir. Joker kaydın imzası "Labels" adlı bir sayı taşır; çözümleyici joker kaydın adını bu sayıdan yeniden oluşturur [1].

Boşluk üç standarda yayılıyor [1]:

- **RFC 4034** bu sayıyı yalnızca üstten sınırlıyor.
- **RFC 4035** adı, imzalayanın kendi bölgesi içinde kaldığını denetlemeden yeniden oluşturuyor.
- **RFC 8198** çözümleyicilerin, önbelleğe alınmış joker kayıtlardan ve adların var olmadığına dair önbelleğe alınmış kanıtlardan yanıt vermesine izin veriyor; bu davranış agresif önbellekleme (aggressive caching) olarak biliniyor.

Sonuç olarak, imzalı bir alt bölgenin sahibi, üst bölgedeki bir joker kaydı kapsıyor gibi görünen geçerli bir imza üretebiliyor [1][2].

Araştırmacıların test ortamında saldırı üç sorgu gerektirdi [1]:

1. Saldırgan `attacker.test.` adını denetliyor ve bir sorguya sahte bir adresle yanıt veriyor; yanıt, çözümleyicinin onu üst bölgenin joker kaydı `*.test.` olarak saklamasını sağlayacak biçimde imzalanmış.
2. Var olmayan bir komşu ada yönelik sorgu, üst bölgenin, bir ad aralığının var olmadığına dair gerçek, imzalı bir kanıt döndürmesini sağlıyor.
3. Bu aralığa düşen `nope.test.` için yapılan sorgu, önbellekten, saldırganın adresiyle ve AD biti ayarlanmış olarak yanıtlanıyor.

Saldırganın ağ yolu üzerinde bir konuma, çalınmış bir anahtara ya da bir yanlış yapılandırmaya ihtiyacı yok [1].

Sınırlar da var. Üst bölgenin, DNSSEC'in bir adın var olmadığını kanıtlamak için kullandığı iki yoldan biri olan NSEC'i kullanması ve hedef adı kapsayan bir kanıt sunması gerekiyor. Çözümleyicide agresif önbelleklemenin açık olması gerekiyor; etkilenen dört ürünün hepsi bunu varsayılan olarak etkinleştiriyor. Üst bölgedeki mevcut kayıtlar bozulmadan kalıyor [1].

## Kimleri etkiliyor

Araştırmacılar altı çözümleyiciyi test etti [1]. Aşağıdaki düzeltilmiş sürümler, projelerin kendi duyurularıyla da örtüşüyor [3][4][5][6].

- **BIND** (test edilen: 9.20.22) sahte yanıtı doğrulanmış olarak işaretledi. 9.20.26 ve 9.21.24'te düzeltildi.
- **Knot Resolver** (6.2.0) yanıtı doğrulanmış olarak işaretledi. 6.4.1'de düzeltildi.
- **PowerDNS Recursor** (5.4.0) yanıtı doğrulanmış olarak işaretledi. 5.2.12, 5.3.9 ve 5.4.4'te düzeltildi.
- **Unbound** (1.24.2) temel saldırıyı engelledi. Bir varyant sahte bir yanıt üretti, ancak bu yanıt doğrulanmış olarak işaretlenmedi. 1.25.2'de düzeltildi.
- **Technitium ve Hickory DNS** sahte yanıt vermedi.

BIND duyurusunu yayımlayan ISC ile PowerDNS'in her biri açığa 7.5 (Yüksek) puan verdi [3][4]. ISC, bilinen bir geçici çözüm olmadığını söylüyor. Etkilenen sürümler arasında BIND 9.11.0 ile 9.18.50 arasını sıralıyor, ancak düzeltilmiş bir 9.18 sürümü belirtmiyor. Temmuz'da, "etkin bir istismardan haberdar olmadığını" yazdı [3].

Knot Resolver düzeltmesinin bir CVE kimliği yok [1]. The Hacker News bundan, yalnızca CVE numaralarını izleyen araçların bunu gözden kaçırabileceği sonucunu çıkarıyor [7].

## İnternet ne kadar açıkta?

Araştırmacılar iki ölçüm yaptı ve ikisi de gerçekten saldırıya uğrayabilecek sistemleri saymıyor.

Düzeltmelerden önce, 1 Mayıs 2026'da yapılan bir tarama, doğrulama yapan 62.618 açık çözümleyiciden 3.742'sinin (%6,0) söz konusu önbellekleme davranışını kullandığını buldu. Tarama, bunların saldırıya uğrayıp uğrayamayacağını test etmedi [1][2].

9 Eylül'de 1.438 üst düzey alan adının tamamına yönelik bir denetim, 51'inin saldırının ihtiyaç duyduğu türden kanıt döndürdüğünü buldu. Toplam 1.309'u (%91,0), bir adın var olmadığını kanıtlamanın diğer yöntemi olan ve gösterilen saldırının kapsamadığı NSEC3'ü kullanıyordu [1][2]. Yazarlar, bunun NSEC3 kurulumlarının ilişkili açıklara karşı bağışık olduğunu kanıtlamadığını söylüyor. Ayrıca tescil kurallarının, hedefe özgü kanıtların ve çözümleyici davranışının istismarı sınırladığını söylüyorlar [2].

## Nasıl bulundu

Ekip DNSSEC ile ilgili 41 RFC'yi taradı ve bunların 10'unu birlikte modelledi. Ardından 23 güvenlik özelliğini, çalışan kodu değil matematiksel bir modeli sınayan <dfn title="Bir sistemin modelinin sahip olması gereken özellikleri taşıyıp taşımadığını matematiksel yöntemlerle denetlemek.">biçimsel doğrulama</dfn> (formal verification) araçlarıyla denetledi. On yedisi sağlandı. Sağlanmayan altısından üçü bilinen saldırılarla örtüştü, üçü ise yeniydi [1].

Önce sezgi ve deneyim geldi; model daha sonra açığı kesin biçimde ortaya koydu [1]. Diğer iki yeni açık, bir çözümleyicinin var olan bir adın var olmadığını söylemesine yol açabiliyor. Yazılımların bakımını yapanlar bunları tasarım ödünleşimi olarak nitelendirdi ya da belgelerdeki mevcut uyarılara işaret etti [1].

Ekip açığı dört projeye ilk olarak 10 ile 16 Nisan 2026 arasında bildirdi [2].

## Açık sorular

- **Kaç çözümleyici hâlâ yamasız?** Çalışma bunu ölçmedi. Yazarlar bazılarının yamasız olabileceğini söylüyor [2].
- **İlişkili bir saldırı NSEC3 bölgelerine karşı işe yarayabilir mi?** Bu henüz incelenmedi.
- **Standartlar değişecek mi?** Araştırmacılar, RFC 4035 ve RFC 8198'in, bir imzanın yalnızca imzalayanın bölgesi içindeki adları doğrulayabileceği biçimde güncellenmesini öneriyor [1]. Taslaklarının 15 Aralık tarihli 03 numaralı revizyonu, kabul edilmiş bir IETF belgesi değil, bireysel bir başvuru [8]. IETF 127 toplantısında bir katılımcı "bir boşluk buldunuz" dedi ve bu boşluğun uygulamalarda değil, şartnamelerde olduğunu belirtti [1][9]. Değişikliğin bir düzeltme notu (erratum) mu yoksa tam bir RFC güncellemesi mi olacağı kararlaştırılmadı [1].

## Kaynaklar

1. Unit 42 (Palo Alto Networks) — "A Valid Signature in the Wrong Zone", 22 Aralık 2026: https://unit42.paloaltonetworks.com/dnssec-insights-acm-ccs-2026/
2. Zhang et al. — "Mind the Gap", arXiv 2512.11431v2, 14 Kasım 2026 (ACM CCS 2026, genişletilmiş sürüm): https://arxiv.org/pdf/2512.11431
3. ISC — CVE-2026-11721 (BIND), 22 Temmuz 2026: https://kb.isc.org/docs/cve-2026-11721
4. PowerDNS — Security advisory 2026-10, 22 Temmuz 2026: https://doc.powerdns.com/recursor/security-advisories/powerdns-advisory-2026-10.html
5. NLnet Labs — CVE-2026-44690 (Unbound), tarihsiz: https://nlnetlabs.nl/downloads/unbound/CVE-2026-44690.txt
6. Knot Resolver — 6.4.1 sürümü, 22 Temmuz 2026: https://www.knot-resolver.cz/2026-07-22-knot-resolver-6.4.1.html
7. The Hacker News — DNSSEC açığı hakkındaki yazı, 23 Aralık 2026: https://thehackernews.com/2026/12/dnssec-flaw-let-attackers-trick-major.html
8. IETF Datatracker — draft-zhang-dnssec-wildcard-validation, revizyon 03, 15 Aralık 2026: https://datatracker.ietf.org/doc/draft-zhang-dnssec-wildcard-validation/
9. IETF — DNSOP tutanakları, IETF 127: https://datatracker.ietf.org/doc/minutes-127-dnsop/
