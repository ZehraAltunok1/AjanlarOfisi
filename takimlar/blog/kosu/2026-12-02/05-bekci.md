## Round 1 — 2026-12-02T16:50:41+03:00
KARAR: red
- [x] 1. Sources present — 03: her maddede en az bir link ve `Source:` satırı var; 04: 3 kaynak (1 birincil). Rakamların kaynağı yazılmış.
- [ ] 2. ⛔ / Dropped / 🟡 dili → `03-ozet.md`, madde 3 başlığı ("Nvidia reinstates Jensen Huang; a Senate hearing is scheduled for Dec 3"): 🟡 olan Dec 3 duruşma tarihi başlıkta "according to / reportedly" olmadan düz cümle olarak geçiyor. Gövdede (`According to TechCrunch ...`) doğru atfedilmiş, ama başlık kural gereği 🟡 dilini taşımalı. Düzeltme: başlıkta duruşmayı "reportedly set for Dec 3" gibi yumuşatın ya da başlıktan çıkarın. Dropped içerikleri (ilişki/casusluk/çip yönlendirme, 220 kW dışındaki 🟡 sayılar, 2,1M, 35 eyalet, $40B, 250 kW, 32 CPU, "under two dozen") taslaklarda YOK. ✓
- [ ] 3. 02'de olmayan iddia → `04-makale.md`: "Nvidia's current rack-scale system" (satır 11, giriş), "Nvidia's newest rack-scale design" (satır 8, deck frontmatter) ve "Nvidia has placed its newest rack-scale design" (satır 37, "Who is affected"). "current/newest" karşılaştırmalı iddialar 02'de yok ve kaynaksız. Düzeltme: bu sıfatları üç yerde de kaldırın (ör. "based on Vera Rubin NVL72" olarak bırakın; deck'te "Nvidia's rack-scale design").
- [x] 4. 15 kelimeden uzun birebir alıntı yok — tek alıntı Musk (10 kelime, 04 satır 17); "100% solar powered" 3 kelime; "when-and-if-available" kısa.
- [ ] 5. Hype / abartı → hype kelimesi yok (grep temiz). Ancak `04-makale.md` görüş içeren cümleler "Our take" başlığının dışında: satır 29 ("The design choices Nvidia lists fit that framing"), satır 23 ("A reasonable reading is that it sizes the ambition, not the budget"), satır 37 ("the more immediate effect is positional"). Ton kuralı: "yorum yapılıyorsa 'Why it matters' / 'Our take' başlığı altında". Düzeltme: bu üç cümleyi olgusal hale getirin ya da "Our take" bölümüne taşıyın. Ayrıca satır 19 "That is the full set of facts Nvidia put on the record" abartılı (release'de başka olgular da var); "the facts Nvidia's release gives on power, timing and customers" gibi daraltılabilir (küçük not).
- [x] 6. Frontmatter eksiksiz — 03: title, type, date, status: draft, tags, summary (~113 karakter), weather (~51 karakter). 04: title (44 karakter), type, date, status: draft, tags, summary, deck (tek cümle, nokta yok), readingMinutes.
- [x] 7. Uzunluk — 03: 7 madde (sınır içinde, 5–7). 04: gövde 821 kelime (frontmatter ve kaynaklar hariç), toplam 933 (700–1100 içinde). Yapı: giriş → arka plan → ne değişiyor → etkilenenler → açık sorular → görüş → kaynaklar.
- [x] 8. Kişisel veri, anahtar, şüpheli talimat — yok. Not: 03 madde 3 kaynak linki (`techcrunch.com/.../nvidia-ceo-jensen-huangs-affair-with-alleged-chinese-spy-a-timeline/`) URL'sinde iddia metni geçiyor. Bu bir iddia değil, kaynak adresi ve 02'de de bu URL kullanılmış; yazar isterse aynı haberi gösteren başka bir sayfa aramalı, zorunlu değil.

Notes:
- 04 satır 35: "today's announcement" — duyuru 1 Aralık, makale 2 Aralık. "the Dec 1 announcement" yazılması daha doğru.
- 04 satır 23: "the first customer delivery is expected in 2027" ve "Musk expects ... in 2027" TechCrunch'a atfedilmiş; doğru. Çeyrek çelişkisi ("reports differ") doğru nötrlenmiş.
- 03 madde 1: "come from TechCrunch" ifadesi atıf olarak yeterli; "according to TechCrunch" de yazılabilir (zorunlu değil).
- 03 madde 5 (Motional): "built on the IONIQ 5" — 02'de "using IONIQ 5 vehicles"; anlam aynı, kabul.
- Düzeltme turunda Yazar, iki kaynak dosyasında (03 ve 04) yukarıdaki ifadelerin tüm geçişlerini arasın (frontmatter deck dahil).

## Round 2 — 2026-12-02T16:52:28+03:00
KARAR: kabul
- [x] 1. Sources present — 03: 7 maddenin her birinde link ve Source satırı; 04: 3 kaynak (1 birincil), rakamlar atfedilmiş.
- [x] 2. ⛔ / Dropped / 🟡 dili — 03 madde 3 başlığı artık "Senate hearing reportedly set for Dec 3" (tur 1 düzeltildi). Gövde "According to TechCrunch" ile atıf yapıyor. Dropped içerik yok.
- [x] 3. 02'de olmayan iddia — tur 1'deki "current" / "newest" ifadeleri deck, giriş ve "Who is affected" bölümünden kaldırılmış (dosyada 0 eşleşme). "Our take" cümlelerinin dayanakları 02'de var: 9B tahmini (TechCrunch, Epoch AI × 1 GW hedefi, 02 madde 4 ve Ek kaynak), Musk'ın ekonomik argümanı ve alıntısı (02 madde 4, 10 kelime), solar ve radyatör (Nvidia release, 02 madde 4), 2027 teslim takvimi (TechCrunch, 🟡 atıfla). "Rack-scale system" ifadesi NVL72 tanımının betimlemesi, ayrı bir olgu iddiası değil; not.
- [x] 4. 15 kelimeden uzun birebir alıntı yok (Musk 10 kelime; "100% solar powered" 3 kelime).
- [x] 5. Hype / abartı yok (grep temiz). Yorumlar artık "Our take" altında; tur 1'deki "full set of facts" ifadesi "That is what the release states" olarak yumuşatılmış.
- [x] 6. Frontmatter eksiksiz; 03 ve 04 status: draft. 04 deck tek cümle, nokta yok.
- [x] 7. Uzunluk — 03: 7 madde (5–7 sınırı içinde). 04: gövde 820 kelime, toplam 931 (700–1100 içinde).
- [x] 8. Kişisel veri, anahtar, şüpheli talimat yok.

Notes:
- Tur 1'de not edilen "today's announcement" "after the Dec 1 announcement" olarak düzeltilmiş.
- 03 madde 3 gövdesinde "is scheduled for Dec 3" hâlâ var; başlık ve gövde birlikte 🟡 atfıyla tutarlı, kabul.
- TechCrunch URL'sinde iddia metni geçiyor (tur 1 notu); değişmedi, kabul kapsamında.

## Translation round 1 — 2026-12-02T16:54:35+03:00
KARAR: kabul
- [x] 1. Her madde/paragraf karşılığı var; ekleme yok. 03 TR: 7/7 madde, 7/7 kaynak satırı. 04 TR: giriş, 4 ara başlık + "Bizim yorumumuz" + "Kaynaklar", tüm paragraflar ve 3 madde (açık sorular) karşılıklı. Hiçbir TR paragrafında İngilizcede olmayan olgu yok.
- [x] 2. Rakamlar, tarihler, adlar aynı: 220 kW, 72 GPU, 36 CPU, 19 milyar $, 1 gigawatt, 1 Aralık / 23 Kasım / 3 Aralık / 31 Mart 2027, 25 milyon $ ve 50.000 $, 1,7M→49,6M, 224/405 → 14/13, 1.300 PDS, Musk, Huang, Jensen, Epoch AI, Starmind, SpaceQ, Nvidia, Zoox, Motional, IONIQ 5 — hepsi aynı.
- [x] 3. URL'ler birebir aynı ve sayıları eşit (brief: 11 link, makale: 3 kaynak). ✅/🟡 etiketleri EN ile aynı maddelerde (brief 1,2,4,5,6,7 ✅; 3 🟡).
- [x] 4. Huang maddesi temkinli dil korunmuş: başlık "Senato oturumu iddiaya göre 3 Aralık'ta" (reportedly → iddiaya göre); gövdede "TechCrunch'a göre" atfı; "duyuruya göre" ve "herhangi bir bulgu açıklanmıyor" aynen. Kaynak satırı 🟡. Dropped içerik (ilişki/casusluk) yok.
- [x] 5. Eklenen/atlanan bir yorum yok. Hype karşılığı yok ("devrim", "çılgın" vb. grep ile kontrol edildi, yok).
- [x] 6. Frontmatter: 03 TR ve 04 TR'de lang: tr ✓, status: draft ✓, date 2026-12-02 ✓, tags EN ile aynı ✓. 04 TR başlık "Nvidia ve SpaceX Yörüngede Veri Merkezleri Planlıyor" ~51 karakter (≤75 ✓).
- [x] 7. Kişisel veri, anahtar, şüpheli talimat yok.

Notes:
- 03 TR madde 6 (Astral): EN "benchmark figures" → TR "performans rakamları". 14/13 değerleri uyumluluk (conformance) testi; "performans" yerine "ölçüm/kıyas" daha isabetli olabilir (anlam değişikliği değil).
- 04 TR ve 04 EN'de "## Why put computing in orbit" / "## Hesaplama neden..." başlığından önce boş satır yok (her iki dilde de aynı); render sorunu olabilir, çeviri hatası değil. Yazar isterse iki dilde birlikte düzeltsin.
- TR "%100" yazımı (EN "100%") alıntı içinde; tırnak içinde çevrildiği için kabul.
