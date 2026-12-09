# Bekçi denetimi — 2026-12-09

Denetlenen: `03-ozet.md` (Daily Brief, 7 madde), `04-makale.md` (Deep Dive, HashiCorp CI ihlali).
Ölçüt: `02-dogrulanmis.md` ve `takimlar/blog/kurallar.md` → "Bekçi kontrol listesi".
Önceki tur yok (bu ilk tur).

## Round 1 — 2026-12-09T22:23:48+03:00
KARAR: kabul

**03-ozet.md (Daily Brief)**
- [x] 1. Sources present — 7/7 maddede tek satırlık `Source:` var; rakamlar (CVSS 9.8, ~400 / ~250 / %5, <%0.006, 21 sn / 13 / 37 makine, 1K/2K/4K/8K) 02 ve bağlantılı kaynaklarda karşılığını buluyor.
- [x] 2. ⛔ iddia yok — 02'de ⛔ = 0; brief'te 02'de ⛔ olarak işaretlenmiş bir madde kullanılmamış.
- [x] 3. 02 dışı iddia yok — her madde 02'deki "Claim / Notes" ile örtüşüyor. TechCrunch'a dayanan maddeler (7, 9, 10, 15) brief'te kullanılmamış; 02'nin "en fazla 2" kısıtı aşılmıyor.
- [x] 4. Alıntı ≤ 15 kelime — tırnaklı alıntılar: "develop novel or improved methods to break widely used cryptography" (11 kelime), "active", "NemesIIS", "AI safety can't wait", "know your customer", "evading human control"; hepsi kısa ve kaynaklı.
- [x] 5. Hype yok — "revolutionary", "game-changer", "insane" vb. yok.
- [x] 6. Frontmatter eksiksiz, `status: draft`, `summary` 154 karakter (≤160), `weather` 63 karakter (≤80).
- [x] 7. Uzunluk — 7 madde (5–7 aralığında).
- [x] 8. Kişisel veri / anahtar / şüpheli talimat yok. 02: "No suspicious instructions found".
Notes:
- Madde 3 (Microsoft ASP.NET): 🟡 kısım "Searchlight says ... recorded" biçiminde atıf yapılmış; kurallardaki "reportedly / according to" diline tam uymuyor ama anlam değişmiyor. Kabul'ü engellemez.
- Madde 5 başlığı "could recover crypto-wallet keys within block times" biraz genelleyici: makale ve 02 "secp256k1 özel anahtarı" ve "çoğu kripto para biriminin blok süreleri" diyor. Gövde doğru; başlık için daraltma önerilir.
- Madde 1 başlığı "develop new attacks on widely used cryptography" 02'deki "cryptanalysis / widely used cryptography" önerisine uyuyor; gövdedeki alıntı ve 02 ile tutarlı.

**04-makale.md (Deep Dive)**
- [x] 1. Sources present — her gövde paragrafı [1]/[2]/[3] ile kaynaklanmış; `## Sources` listesi 3 kaynak (1 birincil: HashiCorp).
- [x] 2. ⛔ iddia yok. Araştırmacı iddiaları ("reportedly", "according to", "claim") ve HashiCorp'ın teyitleri ayrı tutulmuş.
- [x] 3. 02 dışı iddia yok — tarihler (Dec 5 / 7 18:51 / 8 21:49 / 9 16:13 UTC), "does not mean", ürün listesi, müşteri adımları (log, lock dosyası, resmî kanal, otomatik yükseltme) ve açık sorular 02 ile birebir.
- [x] 4. Alıntı ≤ 15 kelime — "does not mean" (3 kelime).
- [x] 5. Hype yok. "Our take" bölümü yorum olarak etiketli.
- [x] 6. Frontmatter eksiksiz: title (65 karakter, ≤70), type, date, status: draft, tags, summary, deck (tek cümle, nokta yok), readingMinutes, motif: lock (güvenlik — kurallarla uyumlu).
- [x] 7. Uzunluk — gövde 937 kelime (700–1100 aralığında); yapı giriş → başlangıç → teyitler → kimleri etkiliyor → yorum → açık sorular → kaynaklar.
- [x] 8. Kişisel veri / anahtar / şüpheli talimat yok. IOC (IP/alan adı) yazılmamış; token'ların yalnızca adları geçiyor, değerleri yok.
- [x] 9. `<dfn>` kuralı — makalede 4 terim (HCP Terraform, CI, secret masking, dependency lock file; sınır 4), brief'te 1 (sınır 2). Her tanım ≤ 140 karakter (en uzunu 80), yeni iddia/rakam içermiyor, 02'deki "source-backed term definitions" ile örtüşüyor.
Notes:
- "the bulletin has been updated three times in three days" ifadesi 02'deki "three dated updates" notundan geliyor, ama makalenin kendi numaralandırmasıyla ("second update", "third update") çelişiyor: Dec 7 ilk yayın + Dec 8 + Dec 9 = bülten iki kez güncellenmiş, üç kez değil. Red sebebi değil; "updated twice after its first posting on December 7" gibi bir düzeltme önerilir.
- "Orca Security ... said ... about a dozen repositories; Orca said at least 12" ifadesi okura iki farklı sayı veriyor; kaynaktaki haliyle aynı, sadece not.

Karar gerekçesi: Kontrol listesinin 9 maddesinde de somut kural ihlali bulunmadı. Notlar düzeltme gerektirmiyor.

