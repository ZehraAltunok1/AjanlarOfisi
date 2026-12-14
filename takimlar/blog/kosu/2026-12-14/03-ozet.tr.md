---
title: "Günün Özeti — 14 Aralık 2026"
type: brief
date: 2026-12-14
status: draft
tags: [security, ai, cloud, chips, cryptography]
summary: "Saldırılar kritik bir .NET Framework açığını vurdu, HCP Terraform askıda kalıyor, Google Gemini Agent'ı sundu, DeepSeek arka planda bilgisayar kullanımı ekledi."
weather: "Parçalı bulutlu; .NET üzerinden hızla gelen istismarlar"
lang: tr
---
## Microsoft, kritik .NET Framework açığı "NemesIIS"e yönelik saldırıları doğruladı; bildirildiğine göre ABD devlet sistemleri de vuruldu

Microsoft, NemesIIS lakaplı CVE-2026-142748'i 8 Aralık'ta düzenli Aralık güncellemesinde yayımladı: .NET Framework'ün ASP.NET çalışma zamanında derleme (runtime compilation) hattında bulunan, CVSS 9.8 ile derecelendirilen ve kimliği doğrulanmamış bir saldırganın özel hazırlanmış bir istekle tetikleyebileceği kritik bir uzaktan kod çalıştırma açığı. Microsoft 9 Aralık'ta kaydı güncelleyerek saldırılara dair güvenilir kanıtı olduğunu belirtti; CISA da açığı aynı gün, son tarihi 12 Aralık olmak üzere Known Exploited Vulnerabilities kataloğuna ekledi. TechCrunch'a göre güvenlik şirketleri SOCRadar ve InfraWatch "en az 80 devlet sistemine" yönelik saldırılar tespit etti; araştırmacı Anurag Sen de yayına, savunmasız en az 1.800 federal .gov sunucusunun hâlâ yamasız olduğunu söyledi. Ayrı bir IIS açığı olan CVE-2026-105519 ise 10 Aralık'ta yamalandı; aradaki farkı Deep Dive yazımız anlatıyor.
Kaynaklar: [Microsoft MSRC](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748), [CISA KEV](https://www.cisa.gov/known-exploited-vulnerabilities-catalog), [TechCrunch](https://techcrunch.com/2026/12/14/a-fresh-wave-of-ai-led-hacks-hit-dozens-of-u-s-government-websites/) · ✅

## HCP Terraform askıda kalmaya devam ediyor; HashiCorp, müşterilerin küçük bir kısmının etkilendiğini söylüyor

HashiCorp, HCSEC-2026-64 numaralı güvenlik bültenine 11 Aralık'ta eklediği güncellemede "müşterilerin küçük bir kısmının" etkilendiğini ve bu müşterilere doğrudan bildirim yapıldığını, HCP Terraform hizmetlerinin ise yeniden açılmadan önce güvenlik sıkılaştırılırken askıda kalmaya devam ettiğini söylüyor. Güncelleme bir yeniden açılış tarihi vermiyor. 14 Aralık itibarıyla HashiCorp'un durum sayfası, HCP Terraform ortamındaki yetkisiz erişimi HCP Terraform ile HCP Waypoint'i etkileyen ve "5 gündür süren" bir olay olarak inceleme aşamasında gösteriyor. Olayı ilk kez 9 Aralık'ta ele almıştık.
Kaynaklar: [HashiCorp HCSEC-2026-64](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-9-2026/78844), [HashiCorp Status](https://status.hashicorp.com) · ✅

## Google, Gemini uygulamasında bir "Agent" sundu ve Gemini Live'ı yükseltti

Google, Agent'ı sabah özetleri verebilen, Calendar'a son tarihler ekleyebilen, Gmail yanıtlarının taslağını hazırlayabilen, ürün ve fiyat araştırabilen tek ve kesintisiz bir sohbet olarak tanımlıyor; mesaj göndermek ya da satın alma işlemini tamamlamak gibi önemli eylemleri kullanıcılar onaylıyor. Agent ABD, Kanada, Avustralya ve Güney Kore'de uygun kullanıcılara ücretsiz olarak sunuluyor, gelecek yılın başında daha fazla ülkeye açılacak; işletmeleri arama özelliği yalnızca ABD, Kanada, Avustralya ve Yeni Zelanda'da çalışıyor. Gemini Live da "Gemini 4 Live" ile güçlendirilen bir yükseltme alıyor; yükseltme Android ve iOS'ta 70'ten fazla dil ve lehçede ücretsiz, ancak şimdilik Birleşik Krallık ve AEA'da (EEA) sunulmuyor.
Kaynak: [Google](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/) · ✅

## DeepSeek, arka planda bilgisayar kullanımı sunan V4.1-Flash-1214'ü yayımladı

DeepSeek'in 14 Aralık tarihli güncelleme notlarına göre DeepSeek-V4.1-Flash-1214, web sitesinde, uygulamasında ve API'sinde `deepseek-flash` adıyla kullanımda; API çağırma yöntemi ve fiyatlandırma değişmedi, paralel araç çağrıları (parallel tool calls) da destekleniyor. Şirket, bir ajan altyapısı (agent harness) ve verilen izinlerle modelin arka planda bir bilgisayarı kullanabildiğini, ekranı okuyabildiğini ve bir dizi işlemi yerine getirebildiğini söylüyor; modelin NVIDIA ve Ascend 950DT GPU'larında birlikte eğitildiğini belirtiyor. DeepSeek'in kendi ölçüp bildirdiği kıyaslama (benchmark) sonuçlarına göre model, OSWorld V2.1'de (82 görevlik çevrimdışı bir alt küme) 83.3, Terminal Bench 4.1'de 61.1 puan alıyor.
Kaynak: [DeepSeek API Docs](https://api-docs.deepseek.com/updates/) · ✅

## Bir soruşturma, ABD'li Kryptos Logic'in casus yazılım üreticisi Intellexa'ya istismar kodu sağladığını iddia ediyor

Lighthouse Reports'un Amnesty International'ın Security Lab'i, Mother Jones, Inside Story ve Haaretz ile birlikte yürüttüğü bir soruşturma, Kryptos Logic'in Predator casus yazılımının üreticisi Intellexa'ya, güvenlik düzeltmelerini atlatmak için kullanılan <dfn title="Üreticinin bilmediği, bu yüzden ilk kullanıldığında düzeltmesi bulunmayan bir yazılım açığı.">sıfırıncı gün (zero-day)</dfn> istismarları sağladığını iddia ediyor. Amnesty'den Donncha Ó Cearbhaill'e göre şirket, Intellexa'ya "en az 2024'e kadar" tedarik sağlamayı sürdürmüş görünüyor. Lighthouse, istismarların Temmuz 2023'te ABD Ticaret Bakanlığı'nın Entity List'ine (Kuruluş Listesi) alınmanın ardından da kullanıldığını söylüyor; bunu Mart ve Eylül 2024'te Hazine (Treasury) yaptırımları izledi. Kryptos Logic geçmişte bir iş ilişkisi olduğunu doğruladı; Hazine'nin yaptırım kararını öğrendikten sonra Intellexa ile çalışmayı bıraktığını ve bilgilerin bir kısmının yanlış iddialar içeriyor göründüğünü söyledi.
Kaynak: [Lighthouse Reports](https://www.lighthousereports.com/investigation/hidden-exploits/) · ✅

## C4ADS araştırmacısı Megaspeed'i "buzdağının görünen yüzü" olarak nitelendiriyor

C4ADS'ten Varun Vira, TechCrunch'a verdiği röportajda Megaspeed'i "buzdağının görünen yüzü" olarak nitelendiriyor ve Foxconn bağlantılı aracıların daha yakından incelenmeyi hak ettiğini söylüyor; TechCrunch'a göre Megaspeed usulsüzlük iddialarını reddediyor, Nvidia da yasa dışı transfere dair bir kanıt bulmadığını söylüyor. C4ADS'in Eylül ayındaki "Covert Compute" raporu, Megaspeed'i 2022–2025 arasındaki 4,6 milyar ABD doları tutarında ithalatıyla Güneydoğu Asya'nın en büyük NVIDIA donanımı ithalatçısı olarak tanımlıyor ve şirketin gerçek lehtar sahiplerinin Çin Halk Cumhuriyeti ile "bağlantıları olabileceğini" söylüyor. Rapor, kısıtlanmış NVIDIA çiplerinin Çin'e ulaşmaya devam ettiğini genel olarak söylüyor, ancak Megaspeed'in ithalatının Çin'e ulaştığını ortaya koymuyor. Bu haber, 3 ve 7 Aralık'taki Nvidia haberlerimizin devamı niteliğinde.
Kaynaklar: [TechCrunch](https://techcrunch.com/2026/12/13/the-quiet-dc-outfit-that-helped-crack-open-megaspeed-says-its-just-the-tip-of-the-iceberg/), [C4ADS](https://c4ads.org/reports/covert-compute/) · 🟡

## Bernstein ve Lange, söylentisi dolaşan P-256 saldırı makinesinin anlatıldığı biçimde uygulanamaz olduğunu söylüyor

Daniel J. Bernstein ve Tanja Lange, 14 Aralık tarihli bir açıklamada, yapay zekânın herhangi bir NIST P-256 anahtarını 2<sup>86</sup> eliptik eğri hesaplamasıyla kıran bir makine kurmanın yolunu bulduğu iddiasına yanıt veriyor. Böyle bir makinenin 2012 tarihli "Non-uniform cracks in the concrete" makalelerinde zaten tarif edildiğini; makineyi kurmanın 2<sup>170</sup> işlem gerektireceğini, 2<sup>86</sup> girdilik bir tabloya ihtiyaç duyacağını ve gecikmesinin 2<sup>86</sup> olacağını, bunların hepsinin uygulanamaz olduğunu söylüyorlar. <dfn title="Gelecekteki kuantum bilgisayarlara karşı bile güvenli kalacak şekilde tasarlanmış şifreleme yöntemleri.">Kuantum sonrası kriptografinin (post-quantum cryptography)</dfn> eliptik eğri kriptografisinin yerine değil, onunla birlikte kullanılmasını öneriyorlar.
Kaynak: [Project Bullrun statement](https://projectbullrun.org/statements/20261214-cuberoot.html) · ✅
