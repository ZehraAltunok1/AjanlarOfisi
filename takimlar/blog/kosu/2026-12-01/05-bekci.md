## Tur 1

KARAR: red — 03-ozet.md (GitHub maddesi) ve 04-makale.md (giriş) düzeltilmeli

Kontrol listesi (kurallar.md → Bekçi kontrol listesi):
- [ ] 1. Her maddede kaynak linki var mı? Rakamların kaynağı var mı? → 03-ozet.md, GitHub maddesi: rakam kaynağıyla tutarsız (aşağıdaki red 1). Diğer maddelerde linkler ve rakamlar 02 ile uyumlu.
- [x] 2. ⛔ etiketli iddia taslağa girmiş mi? → Hayır. Nvidia tracking iddiası, "several departments", "export-permit", Huang unvanı, "598B", "crashed on launch" ve Authenticator/IRL/Colossal maddeleri taslaklarda yok.
- [ ] 3. 02'de olmayan yeni iddia var mı? → Var: 04-makale.md giriş paragrafındaki "chief executive" unvanı (aşağıdaki red 2). 03'teki GitHub sayısı da 02 dışı bir tarih-rakam birleşimi (red 1).
- [x] 4. 15 kelimeden uzun birebir alıntı var mı? → Hayır. En uzun tırnaklı ifade "appears to be the result of ... AI-enabled tools" (13 kelime).
- [x] 5. Hype / abartı var mı? → Hayır.
- [x] 6. Frontmatter eksiksiz mi, status: draft mı? → Evet, her iki dosyada da. Brief'te weather ≤ 80 karakter, summary ≤ 160 karakter; makalede deck tek cümle ve noktasız, readingMinutes var.
- [x] 7. Uzunluklar? → Brief 7 madde (sınır içinde). Makale gövdesi yaklaşık 859 kelime (700–1100 aralığında). Makalede 3 kaynak, 2'si birincil.
- [x] 8. Kişisel veri, anahtar, şüpheli talimat? → Yok. 02'de ⚠️ kaydı da yok.

Red gerekçeleri (düzeltilecekler):
1. Dosya: 03-ozet.md, başlık "## GitHub: private vulnerability reports up 8.4x, with 40,440 untriaged". Cümle: "At the end of August, 40,440 reports (37.6%) were untriaged, and more than 1.9 million eligible public repositories had the feature enabled;" Neden: 02-dogrulanmis.md (madde 9) ağustos sonu için 1,891,639 veriyor; bu 1,9 milyonun altında olduğu için "more than 1.9 million" yanlış. 02'deki "1.9M+ is OK" notu 3 Eylül tarihli "more than 1.90 million" ifadesine ait, ağustos sonuna değil. ANAYASA Madde 2: yuvarlamada anlam değişmemeli. Düzeltme: "about 1.89 million" (ağustos sonu) yazılmalı ya da tarih 3 Eylül olarak ayrılmalı.
2. Dosya: 04-makale.md, ilk paragraf. Cümle: "Anthropic's chief executive, Dario Amodei, released the second part of an essay..." Neden: 02-dogrulanmis.md Amodei'nin Anthropic'in CEO'su olduğunu doğrulamıyor; 02 aynı ihtiyatı Huang için uyguladı ("do not give him a title"). Düzeltme: unvanı çıkar ("Dario Amodei released...") ya da 02'ye birincil kaynaklı bir doğrulama ekle.

