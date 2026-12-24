## Round 1 — 2026-12-24T07:26:44+03:00
KARAR: red
Ölçüt: 02-dogrulanmis.md (tamamı, "Deep Dive traps" ve "Corrections for the Writer" dahil), ANAYASA.md, takimlar/blog/kurallar.md. Kontrol listesi: kurallar.md "Bekçi kontrol listesi" (9 madde). Denetlenen: 03-ozet.md, 04-makale.md. Sayımlar betikle yapıldı (kelime, karakter, dfn, URL, etiket).

- [x] 1. Kaynak linkleri ve rakamlar — 03: 7 madde, her maddede `Source:` satırı (7/7). 04: her paragrafta [n] atfı, 9 kaynaklık liste. Rakamlar 02 ile eşleşti (47 / 43 "by our count" / 18 ve 22 Aralık / 9.2 / 13.4.1, 13.3.4, 13.2.9, 13.1.13, 13.0.16, 12.4.18 / 900+ / 2019 / 17 ajan + 16 alt ajan / 12.93 mlr $ TNW atfıyla; 04: 6.0 %, 3.742/62.618, 1.438, 51, 1.309 (91.0 %), 41 RFC, 10, 23, 17, 6, 3, 3, 7.5, sürüm numaraları). Dipnot notu: Notlar bölümü, madde 3 ve "presented in November".
- [x] 2. ⛔ etiketli iddia — yok. 03'te 7 × `· ✅`, `· 🟡` yok. Cybercab, Altman, iVerify, kernel, SkyMall, Anthropic maddeleri taslakta yok.
- [x] 3. 02'de olmayan iddia — yok (frontmatter title/summary/deck/weather dahil). Ayrıntılı ince ifadeler Notlar'da.
- [x] 4. 15 kelimeden uzun birebir alıntı — yok. Tırnaklı alıntılar: "one of the highest in the world" (7), "not aware of any active exploits" (6), "you have found a gap" (5). 03 ve 04 ile 02 arasında 12 kelimelik ortak dizi var (03: 96, 04: 154); bunlar 02'nin kendi cümleleri, kaynak sayfalar bu turda okunamadı.
- [x] 5. Hype kelimesi — yok (revolution, game-changer, insane, massive, shocking, breakthrough, crucial ve Türkçe karşılıkları taranmış).
- [x] 6. Frontmatter — 03: title, type, date, status: draft, tags, summary (151 karakter ≤ 160), weather (62 ≤ 80). 04: title (60 ≤ 70), type: article, date, status: draft, tags, summary (134), deck (130, nokta yok), readingMinutes: 5, motif: wire.
- [x] 7. Uzunluk — 03: 7 madde (5–7 aralığında). 04: gövde 1043 kelime (Sources hariç; 700–1100 içinde). Sources dahil 1142; kural gövde için, not olarak yazıldı.
- [x] 8. Kişisel veri, anahtar, şüpheli talimat — yok. THN'deki gizli talimat metni taslağa girmemiş.
- [ ] 9. `<dfn>` kuralı — İHLAL. 04-makale.md, frontmatter `deck:` satırı (satır 8): "…in the zone above it". "zone" bu satırda, dfn'siz, ilk kez geçiyor. Gövdede ilk dfn, Background'da ("…called a <dfn>zone</dfn>"). Kural: ilk geçtiği yerde dfn. Sayılar: makale 4 dfn (sınır 4), tanımlar 59–93 karakter (≤ 140), brief 2 dfn (sınır 2), tanımlar 74 ve 87 karakter. Tanımlar yeni iddia içermiyor.

KARAR gerekçesi (tek red maddesi):
- `04-makale.md` frontmatter `deck:` satırında "zone" ilk geçiş olarak dfn'siz. Düzeltme: deck'ten bu sözcüğü çıkar (ör. "…in the domain above it") ve dosyanın tamamında başka ilk geçişin dfn'li olduğunu kontrol et. Gövde ve dfn aynen kalabilir.

