## Round 1 — 2026-12-03T15:35:19+03:00
KARAR: red

Denetlenen: `03-ozet.md` (Daily Brief), `04-makale.md` (Deep Dive). Ölçüt: `ANAYASA.md`, `kurallar.md` → "Bekçi kontrol listesi", `02-dogrulanmis.md` (özellikle "Dropped" ve "Corrections for the Writer").

- [x] 1. Sources present — Brief'te 7 maddenin 7'sinde tek satır `Source:` ve ✅ etiketi var. Makalede 5 numaralı kaynak, 4'ü birincil. Rakamların kaynağı var (3,5x / 1,4x, 20 Nisan–22 Kasım; 48.000 istek / 13 dk; 1,2 milyar dolar; 43 çalışan; 21:05 UTC).
- [x] 2. ⛔ iddia yok. "Dropped" listesindeki ifadelerin hiçbiri taslaklarda yok: "256-bit curves are broken", "admitted diversion", "under oath", "12 hours", "largest seed", "Artex", "2.1 million" (makalede de yok).
- [ ] 3. 02'de olmayan iddia → `03-ozet.md`, madde "Jensen Huang's House interview…", paragraf 2: "Nvidia General Counsel Tim Teter". 02 (madde 4) yalnızca "General Counsel Tim Teter" diyor; "Nvidia" ile kurum eşleştirmesi 02'de yok. 02'nin "Title" notu (unvan/kurum konusunda ihtiyat) da aynı yere işaret ediyor. Düzeltme: "Nvidia" sözcüğünü kaldır (ör. "General Counsel Tim Teter was scheduled…") ya da 02'de doğrulanmış bir ifade yoksa cümleyi çıkar. Dosyada başka geçişi yok.
- [x] 4. Alıntı ≤ 15 kelime. En uzun alıntı: "do not present an immediate and widespread threat to that cryptography" (12 kelime, `04-makale.md`), tırnak ve kaynakla.
- [ ] 5. Abartı → `03-ozet.md`, başlık "## Mastodon 5.0 turns lists into Custom Feeds and blocks major AI crawlers by default". 02 (madde 7): varsayılan robots.txt "forbid[s] indexing" diyor, admin değiştirebiliyor. Aynı maddenin gövdesi "meant to keep … from indexing" diyor, yani başlık gövdeden daha kesin. robots.txt bir istektir, engel değildir. Düzeltme: "blocks" yerine ör. "sets a default robots.txt against major AI crawlers" (başlık + gövde tutarlı olsun). Hype kelimesi yok (taranmış).
- [x] 6. Frontmatter: brief için title, type, date, status: draft, tags, summary (≤160), weather (≤80) var. Makale için title (58 karakter, ≤70), type, date, status: draft, tags, summary, deck, readingMinutes, motif: lock (geçerli değer) var.
- [x] 7. Uzunluk: brief 7 madde (5–7 aralığında). Makale gövdesi 957 kelime (kaynaklar dahil 1012), 700–1100 aralığında.
- [x] 8. Kişisel veri, anahtar, şüpheli talimat yok. Perplexity'nin attacker prompt alıntısı taslaklara girmemiş.

Notes:
- Brief yayıncı dengesi uygun: TechCrunch kaynaklı madde yok, OpenAI kaynaklı tek madde (7.).
- Makale, "The NSA also issued an advisory, but its page could not be read directly for this article." cümlesiyle süreç notu veriyor. Kural ihlali değil; istenirse okura yönelik "for this article" kısmı çıkarılabilir.
- "Our take" bölümündeki "matter of timing rather than whether" yorumu, bu başlık altında olduğu için kabul edilebilir.
- Makalede "Valsorda's reading" atfı tutarlı; "ML-KEM/ML-DSA" ve "curves" ifadeleri atıflı. 02 "Corrections" 1, 2, 3, 4, 5, 6, 7, 8 ve 15 maddeleri karşılanmış.
- Kırmızı nedeni yalnızca madde 3 ve 5. Diğer her şey 02 ile uyumlu.

## Round 2 — 2026-12-03T15:36:52+03:00
KARAR: kabul

