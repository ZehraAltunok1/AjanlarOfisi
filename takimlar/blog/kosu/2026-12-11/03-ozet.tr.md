---
title: "Günün Özeti — 11 Aralık 2026"
type: brief
date: 2026-12-11
status: draft
lang: tr
tags: [ai, safety, security, science, privacy]
summary: "Anthropic sıradaki ön eğitim çalışmasını erteledi, orjson'da yamasız açıklar var, GitHub Mayıs ihlalinde yaklaşık 4.300 dahili deponun kopyalandığını buldu."
weather: "Risk derecelendirmeleri değişken, yer yer yamasız açıklar"
---
## Anthropic, yapay zekâ Ar-Ge otomasyonu riskini "belirsiz" olarak derecelendirdi ve sıradaki ön eğitim çalışmasını erteledi

Anthropic, Ağustos 2026 Risk Raporu'na yaptığı 10 Aralık tarihli güncellemede, felaket düzeyindeki hizalama bozukluğu (misalignment) riski derecelendirmesinin hâlâ "düşük" olduğunu, ancak riskin Ağustos'tan bu yana arttığını söylüyor; otomatikleştirilmiş yapay zekâ Ar-Ge'sinden kaynaklanan risk ise "düşük"ten "belirsiz"e geçti. Şirket, model ağırlıklarının güvenliğini ve hizalama kalitesini iyileştirirken sıradaki öncü (frontier) modelinin ön eğitimini (pretraining) Ocak'a, belki daha sonrasına erteledi; ayrıca yeni öncü modellerin yetenek araştırmalarında kullanılmasından önce 14 günlük bir bekleme süresini deniyor. Şirketin 9 Aralık tarihli bir araştırma yazısı, yüksek riskli ön eğitim verilerinin filtrelenmesinin araştırma modellerindeki "kendiliğinden hizalama bozukluğunu" azalttığını ve standart eğitim sonrası aşamanın (post-training) bunu güvenilir biçimde ortadan kaldırmadığını bildiriyor. Ayrıntılar Derinlemesine yazımızda.
Kaynaklar: [Anthropic](https://www.anthropic.com/news/risk-report-updates), [Anthropic Alignment Science](https://alignment.anthropic.com/2026/pretraining-misalignment/) · ✅

## Trail of Bits, Python kütüphanesi orjson'daki yamalanmamış açıkları açıkladı

Trail of Bits ve OpenAI, Trail of Bits'e göre günde yaklaşık sekiz milyon kez indirilen ve yaklaşık 3.000 doğrudan, 17.000 dolaylı bağımlı paketi bulunan Python JSON kütüphanesi orjson'da birbirinden bağımsız olarak beş güvenlik açığı buldu. Trail of Bits'in kritik olarak nitelendirdiği açıklar arasında, güvenilmeyen verilerin serileştirilmesi sırasında keyfi kod çalıştırma ve JSON yüklerini sahtelemek ya da yeniden yazmak için kullanılabilecek zayıf hash'li bir önbellek açığı var; örneğin yönetici yetkisi veren sahte bir JWT. Yamalanmış bir üst kaynak (upstream) sürümü yok: Trail of Bits, Python'un `json` modülüne ya da `pydantic_core`'a geçilmesini, bu mümkün değilse şirketin geçici çatalı (fork) meteorjson'un (31 Mayıs 2027'ye kadar bakımı yapılacak) kullanılmasını ve sürüm düşürülmemesini öneriyor.
Kaynak: [Trail of Bits](https://blog.trailofbits.com/2026/12/10/unpatched-critical-vulnerabilities-in-orjson/) · ✅

## GitHub, Mayıs ihlaline ilişkin incelemesini tamamladı: yaklaşık 4.300 dahili depo kopyalandı

GitHub, 18 Mayıs'ta yayımlanan kötü amaçlı bir Nx Console VS Code eklentisinin (v18.95.0) bir çalışanın GitHub CLI OAuth token'ını çaldığını ve saldırganın yaklaşık 4.300 özel dahili depoyu kopyaladığını söylüyor; bu sayı daha önce yaklaşık 3.800 olarak açıklanmıştı. Üçüncü taraf bir inceleme, müşteri tarafından sağlanmış, çoğunlukla operasyonel ya da idari nitelikte, bazı durumlarda isim ve iş iletişim bilgilerini içeren sınırlı miktarda bilgi buldu; GitHub etkilenen kurumsal müşterileri 10 Aralık'ta bilgilendirdi ve müşteri kurumlarına (enterprise), organizasyonlarına ya da depolarına erişildiğine dair bir kanıt bulmadığını söylüyor. GitHub, daha fazla etki bulunursa yazıyı güncelleyeceğini söylüyor; aldığı önlemler arasında VS Code eklentileri için bir izin listesi (allowlist) ve SHA ile sabitlenmiş üçüncü taraf Actions var.
Kaynak: [GitHub Blog](https://blog.github.com/security/update-on-the-may-2026-github-security-incident/) · ✅

## Google DeepMind, AlphaFold Kinome'u yayımladı

AlphaFold 3 üzerine kurulan AlphaFold Kinome, altı türde <dfn title="Proteinlere fosfat grupları ekleyerek etkinliklerini açıp kapatan bir enzim.">kinaz</dfn> sinyalleşmesine ilişkin 150 milyondan fazla tahmin sunuyor; tahminler, EMBL-EBI ile birlikte yürütülen AlphaFold Database'te ticari olmayan araştırmalar için ücretsiz. DeepMind, bilinen protein fosfat bölgelerinin %95'inden fazlasında bu bölgelere hangi kinazın etki ettiğinin bilinmediğini söylüyor. Tahminler, Francis Crick Institute'taki Sir Paul Nurse'ün laboratuvarıyla birlikte canlı fisyon mayasında test edildi.
Kaynak: [Google DeepMind](https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/) · ✅

## Bir GitLab birleştirme isteği, sayfalarına gömülü yapay zekâ ajanı talimatlarını yumuşatacak

GitLab'in #601517 numaralı konusu (issue), GitLab HTML yanıtlarına insan kullanıcılara görünmeyen bir yapay zekâ ajanı bağlam bloğu gömülmesini öneriyor; öneri HTML yorumlarını ve yönetici, grup ve proje ayarlarını tarif ediyor. 10 Aralık'ta açılan ve hâlâ açık olan !280416 numaralı birleştirme isteği (merge request), "Required tooling" ifadesini "Available tools" olarak değiştirecek, ajanlara listelenen dosyaları okumalarını ve izlemelerini söyleyen bir satırın yerine "Key files in this repository" ifadesini koyacak ve glab linkini resmî belgelere yönlendirecek. Bir geliştiricinin blog yazısına göre blok, GitLab 19.2'den (Temmuz 2026) bu yana her iş öğesi sayfasında yer alıyor, `display: none` ile gizleniyor, yönetici için devre dışı bırakma seçeneği ya da özellik bayrağı (feature flag) yok ve KDE, GNOME, Drupal ve Framagit dahil kendi sunucularında çalıştırılan (self-managed) kurulumlarda etkin; blog yazısına göre bir GitLab mühendislik yöneticisi "required" ifadesinin fazla güçlü olduğunu kabul etti ve birleştirme isteğini açtı.
Kaynaklar: [GitLab MR !280416](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/280416), [GitLab issue #601517](https://gitlab.com/gitlab-org/gitlab/-/issues/601517), [blog.dera.page](https://blog.dera.page/posts/gitlab-pushes-a-prompt-injection-to-every-instance/) · ✅

## Herkese açık monitör ürün yazılımlarında HDCP 2.x alıcı anahtarları bulundu

Bir Binary Ninja araştırmacısı, 814 ürün yazılımı (firmware) görüntüsünü taradıktan sonra 31 markanın 303 monitör modeline ait herkese açık ürün yazılımlarında özel anahtarlarıyla birlikte 12 <dfn title="Bir cihazdan ekrana HDMI gibi bağlantılar üzerinden gönderilen görüntüyü şifreleyen bir kopya koruma sistemi.">HDCP</dfn> 2.x alıcı kimliği bulduğunu, ardından küresel LC128 sabitini elde ettiğini ve korumalı HDMI görüntüsünün şifresini çözen bir alıcıyı AMD/Xilinx ZCU104 kartı üzerinde kurduğunu bildiriyor. Pixio sorunu doğruladı ve bir düzeltme üzerinde çalışıyor, LG de açığı doğruladı ve bir çözüm planladı; DCP ise raporu hukuk ve uyum ekiplerine iletti ve soruları yanıtlamayacağını söyledi. Araştırmacı, yayımlanmış iptal listesinin boş olmasına dayanarak iptal mekanizmasının hiç kullanılmamış göründüğünü yazıyor.
Kaynak: [Binary Ninja](https://binary.ninja/2026/12/10/breaking-hdcp-2x-keys-in-the-firmware.html) · ✅

## Araştırmacı, altı ülkenin pasaport ve sınır sistemlerindeki açıkları ayrıntılandırdı

Eaton Works'ün Londra'daki Black Hat Europe 2026'da sunulan araştırması, Nijerya, Etiyopya, Fiji, Sri Lanka, Zambiya ve Gana'daki pasaport, vize ve sınır sistemlerinde milyonlarca kaydı açığa çıkaran açıkları anlatıyor. Yazıya göre açıkların tümü 2026 içinde düzeltildi ya da sistemler çevrimdışı bırakıldı; bazıları ancak aylar sonra: Fiji'de yaklaşık sekiz, Etiyopya'da yaklaşık dört ay. Yazıya göre Etiyopya, Sri Lanka, Zambiya ve Gana'nın ulusal CERT'leri araştırmacıya yanıt vermedi.
Kaynak: [Eaton Works](https://eaton-works.com/2026/12/10/god-mode-at-the-border/) · ✅
