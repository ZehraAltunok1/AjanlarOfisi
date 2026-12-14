---
title: "NemesIIS: Kritik Bir .NET Açığı, Saldırılar ve Kafa Karıştıran Bir Ad"
type: article
date: 2026-12-14
status: published
publishedAt: 2026-12-14T12:00:00+03:00
lang: tr
tags: [security, microsoft, government]
summary: "Microsoft ve CISA, 8 Aralık'ta yamalanan kritik bir .NET Framework açığına saldırıları doğruluyor; haberler açığı ABD devlet sistemlerine saldırılara bağlıyor."
deck: "Microsoft'un kendi kaydı ve CISA'nın kataloğu, aktif olarak istismar edilen kritik bir ASP.NET açığını doğruluyor; ABD devlet sistemlerine yönelik saldırıların ayrıntıları ise TechCrunch'tan geliyor"
readingMinutes: 5
motif: lock
---
Microsoft'un .NET Framework'ündeki, NemesIIS lakaplı ve CVE-2026-142748 numarasıyla izlenen kritik bir açık, hem Microsoft'a hem CISA'ya göre istismar ediliyor [1][2][3]. Microsoft açığı ve düzeltmesini 8 Aralık'ta düzenli Aralık güncellemesinin parçası olarak yayımladı [1][2]. 9 Aralık'ta kaydını güncelleyerek saldırılara dair güvenilir kanıtı olduğunu belirtti; CISA da açığı aynı gün Known Exploited Vulnerabilities (KEV) kataloğuna ekledi [2][3].

TechCrunch 14 Aralık'ta, açıkla bağlantılı saldırıların ABD devlet sistemlerine ulaştığını bildirdi [5]. Bu ayrıntılar Microsoft'tan ya da CISA'dan değil, TechCrunch'ın aktardığı güvenlik şirketleri ve araştırmacılardan geliyor; aşağıda da bu şekilde veriliyor.

## Arka plan: Microsoft'un doğruladıkları

Microsoft'un kaydı CVE-2026-142748'i ".NET Framework Remote Code Execution Vulnerability" olarak tanımlıyor [2]. Bu da onu bir <dfn title="Saldırganın başkasının bilgisayarında kendi komutlarını çalıştırmasına izin veren bir açık.">uzaktan kod çalıştırma (remote code execution)</dfn> hatası yapıyor: kimliği doğrulanmamış bir saldırgan, etkilenen bir ASP.NET uygulamasına özel hazırlanmış bir istek gönderebilir [2]. Microsoft açığı Kritik olarak derecelendiriyor; <dfn title="Bir yazılım açığının ne kadar ağır olduğunu puanlamak için kullanılan standart bir ölçek.">CVSS</dfn> 3.1 temel puanı 9.8 ve sınıflandırması CWE-94, yani <dfn title="Saldırganın girdisinin program kodu olarak kabul edilip çalıştırıldığı bir açık.">kod enjeksiyonu (code injection)</dfn> [2].

Kayıttaki iki alan haftanın hikâyesini anlatıyor. "Exploited" (istismar edildi) alanı "Yes", "publicly disclosed" (kamuya açıklandı) alanı ise "No" olarak işaretli [2]. Microsoft'un açığı istismar eden saldırılara dair güvenilir kanıtı olduğunu söyleyen sürüm, 9 Aralık tarihli 2.1 revizyonu [2].

CISA'nın kataloğu açığı "Microsoft .NET Framework Code Injection Vulnerability" adıyla, 9 Aralık'ta eklenmiş ve son tarihi 12 Aralık olarak listeliyor [3]. Bu, listeye alınma ile son tarih arasında üç gün bıraktı.

9 Aralık tarihli özetimiz, Microsoft'un kritik bir ASP.NET açığını yamaladığından zaten söz etmişti. Yeni gelişme saldırılar.

## Açık nerede

Microsoft'un SSS'si hatayı .NET Framework'ün ASP.NET <dfn title="Kodun önceden değil, uygulama çalışırken çalıştırılabilir koda dönüştürülmesi.">çalışma zamanında derleme (runtime compilation)</dfn> hattına yerleştiriyor [1]. Üçüncü taraf uygulamalar da bu hattı kullanabiliyor [1]. Microsoft, .NET 5 ve sonrasının ve .NET Core'un etkilenmediğini söylüyor [1].

## Kafa karıştıran bir ad ve ikinci bir açık

Lakap IIS'e (Internet Information Services) işaret ediyor, ancak Microsoft'un CVE-2026-142748 kaydı etkilenen ürün olarak .NET Framework'ü gösteriyor ve IIS'ten söz etmiyor [2]. TechCrunch ise hedefi daha geniş biçimde Microsoft web sunucusu yazılımı olarak tanımlıyor [5].

Karışıklığın bir kısmı, aynı hafta yamalanan ikinci ve ayrı bir açıktan kaynaklanıyor olabilir. CVE-2026-105519, 10 Aralık'ta yayımlanan bir "Microsoft Internet Information Services Remote Code Execution Vulnerability" [4]. Microsoft bu açığı 8.1 CVSS puanıyla Kritik olarak derecelendiriyor ve hem istismar edilmiş hem de kamuya açıklanmış olarak işaretliyor [4]. 11 Aralık'taki ikinci bir revizyon, 2017'den 2026'ya kadar etkilenen Visual Studio sürümlerini ekledi [4]. CISA bu açığı 10 Aralık'ta, "Windows" ürünü altında KEV kataloğuna ekledi [3].