Notlar (red gerekçesi değil; aynı turda düzeltilmesi önerilir):
- `03-ozet.md`, madde 1, 1. paragraf: "exports to the 47 of any item covered by US export rules need a license" cümlesinde "entities" eksik, cümle "the 47" olarak kalıyor. 02: "Exports to them of any item…". Öneri: "exports to those 47 entities of any item…".
- `03-ozet.md`, madde 3 (Grafana): "rated 9.2 out of 10 by Grafana". 02: "CVSS 4.0 score 9.2, Critical — Grafana." "out of 10" 02'de yok. Öneri: "CVSS 4.0 score of 9.2, rated Critical by Grafana".
- `04-makale.md`, "The research paper was presented in November [1]." Bu iddia 02'de atıfsız. [1] Unit 42 yazısı, makale ise [2] (arXiv / ACM CCS 2026). Öneri: [2]'ye çevir ya da atfı kaldır.
- `04-makale.md`, "Another 1,309 (91.0%) used NSEC3". 02 iki grubun ayrık olduğunu söylemiyor. Öneri: "1,309 (91.0%) used NSEC3…".
- `04-makale.md`, "Their draft, last revised on 15 December". 02: "Revision 03 … dated 15 December 2026." "last" (en son) 02'de yok. Öneri: "Revision 03 of their draft, dated 15 December".
- `04-makale.md`, "the internet's address book" (giriş). 02'de yok; bir benzetme, iddia değil. Kabul edilebilir.
- Brief kaynak yayıncısı sayımı: 02'deki yayıncı limitleri (TechCrunch, OpenAI, The Next Web, The Hacker News) ihlal edilmemiş; The Next Web brief'te 1 kez, THN yalnızca makalede.

Ders: Bir ifade gövdede doğru dfn'lenmiş olsa da frontmatter'daki (deck) ilk geçişi kontrol listesinde ayrıca bakılmalı.

## Round 2 — 2026-12-24T07:28:30+03:00
KARAR: kabul
Kapsam: yalnızca 1. turdaki red gerekçesi ve değişen cümleler. Diğer maddeler 1. turda geçti; değişmedi.

- [x] (a) Red gerekçesi giderildi — 04 frontmatter `deck:` artık "…in the domain above it"; "zone" frontmatter'da yok. Gövdede ilk "zone" Background'da `<dfn>` ile geçiyor (dfn sayısı 4 ≤ 4).
- [x] (b) 03 madde 1, ilk cümle: "adds 47 entities to the Entity List: exports to them of any item covered by US export rules need a license…" — 02 ile uyumlu ("A BIS rule adds 47 entities … to the Entity List. Exports to them of any item covered … need a license"). "entities" eksiği düzeldi. Yeni iddia yok.
- [x] 03 Forgejo ilk cümle: "This updates yesterday's item … Forgejo put out versions 17.0.5 and 15.0.15 on 23 December and recommends…" — 02 ile uyumlu (23 Aralık, sürümler, tavsiye). "yesterday" 24 Aralık brief'iyle tutarlı.
- [x] 03 Grafana ilk cümle: "given a CVSS 4.0 score of 9.2, Critical, by Grafana" — 02 "CVSS 4.0 score 9.2, Critical — Grafana" ile birebir. "out of 10" kaldırıldı.
- [x] 04 "presented in November": cümle artık atıfsız ("The research paper was presented in November."). 02'de bu iddia da atıfsız; 02'nin "paper was presented in November" ifadesiyle uyumlu. Atıf kaldırılması 1. turdaki iki seçenekten biri; kabul.
- [x] 04 "A total of 1,309 (91.0%) used NSEC3": 02 "1,309 (91.0%) used NSEC3" ile uyumlu; "another" ayrımı kalktı.
- [x] 04 "Revision 03 of their draft, dated 15 December": 02 "Revision 03 … dated 15 December 2026" ile birebir; "last revised" kalktı.
- [x] Yeni ihlal yok: ⛔ 0; hype 0; 03 `· ✅` 7 / `Source:` 7; 03 dfn 2 (≤2); 04 dfn 4 (≤4); frontmatter summary 151 (≤160); 04 gövde 1059 kelime (Sources hariç; 700–1100); 04 frontmatter'da "zone" yok.

Notlar: Round 1'deki "address book" benzetmesi hâlâ duruyor; iddia değil, kabul edildi.

Ders: Tur 1'in red gerekçesi düzeltildiğinde değişen cümleleri 02 ile tek tek eşleştirmek yeterli.

## Translation round 1 — 2026-12-24T07:31:38+03:00
KARAR: kabul
Ölçüt: İngilizce taslak (03-ozet.md, 04-makale.md). Karşılaştırılan: 03-ozet.tr.md, 04-makale.tr.md. Kontrol listesi: kurallar.md "Bekçi çeviri kontrol listesi" (8 madde). Sayımlar betikle yapıldı (URL, atıf [n], rakam dizileri, dfn, uzunluk, ✅/🟡/⛔ etiketleri).