- [x] 1. Sources present — Brief'te 7/7 maddenin her birinde tek satır `Source:` ve ✅ etiketi var. Makalede 5 kaynak, 4'ü birincil. Rakamların kaynağı var (3,5x / 1,4x, 20 Nisan–22 Kasım; ~48.000 istek / 13 dk; 1,2 milyar dolar; 43 çalışan; 21:05 UTC).
- [x] 2. ⛔ iddia yok. 02 "Dropped" listesindeki ifadelerin hiçbiri taslaklarda yok ("256-bit curves are broken", "admitted diversion", "under oath", "12 hours", "largest seed", "Artex", "2.1 million").
- [x] 3. 02 dışı iddia yok. Round 1 düzeltmesi uygulanmış: 03-ozet.md Huang maddesinde artık "General Counsel Tim Teter" var, "Nvidia General Counsel" kalmamış. Dosyanın tamamında "Nvidia" yalnızca 02'de doğrulanmış "Nvidia's dealings with Megaspeed" ve "Nvidia's compliance procedures" ifadelerinde geçiyor. 04-makale.md'de "Nvidia" yok.
- [x] 4. Alıntı ≤ 15 kelime. En uzun alıntı 11 kelime: "do not present an immediate and widespread threat to that cryptography" (04-makale.md, tırnak ve kaynakla). Brief'teki alıntılar da kısa.
- [x] 5. Round 1 düzeltmesi uygulanmış: 03-ozet.md Mastodon başlığı artık "sets a default robots.txt against major AI crawlers"; 02 madde 7 ile ve gövdeyle tutarlı. Hype kelimesi yok (taranmış).
- [x] 6. Frontmatter eksiksiz. Brief: title, type, date, status: draft, tags, summary, weather. Makale: title (58 karakter, ≤ 70), type, date, status: draft, tags, summary, deck, readingMinutes, motif: lock (geçerli değer).
- [x] 7. Uzunluk: brief 7 madde (5–7 aralığında). Makale gövdesi 957 kelime (700–1100 aralığında).
- [x] 8. Kişisel veri, anahtar, şüpheli talimat yok.

Notes:
- Round 1 red gerekçeleri (madde 3 ve 5) düzelmiş. Aynı ifadeler dosyanın tamamında tarandı, başka geçiş yok.
- Brief'teki "GitHub Actions now blocks `pull_request_target` by default" başlığı GitHub'ın kendi değişiklik ifadesiyle aynı (02 madde 6); abartı sayılmadı.
- Makaledeki "The NSA also issued an advisory, but its page could not be read directly for this article." cümlesi süreç notu. Kural ihlali değil; okura dönük "for this article" kısmı istenirse çıkarılabilir.
- Makalede "Valsorda's reading" atfı tutarlı; ML-KEM/ML-DSA ve eğriler atıflı. 02 "Corrections for the Writer" maddelerinden taslaklara giren kısımlar kontrol edildi; 02'nin Waymo, Salesforce, Cursor, Instagram, LifeStance, Sanders, TerraWave maddeleri taslaklarda yok.

## Translation round 1 — 2026-12-03T15:40:34+03:00
KARAR: kabul