## Bitti

## Translation round 1 — 2026-12-09T22:27:30+03:00
KARAR: kabul

**03-ozet.tr.md (Günün Özeti) ↔ 03-ozet.md**
- [x] 1. Ne eksik ne fazla — 7/7 madde, her maddede headline + gövde (2 cümle) + kaynak satırı İngilizcedeki gibi; eklenen/atlanan cümle yok.
- [x] 2. Rakamlar, tarihler, adlar — %0,006, 21 saniye, 13/37 makine, 1K/2K/4K/8K, %5, ~400, ~250, CVSS 9.8, 5/8/9 Aralık, 2027, 18 yaş ve adlar (Searchlight, Searchlight Cyber, Brad Smith, Adobe, Comfy, Figma Weave) birebir.
- [x] 3. Linkler ve etiketler — 7 maddede URL'ler İngilizceyle aynı sayıda ve aynı sırada; her maddede tek `· ✅`. Çoklu kaynakta `Kaynaklar:`, tekli kaynakta `Kaynak:` kullanılmış.
- [x] 4. Eklenen iddia/yorum yok — tüm cümleler İngilizceden birebir karşılanıyor.
- [x] 5. 🟡 temkin dili — brief'te 🟡 etiketli madde yok; madde 3'teki "istismar tartışmalı / Searchlight Cyber söylüyor" ayrımı korunmuş.
- [x] 6. Frontmatter — `lang: tr`, `status: draft`, `date`, `tags` İngilizceyle aynı; `title`, `summary`, `weather` çevrilmiş.
- [x] 7. Kişisel veri / anahtar / şüpheli talimat yok.
- [x] 8. `<dfn>` — İngilizce 1, Türkçe 1 (HCP Terraform); tanım anlamı aynı.

**04-makale.tr.md (Derinlemesine) ↔ 04-makale.md**
- [x] 1. Ne eksik ne fazla — giriş, "Nasıl başladı", "HashiCorp'un doğruladıkları", "Kimleri etkiliyor" (4 madde listesi), "Bizim yorumumuz", "Açık sorular" (4 soru), "Kaynaklar" (3 kaynak) yapısı ve paragraf sayısı İngilizceyle aynı.
- [x] 2. Rakamlar, tarihler, adlar — tarihler (5 Aralık, 7 Aralık 18.51 UTC, 8 Aralık 21.49 UTC, 9 Aralık 16.13 UTC), "Signore1", "six repositories"/"en az altı", "at least 12"/"en az 12", "3 kaynak" tutarlı. Saat ayracı `:` yerine `.` (Türkçe yazım), anlam değişmiyor.
- [x] 3. Linkler ve `[1]`–`[3]` atıfları aynı yerlerde; üç kaynak URL'si birebir aynı.
- [x] 4. Eklenen iddia/yorum yok. "Our take" → "Bizim yorumumuz" (kurala uygun).
- [x] 5. Temkinli dil korunmuş: "reportedly" → "bildirildiğine göre", "claim" → "iddia", "according to" → "…kaynak gösteren / söylüyor"; HashiCorp teyidi ile araştırmacı iddiası ayrı paragraflarda.
- [x] 6. Frontmatter — `lang: tr`, `status: draft`, `date`, `tags`, `readingMinutes: 5`, `motif: lock` İngilizceyle aynı; `title` 45 karakter (≤75), `deck` tek cümle, nokta yok, İngilizceyle aynı yapı.
- [x] 7. Kişisel veri / anahtar / şüpheli talimat yok. Token'ların yalnızca adları geçiyor, değer yok (İngilizcede de).
- [x] 8. `<dfn>` — makale 4/4 (HCP Terraform, CI, gizli bilgi maskeleme, bağımlılık kilit dosyası), İngilizceyle sayı ve anlam aynı; brief 1/1.

Notes (red değil, düzeltme önerisi; Yazar/Çevirmen kendi kuralına göre tam dosyada düzeltebilir):
- Makale, İngilizce taslaktan devralınan iki tutarsızlık taşıyor; TR'de de aynen duruyor: (a) "the bulletin has been updated three times in three days" / "üç günde üç kez güncellendi" — makalenin kendi "second/third update" anlatımıyla ve 02'deki "three dated updates" notuyla çelişiyor (1. Bekçi turu notu); (b) Orca "about a dozen" ve "at least 12" yan yana. İngilizce düzeltilince TR de aynı şekilde düzeltilmeli.
- Brief madde 5 başlığı ("kripto cüzdan anahtarlarını blok süreleri içinde çözebileceğini") İngilizce 1. tur notundaki gibi genelleyici; TR'de de aynı. Daraltma (secp256k1 özel anahtarı) önerilir.
- Brief madde 3 "Source:" satırında ✅ kalıyor; gövdede istismar tartışması doğru atfedilmiş (İngilizce 1. tur kabulüyle tutarlı).
- Türkçe makale ~825 kelime (İngilizce ~937); 700–1100 aralığında.

Karar gerekçesi: Çeviri kontrol listesinin 8 maddesinin tamamında anlam değişikliği, eklenen iddia, link/etiket farkı veya kişisel veri/anahtar tespit edilmedi. Tespit edilen notlar İngilizce taslaktan gelen ve red sebebi olmayan genel tutarsızlıklar.

## Bitti (çeviri turu 1)
