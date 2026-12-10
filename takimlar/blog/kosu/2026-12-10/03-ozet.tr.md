---
title: "Günün Özeti — 10 Aralık 2026"
type: brief
date: 2026-12-10
status: draft
lang: tr
tags: [internet, chips, security, ai, policy, business]
summary: "Cloudflare 1.1.1.1'i Belçika'dan çekiyor, Nvidia iç kontrol uyarısını yineliyor, saldırganlar Cisco ve Fortinet açıklarını istismar ediyor."
weather: "Brüksel üzerinde parçalı DNS, güvenlik bültenleri esiyor"
---
## Cloudflare, ocakta Belçika'dan gelen 1.1.1.1 sorgularını yanıtlamayı bırakacak

Cloudflare'in açıklamasına göre 2 Ocak 2027'den itibaren, konumu Belçika olarak belirlenen IP adreslerinden şirketin herkese açık <dfn title="Web sitesi adlarını, bilgisayarların bağlanmak için kullandığı sayısal adreslere çeviren hizmet.">DNS çözümleyicisi (DNS resolver)</dfn> 1.1.1.1'e gönderilen sorgular yanıt yerine hata alacak. Şirket, DAZN ve The 12th Player'ın French-speaking Commercial Court of Brussels'tan aldığı ve Cloudflare, Google ile Cisco'ya telif ihlali yaptığı iddia edilen siteleri herkese açık çözümleyicileri üzerinden engellemelerini emreden kararı gerekçe gösteriyor; Cloudflare karara itiraz etti ve günlük 100.000 €'ya varan para cezalarının ocakta işlemeye başlayacağını söylüyor. Zero Trust ve WARP bundan etkilenmiyor, ancak 1.1.1.1'in yazılımına sabit gömülü olduğu bazı cihazlar üretici güncellemesi olmadan çalışmayı bırakabilir. Ayrıntılar Derinlemesine yazımızda.
Kaynak: [Cloudflare](https://blog.cloudflare.com/1111-withdrawal-from-belgium/) · ✅

## Nvidia'nın geciken çeyrek raporu iç kontrol uyarısını yineliyor; Huang'ın maaşı 1 dolara indirildi

Nvidia, 25 Ekim'de sona eren çeyrek için 9 Aralık'ta sunduğu <dfn title="ABD'de halka açık şirketlerin Menkul Kıymetler ve Borsa Komisyonu'na (SEC) verdiği üç aylık mali rapor.">10-Q</dfn> raporunda iç kontrollerine "artık güvenilmemesi gerektiğini" yineledi, Tayvan'a yapılan satışlarla ilgili bir incelemeden doğabilecek para cezalarını makul ölçüde olası ve potansiyel olarak önemli olarak nitelendirdi ve geçmiş sonuçlarını yeniden düzenlemek zorunda kalabileceği uyarısında bulundu; ancak bunu henüz yapmadı. TechCrunch'a göre rapor, bir önceki çeyrekteki 3 risk faktörüne karşılık, güvenlik izni bildirimlerine ilişkin bir inceleme de dahil 11 risk faktörü sıralıyor ve bekleyen Hugging Face satın alımının değerini 12,93 milyar dolar olarak gösteriyor. Ayrı bir 8-K bildirimi, Huang'ın yıllık temel maaşını 1 dolara indiriyor ve Kress, Parker, Shoquist ile Teter'e her biri 15 milyon dolar hedef değerli elde tutma hisse ödülleri veriyor; Kasım ayında geçici CEO olarak görev yapan Kress'e ayrıca 20 milyon dolarlık geçici CEO ödülü veriliyor.
Kaynaklar: [Nvidia 10-Q (SEC)](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000101/nvda-20261025.htm), [Nvidia 8-K (SEC)](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000100/nvda-20261207.htm), [TechCrunch](https://techcrunch.com/2026/12/09/nvidia-just-issued-a-slew-of-new-warnings-about-problems-with-its-business/) · ✅

## Saldırganlar Cisco ve Fortinet güvenlik ürünlerindeki açıkları istismar ediyor

Cisco, kimliği doğrulanmamış uzaktaki bir saldırganın özel hazırlanmış bir e-postayla, Anti-Spam motoru 3.13.3-118'den eski olan Secure Email Gateway cihazlarında root olarak komut çalıştırmasına olanak tanıyan CVE-2026-131530 açığının aktif olarak istismar edildiğini Aralık ayında öğrendiğini söylüyor. CVSS temel puanı 6,5, ancak bir dizi zayıflık root yetkisine ulaştırdığı için Cisco güvenlik etkisini Kritik olarak derecelendiriyor; CISA açığı 9 Aralık'ta Known Exploited Vulnerabilities kataloğuna ekledi ve federal son tarihi 12 Aralık olarak belirledi; geçici bir çözüm yok. Ayrıca Fortinet, FortiManager ve FortiAnalyzer'ın yönetim arayüzündeki bir kimlik doğrulama atlatma açığının (CVE-2026-147577, CVSS 9,6) FortiManager'da gerçek ortamda istismar edildiğini söylüyor; 8.0.1–8.0.2 ve 7.6.8 sürümleri etkileniyor, düzeltmeler 8.0.3 ile 7.6.9 ve sonrasında.
Kaynaklar: [Cisco](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-esa-code-inj-8zUTerfW), [CISA KEV](https://www.cisa.gov/known-exploited-vulnerabilities-catalog), [FortiGuard](https://www.fortiguard.com/psirt/FG-IR-26-290) · ✅

## OpenAI sorgu başına elektrik, su ve emisyon rakamlarını yayımladı

OpenAI, çıkarım kapasitesinin dörtte birinden biraz fazlasını kapsayan tesislerin Temmuz 2026 verilerini kullanarak sorgu başına medyan 0,33 Wh ve ortalama 2,9 Wh elektrik ile ortalama 0,97 mL doğrudan veri merkezi suyu bildiriyor; dolaylı su ve emisyon rakamları yalnızca ABD'deki tesisleri kapsıyor. Şirket, sorgu başına ortalama elektriğin mart ile temmuz arasında %27, ortalama veri merkezi suyunun ise %49 düştüğünü ve medyan değerlerinin birbirine eklenmemesi gerektiğini söylüyor. Rakamlar model eğitimini, API trafiğini, veri merkezi inşasını ve çip üretimini kapsamıyor, tek bir aylık veriye dayanıyor ve bağımsız denetim olmadan şirketin kendisi tarafından bildiriliyor.
Kaynak: [OpenAI](https://openai.com/index/how-much-water-and-electricity-does-ai-use/) · ✅

## ChatGPT, şiddet riski için uyarılar, sohbet sonlandırma ve 24 saatlik duraklatma ekliyor

OpenAI'a göre ChatGPT artık şiddete saplantılı görünen kişileri uyaracak, başkalarına yönelik güvenlik endişesi doğuran sohbetleri sonlandıracak, endişe verici kullanım sürerse erişimi 24 saatliğine duraklatacak ve gençlerin bağlı ebeveynlerini ya da vasilerini bilgilendirecek; sonuncusu kademeli olarak devreye alınıyor. Korumalar, çevrim içi güvenlik ve şiddeti önleme kuruluşu Moonshot ile birlikte geliştirildi; yakın tehditlerin kolluk kuvvetlerine bildirilmesi zaten var olan bir güvenlik önlemi. OpenAI, ilk bulgulara göre korumaların uygulandığı hesapların başkalarına zarar verme riskine işaret eden mesajları ortalamada %43 daha az gönderdiğini söylüyor.
Kaynak: [OpenAI](https://openai.com/index/violence-interventions-in-chatgpt/) · ✅

## Bildirildiğine göre Senatör Josh Hawley bir yıllık YZ veri merkezi moratoryumu tasarısı sundu

Engadget'e göre Hawley, 9 Aralık'ta "Moratorium on AI Data Centers Act" adlı tasarıyı sundu; tasarı, bir tesis belirli koşulları karşılamadıkça ABD'de yeni veri merkezlerinin inşasını ve mevcutların yükseltilmesini bir yıl süreyle durduracak. Engadget'in sıraladığı koşullar şunlar: elektrik abonelerine yönelik korumalar, arazi sahiplerine adil piyasa değerinin %150'si oranında tazminat, yerel halkın görüşü, mali teşviklerin kamuya açıklanması ve yerel halkın planları incelemesini engelleyen gizlilik sözleşmelerinin yasaklanması. Engadget ve TechCrunch, tasarıyı bir Cumhuriyetçinin sunduğu ilk moratoryum tasarısı olarak nitelendiriyor.
Kaynak: [Engadget](https://www.engadget.com/2341643/missouri-senator-proposes-a-one-year-moratorium-on-ai-data-center-construction/) · 🟡

## Exa, 7 milyar dolar değerlemeyle 500 milyon dolarlık D serisi yatırım aldı

YZ ajanları için web arama API'leri geliştiren Exa, Menlo Ventures liderliğinde 7 milyar dolar değerlemeyle 500 milyon dolarlık D serisi yatırım aldı. Menlo'ya göre şirketin yıllık yinelenen geliri 100 milyon doları aştı.
Kaynaklar: [Exa](https://exa.ai/blog/announcing-series-d), [Menlo Ventures](https://menlovc.com/perspective/search-is-different-in-the-ai-era-our-investment-in-exa/) · ✅