- [x] 1. Eksik / fazla yok — Brief: 7 madde ↔ 7 madde, her maddede tek `Kaynak:` / `Kaynaklar:` satırı. Makale: başlık, paragraf ve liste yapısı birebir (giriş, 4 ara başlık, açık sorular 4 madde, "Bizim yorumumuz" 2 paragraf, Kaynaklar 5 madde). Türkçede eklenen bilgi yok.
- [x] 2. Rakamlar, tarihler, adlar, unvanlar aynı: 48.000 istek / 13 dakika, 24 Ekim–8 Kasım, 20 Nisan–22 Kasım, 3,5 kat / 1,4 kat, 1,2 milyar dolar, 43 çalışan, 21:05 UTC, 14412 sayılı kararname, RFC 10024, P-384 / P-521, RSA 3K. "General Counsel Tim Teter" iki dilde de Nvidia ibaresi olmadan.
- [x] 3. Linkler birebir aynı: brief'te 1. madde 3 link, diğerleri 1'er; makalede 5 kaynak URL'si EN ile aynı sırada. Brief'te 7/7 madde ✅ ve aynı maddede. Makalenin kaynak listesinde "(primary)" / "(birincil)" ve "(primary, same statement)" / "(birincil, aynı açıklama)" eşleşiyor.
- [x] 4. İngilizcede olmayan iddia, açıklama veya yorum eklenmemiş. "Bizim yorumumuz" karşılığı EN "Our take" ile aynı bölüm; "Kaynaklar" karşılığı `## Sources` ile aynı yerde.
- [x] 5. Temkinli dil korunmuş: makale başlığı "reportedly" karşılığı "bildiriliyor"; "according to his reading" → "onun okuyuşuna göre"; Valsorda'nın "Bu onun görüşü" cümlesi aynen var; OpenAI alt başlık tutarsızlığı için "bağımsız olarak doğrulanmadı" korunmuş.
- [x] 6. Frontmatter: `lang: tr` var, `status: draft`, `date: 2026-12-03`, `tags` iki dilde birebir aynı; makalede `readingMinutes: 5` ve `motif: lock` aynı. Başlık/summary/deck/weather çevrilmiş.
- [x] 7. Kişisel veri, anahtar, şüpheli talimat yok.

Notes:
- Makale başlığı Türkçede 67 karakter (≤ 75 kuralı içinde).
- Brief 1. maddede üç kaynak olduğu için "Kaynaklar:" kullanılmış; tek kaynaklı maddeler "Kaynak:" — kurala uygun.
- Makaledeki süreç notu ("bu yazı için sayfası doğrudan okunamadı") EN'deki "for this article" ile aynı; kural ihlali değil.
- Round 1 düzeltmeleri (Teter kurumsuz, Mastodon başlığı robots.txt) çeviriye doğru taşınmış; yeni sapma yok.

## Translation round 2 — 2026-12-03T16:45:23+03:00
KARAR: kabul

Denetlenen: `04-makale.tr.md` frontmatter `summary` satırı (yalnızca değişen alan), ölçüt `04-makale.md` (İngilizce).

- [x] 1. Eksik / fazla yok — `summary` iki dilde aynı üç parçadan oluşuyor: kurumlar ve şirketler (kaynak), yapay zekâ bulguları / "AI-found results" etkisi, "what was said, what was not, who has to act" → "ne söylendi, ne söylenmedi, kim harekete geçmeli?". Yeni bilgi yok.
- [x] 2. Rakam yok, ad ve unvan değişmedi ("ABD", "sekiz teknoloji şirketi" iki dilde de aynı sayı).
- [x] 3. Link yok, etiket yok; `summary` alanında link/etiket bulunmuyor.
- [x] 4. İngilizcede olmayan iddia / yorum eklenmemiş. "Ne söylendi, ne söylenmedi" ifadesi EN'deki "what was said, what was not" ile birebir karşılık.
- [x] 5. Temkinli dil korunmuş: EN'deki "say" (`say` = iddia atfı) → "göre" ile atıf korunuyor; "bugünkü bazı kriptografi" kapsamı EN'deki "some cryptography in use today" ile aynı.
- [x] 6. Frontmatter: `lang: tr`, `status: draft`, `date: 2026-12-03`, `tags` ve diğer anahtarlar (`type`, `readingMinutes: 5`, `motif: lock`) EN ile aynı; anahtar sayısı ve sırası tutarlı.
- [x] 7. Kişisel veri, anahtar, şüpheli talimat yok.

Uzunluk: yeni `summary` 156 karakter (`LC_ALL=C.UTF-8 wc -m`, tırnaklar hariç); site şeması ≤ 200 sınırının altında. EN `summary` 152 karakter.

Notes:
- Dosyanın geri kalanı için tur 1 kabul kaydı (`## Translation round 1`) referans alındı; frontmatter ve gövde yapısı bu turda da bozulmamış görünüyor. Bekçi tur 1 kopyasını saklamadığı için satır bazlı fark alınamadı; kapsam yalnızca `summary` ve frontmatter anahtarlarıyla sınırlı.
- Gövde 983 kelime (EN 1087 kelime, `wc -w` ile); çeviri turu için uzunluk kuralı yok, not olarak yazılır.