- [x] 1. Eksik / fazla — Brief 7 madde, makale 9 kaynak, 9 atıf; iki dosyada paragraf ve başlık yapısı eşleşiyor. Eklenen iddia ya da yorum yok. Ayrıntı Notlar'da (CAS kısaltması).
- [x] 2. Rakamlar, tarihler, adlar, unvanlar — betik: rakam dizileri EN ile TR arasında birebir aynı (fark yok). Tarihler (18/22/23 Aralık, 22 Temmuz, 9 Eylül, 1 Mayıs, 10–16 Nisan), 12,93 milyar dolar, 3.742/62.618, 1.438/51/1.309 eşleşiyor.
- [x] 3. Linkler ve etiketler — URL kümesi ve sırası EN ile birebir (brief 14, makale 9). Atıflar [1]–[9] aynı sırada. Brief: 7 × `· ✅`, 🟡 yok, Kaynak/Kaynaklar satırları tek satır.
- [x] 4. EN'de olmayan iddia — yok. Karşılaştırıldı: Grafana "could" (crash / run code), Unbound "not marked authentic" → "doğrulanmış olarak işaretlenmedi", Knot "could miss it" → "gözden kaçırabileceği", IETF "not the implementations" → "uygulamalarda değil, şartnamelerde". Hepsi karşılığını taşıyor.
- [x] 5. 🟡 temkinli dil — 🟡 etiketi yok; brief ve makalede "reportedly / according to" kalıbı gerekmiyor. "The Next Web'e göre" (12,93 mlr) ve "The Hacker News" atıfları korunmuş.
- [x] 6. Frontmatter — 03 TR: title, type brief, date 2026-12-24, status draft, tags aynı, summary 154 (≤160), weather 68 (≤80), lang: tr. 04 TR: title 67 (≤75), type article, date aynı, status draft, tags aynı, summary, deck (tek cümle, nokta yok), readingMinutes 5, motif wire, lang: tr.
- [x] 7. Kişisel veri, anahtar, şüpheli talimat — yok. Çeviride yeni URL ya da e-posta yok.
- [x] 8. `<dfn>` sayısı ve anlamı — brief 2 = 2 (CI sistemi, sinkrotron); makale 4 = 4 (bölge, önbellek zehirlenmesine, joker kayıtlara, biçimsel doğrulama). İlk geçiş sırası EN ile aynı; tanımlar TR'de 64–113 karakter (≤140), yeni iddia yok, EN tanımın anlamını taşıyor. Makalenin frontmatter'ında (deck dahil) "bölge" geçmiyor.

Uzunluk ve hype (kontrol dışı, not): makale TR gövde 941 kelime (EN 1067; oran 0.89), kaynaklar dahil değil — 700–1100 içinde. Brief TR 620 kelime (EN 698). Hype kelimeleri ve Türkçe karşılıkları (devrim, çılgın, oyunun kurallarını değiştiren vb.) taranmış: yok.

KARAR gerekçesi: red sebebi yok. Anlam değişikliği, eklenen ya da kaybolan iddia, kaybolan "could" kipi, kaybolan atıf, değişen rakam ya da sürüm, dfn anlam kayması tespit edilmedi. Unbound farkı korunmuş.

Notlar (red gerekçesi değil; düzeltilmesi önerilir):
- `03-ozet.tr.md`, madde 5 (HEPS), 1. paragraf: EN "Chinese Academy of Sciences (CAS)" tam adı TR'de "CAS," olarak geçiyor, kısaltmanın açılımı düşmüş. Öneri: "Chinese Academy of Sciences (CAS)," olarak yaz. Anlam değişmiyor; kaynak link metni de tam adı taşıyor.
- `04-makale.tr.md`, frontmatter `deck:` 173 karakter (EN 132). Deck'te uzunluk kuralı yok; kabul. İstenirse kısaltılabilir.
- `04-makale.tr.md`, "Açık sorular" ve "açık" sözcüğü: bu bağlamda "open" anlamında, ama makalenin ana konusu "açık" (flaw) olduğu için okurda karışabilir. Kabul; isteğe bağlı olarak "Çözülmemiş sorular" yazılabilir.
- `04-makale.tr.md`, Kaynaklar 1 ve 2: makale başlığı İngilizce bırakılmış ("A Valid Signature in the Wrong Zone", "Mind the Gap"). Kaynak adı olduğu için çeviri hatası sayılmaz.

Ders: Çeviri turunda EN ile TR arasındaki rakam dizilerini ve URL kümelerini betikle karşılaştırmak, paragraf sayısından bağımsız olarak kayıpları hızlı yakalıyor.