Bunlar farklı günlerde yayımlanmış iki farklı CVE. İncelediğimiz kaynaklarda CVE-2026-105519'u devlet sistemlerine yönelik saldırılara bağlayan hiçbir şey yok.

## Saldırılar hakkında bildirilenler

Aşağıdaki ayrıntılar TechCrunch'ın haberinden geliyor ve Microsoft ya da CISA tarafından doğrulanmadı [5].

TechCrunch'a göre güvenlik şirketleri SOCRadar ve InfraWatch "en az 80 devlet sistemine" yönelik saldırılar tespit etti ve istismar, açığın duyurulmasından birkaç saat sonra başladı [5]. Bildirildiğine göre saldırganlar, TechCrunch'ın saldırganların otonom hareket etmesini sağlayan yapay zekâ destekli bir araç olarak tanımladığı Artex'i kullandı [5].

TechCrunch'ın, Reuters'ın verileri incelemesini kaynak göstererek aktardığına göre NASA, National Park Service ve Department of Energy, ihlal edilen devlet alan adları arasında [5]. TechCrunch, ABD Patent Ofisi'nin (US Patent Office) "çok sınırlı" bir ihlali doğruladığını bildiriyor [5].

Araştırmacı Anurag Sen, TechCrunch'a savunmasız en az 1.800 federal .gov sunucusunun hâlâ yamasız olduğunu söyledi [5]. Saldırıların arkasında kimin olduğu belirsiz; TechCrunch'a göre her iki güvenlik şirketi de saldırganların Çince notlar yazdığını söylüyor [5].

## Kimleri etkiliyor

**.NET Framework üzerindeki ASP.NET uygulamaları:** kimliği doğrulanmamış bir saldırgan, etkilenen bir ASP.NET uygulamasına özel hazırlanmış bir istek gönderebilir [2]. Üçüncü taraf uygulamalar da etkilenen çalışma zamanında derleme hattını kullanabiliyor [1]. .NET 5 ve sonrasını ya da .NET Core'u kullanan ekipler bu açıktan etkilenmiyor [1].

**ABD devlet sistemleri**, TechCrunch'a göre bildirilen kurbanlar arasında [5]. CISA'nın katalog girdisi 12 Aralık son tarihini listeliyor [3].

**IIS'i yamalayan yöneticiler**, CVE-2026-105519'u CVE-2026-142748'den ayrı bir sorun olarak ele almalı [3][4].

## Bizim yorumumuz

Bu hikâyedeki en yararlı bilgi ürün adı. IIS'e işaret eden bir lakap, web sunucularından söz eden bir haber döngüsü ve iki gün sonra yamalanan gerçek bir IIS açığı, yanlış şeyi düzeltmeyi kolaylaştırıyor. Microsoft'un kendi kaydı, CVE-2026-142748'in .NET Framework'te bulunduğu konusunda açık [2]; savunmacıların önce bakması gereken yer de orası.

Saldırıların ölçeği hâlâ doğrulanmış değil, haberlere dayanıyor. En az 80 sistem ve en az 1.800 yamasız sunucu rakamları, TechCrunch'a konuşan güvenlik şirketlerinden ve bir araştırmacıdan geliyor [5]. Ciddiye alınmaya değerler, ancak resmî sayımlar değiller.

## Açık sorular

- TechCrunch ve Reuters aracılığıyla adı geçen alan adlarının ötesinde, gerçekte kaç sistem ve hangi kurumlar ihlal edildi [5]?
- Etkilenen sistemler CISA kataloğundaki 12 Aralık son tarihine kadar yamalandı mı [3], Anurag Sen'in saydığı sunuculardan kaçı hâlâ yamasız [5]?
- Artex saldırılarda nasıl bir rol oynadı ve kullanımı bağımsız olarak doğrulanabilir mi [5]?
- Microsoft ya da CISA, saldırılar veya arkalarında kimin olduğu hakkında kendi açıklamasını yayımlayacak mı?

## Kaynaklar

1. Microsoft Security Response Center — Update Guide, CVE-2026-142748: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748
2. Microsoft Security Response Center — API kaydı, CVE-2026-142748: https://api.msrc.microsoft.com/sug/v2.0/en-US/vulnerability?$filter=cveNumber%20eq%20'CVE-2026-142748'
3. CISA — Known Exploited Vulnerabilities Catalog: https://www.cisa.gov/known-exploited-vulnerabilities-catalog
4. Microsoft Security Response Center — API kaydı, CVE-2026-105519: https://api.msrc.microsoft.com/sug/v2.0/en-US/vulnerability?$filter=cveNumber%20eq%20'CVE-2026-105519'
5. TechCrunch — Zack Whittaker, ABD devlet web sitelerine yönelik saldırılar hakkında haber, 14 Aralık 2026: https://techcrunch.com/2026/12/14/a-fresh-wave-of-ai-led-hacks-hit-dozens-of-u-s-government-websites/