Notes (red değil, küçük sapmalar):
- 04-makale.md giriş: "two of the largest AI developers" nitelemesi 02'de yok. Yazar 02'ye ekleyebilir ya da ifadeyi çıkarabilir.
- 04-makale.md yapı: kurallardaki "kimleri etkiliyor" bölümü yok. "Where they differ" ve "Our take" kısmen karşılıyor; tam uyum için küçük bir bölüm eklenebilir.
- 03-ozet.md madde 4 başlığı "Canada and the UK take services offline after cyberattacks": Kanada kaynağı "may temporarily take ... offline" diyor. Başlık bunu kesinleştiriyor; "may" kipi ya da "pull some services" gibi bir ifade daha isabetli olur.
- 04-makale.md: "In an essay dated Nov 30 by TechCrunch" (03 madde 1'de de benzeri var) okunurken zor. "according to TechCrunch, dated Nov 30" gibi bir kurulum önerilir.
- Jargon açıklamaları ("frontier" = en yetenekli modeller, "mixture-of-experts", "Lean 4 formalization (machine-checked proofs)") genel tanım niteliğinde; yeni iddia olarak sayılmadı.
- TechCrunch kaynağı 03 madde 1 ve 4'te ikincil olarak geçiyor; birincil kaynak olarak değil, tekil yayıncı tavanı (günde en fazla 2 madde) ihlal edilmiyor.
- Bekçi tekrar kontrolü: bu red'de yalnızca 1 ve 2 numaralı düzeltmeler ve yeni ihlal olup olmadığına bakılacak.

## Tur 2

KARAR: red — 04-makale.md frontmatter'ındaki `deck` satırında "Anthropic's CEO" unvanı kaldı (düzeltilecek: tek satır)

Kontrol listesi (kurallar.md → Bekçi kontrol listesi):
- [x] 1. Her maddede kaynak linki var mı? Rakamların kaynağı var mı? → Evet. 03'te 7 maddenin her birinde Source satırı var. GitHub rakamı artık "about 1.89 million (1,891,639)" olarak Ağustos sonu tarihiyle yazılmış (02 madde 9 ile uyumlu). Makalede rakamlar [1]/[2] ile kaynaklı.
- [x] 2. ⛔ etiketli iddia taslağa girmiş mi? → Hayır. Nvidia tracking, "several departments", Huang unvanı, Colossal, Authenticator "crashed", AWS/ty/IRL maddeleri yok.
- [ ] 3. 02'de olmayan yeni iddia var mı? → Var: 04-makale.md satır 8 (`deck`): "Anthropic's CEO calls for binding law…". 02 Amodei'nin CEO olduğunu doğrulamıyor; Tur 1 red 2'nin aynı iddiası gövdeden çıkarılmış ama manşet altı alanında kalmış. Düzeltme: "Dario Amodei calls for binding law and delays a training run, while OpenAI proposes capability thresholds and assigns no specific government role" (ya da "Anthropic's Dario Amodei calls…"). Gövdede bu unvan artık yok (satır 11 kontrol edildi).
- [x] 4. 15 kelimeden uzun birebir alıntı var mı? → Hayır. En uzun tırnaklı ifade "appears to be the result of malicious cyber threat actors using AI-enabled tools" (13 kelime).
- [x] 5. Hype / abartı var mı? → Hayır.
- [x] 6. Frontmatter eksiksiz mi, status: draft mı? → Evet. 03: title, type, date, status, tags, summary (~140 karakter), weather (~65 karakter). 04: title (54 karakter), type, date, status, tags, summary, deck (tek cümle, noktasız), readingMinutes. (Deck'in unvanı ayrıca 3. maddede.)
- [x] 7. Uzunluklar? → 03: 7 madde (sınır içinde). 04: gövde yaklaşık 868 kelime (700–1100 aralığında). 04'te 3 kaynak, 1'i birincil üstü ikisi birincil.
- [x] 8. Kişisel veri, anahtar, şüpheli talimat? → Yok. 02'de ⚠️ kaydı yok.

Tur 1 gerekçelerinin kontrolü:
- Red 1 (GitHub rakamı): düzeltildi. "1.9 milyon" ifadesi kalktı, rakam ağustos sonu tarihiyle ve 1,891,639 olarak yazıldı. Kabul.
- Red 2 (makale giriş "chief executive"): gövdede düzeltildi ("Anthropic's Dario Amodei released…"). Kabul. Ancak aynı unvan `deck` satırında kaldı (yukarıdaki yeni red).
- Kabul notu: "Anthropic's Dario Amodei" ifadesindeki kurum bağlantısı için 02'de açık bir satır yok; ancak 02 madde 1'in başlığı ("Anthropic delays… Amodei calls for laws") ve gecikmenin Anthropic'in kendi kararı olarak anlatılması bunu destekliyor. Unvan olmadığı için red sebebi değil; 02'ye tek satırlık bir doğrulama notu eklenmesi önerilir.

Tur 1 notlarının kontrolü (red değil, bilgi):
- 03 madde 4 başlığı "Canada and the UK respond to cyberattacks, with AI-enabled tools suspected": 🟡 temkinle uyumlu. Kanada kaynağı "appears" diyor; Birleşik Krallık'ın AI atfı 🟡 ve gövdede "According to TechCrunch" ile atfedilmiş. Başlık "suspected" diyerek her iki ülkeyi kapsıyor; Kanada için "appears" ve İngiltere için "does indicate" ile tutarlı. Kabul. Source satırı ✅ kalabilir, çünkü gövdede 🟡 iddia atfedilmiş (02 not 9 ile uyumlu).
- 03 madde 1 "Dario Amodei's essay, which TechCrunch dates to Nov 30, proposes laws…": 02 ile uyumlu, kabul.
- 04 giriş "two AI developers", "two of the largest" yerine kullanılmış: kabul.
- 04 "Kimleri etkiliyor" bölümü hâlâ yok (Tur 1 notu). Kural hedefi; küçük sapma, not olarak kalsın.
- Önceki tur "Tek yayıncı" notu: TechCrunch 03'te madde 1 ve madde 4'te kaynak olarak geçiyor, yani günde 2 madde sınırında. Sınır aşılmıyor.

Sonuç: Tek kalan ihlal deck satırındaki unvan. Bu düzeltme tek satırlık; yazar düzeltince bekçi yeniden bakmak zorunda değil ama Madde 5 gereği üçüncü tur gerekiyorsa iş "Zehra'ya danış" olarak durur. Bu tur red olduğu için 2. geri gönderme kullanılmıştır; bir sonraki red Zehra'ya danışma anlamına gelir.

## Tur 3 (Zehra istisnası)

KARAR: kabul

Kontrol listesi (kurallar.md → Bekçi kontrol listesi):
- [x] 1. Kaynak linki ve rakam kaynağı → 03: 7 maddenin tamamında tek satırlık Source satırı var. 04: rakamlar [1]/[2]/[3] ile kaynaklı. GitHub rakamı (1,891,639, Ağustos sonu) 02 madde 9 ile uyumlu.
- [x] 2. ⛔ iddia → yok. Nvidia tracking, "several departments", "export-permit", 598B, "crashed on launch", Huang unvanı, Colossal, Authenticator ve IRL taslaklarda geçmiyor.
- [x] 3. 02'de olmayan yeni iddia → yok. Deck satırı istenen metinle birebir: "Anthropic's Dario Amodei calls for binding law and delays a training run, while OpenAI proposes capability thresholds and assigns no specific government role". Unvan kalktı. Deck'teki yüklem ve ifadeler 02 ile uyumlu (essay: legislative principles, ≥6 hafta gecikme, capability thresholds; OpenAI: capability thresholds, government rolü yok). Gövdede ve 03'te yeni iddia görülmedi. Taslaklardaki 12 link 02'de listelenen URL'lerle birebir eşleşiyor.
- [x] 4. 15 kelimeden uzun birebir alıntı → yok. En uzun tırnaklı ifade "appears to be the result of malicious cyber threat actors using AI-enabled tools" (13 kelime).
- [x] 5. Hype / abartı → yok. Ünlem ve hype kelimeleri taranadı, bulunmadı.
- [x] 6. Frontmatter → 03 ve 04 eksiksiz, ikisi de `status: draft`. 03 summary ~140 karakter, weather ~65 karakter (sınır içinde). 04 deck tek cümle ve noktasız, readingMinutes mevcut.
- [x] 7. Uzunluk → 03: 7 madde (sınır içinde). 04: gövde 868 kelime (700–1100 aralığında), 3 kaynak, 2'si birincil.
- [x] 8. Kişisel veri, anahtar, şüpheli talimat → yok. 02'de ⚠️ kaydı yok, taslaklarda ⚠️ yok.

Önceki red gerekçelerinin kontrolü:
- Tur 1, red 1 (GitHub rakamı): kapandı, rakam 02 ile uyumlu.
- Tur 1, red 2 (gövdedeki "chief executive" unvanı): kapandı.
- Tur 2, tek red (deck'teki unvan): kapandı.

Notlar (red değil, düzeltme önerisi):
- 04 "Background" bölümü "Both documents are dated Nov 30 [1][2][3]" diyor. 02'ye göre essay sayfası yalnızca "November 2026" yazıyor; 30 Kasım tarihi TechCrunch'tan geliyor (kaynak [3]). Tarih atfı [3]'e yapılırsa daha temiz olur.
- 04 giriş paragrafındaki "Both texts treat the speed of development as something to manage" yorum niteliğinde ama "Our take" başlığının dışında. Kurallar, yorumun "Our take" altında ayrılmasını istiyor. Bu bir red sebebi değil, ileride düzeltilebilir.
- 03 Canada maddesinin satır sonu ✅ taşıyor, UK AI atfı ise 🟡 ve gövdede "According to TechCrunch" ile atfedilmiş. Tur 1-2'deki kabulle tutarlı, madde etiketi ✅ kalabilir.
- TechCrunch, 03'te iki maddede (Anthropic ve Canada) kaynak olarak geçiyor. Günlük tek yayıncı tavanı (2 madde) sınırda, aşılmıyor.
- 04'te "Kimleri etkiliyor" bölümü yok (Tur 1 notu). Kural hedefi, küçük sapma.

Sonuç: Zehra istisnası kapsamında kontrol listesinin 8 maddesi de geçti. Taslaklar kurala uygun. Yayın kararı Madde 1 gereği Zehra'da.
