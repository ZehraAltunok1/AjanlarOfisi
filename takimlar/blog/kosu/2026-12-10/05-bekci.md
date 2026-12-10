# Bekçi — 2026-12-10

## Round 1 — 2026-12-10T15:50:52+03:00
KARAR: red
- [ ] 1. Sources present → 04-makale.md, "## Not the first exit", 1. paragraf: "Cisco's OpenDNS left Belgium in 2025 and later returned" cümlesinde kaynak yok; cümlenin sonundaki [2] (TorrentFreak, Sep 17 2026, başlık "OpenDNS exit looms") bu iddiayı desteklemiyor. 02'de bu bilgi yalnızca "Notes" altında (Cloudflare maddesi, 38. satır) kaynaksız geçiyor; ✅/🟡 etiketi yok. Ayrıca Eylül 2026 başlığı "exit looms" (çıkış yaklaşıyor) derken 2025'te çıkıldığı iddiası açıklanmadan çelişiyor.
- [x] 2. ⛔ iddia taslağa girmiş mi → 02'de ⛔ 0; 03 ve 04'te ⛔ etiketli iddia yok.
- [ ] 3. 02'de olmayan yeni iddia → 04-makale.md, "## Not the first exit", 3. paragraf (44. satır): "In both Belgium and France ... the resolver operators responded by cutting off users by geolocation [1][4]." 02 yalnızca Cloudflare'in (Belçika) ve Quad9'ın (Fransa) hareketlerini veriyor; "resolver operators" genellemesi 02'de yok. Aynı yazı "## Who is affected" bölümünde "The sources used here do not describe how either company plans to respond in Belgium" diyor (Google ve Cisco için), yani metin kendi içinde çelişiyor. Ayrıca Belçika'daki kesinti Cloudflare için 2 Ocak 2027'de başlıyor; "responded by cutting off" geçmiş zaman olarak yanlış okunabilir.
- [x] 4. 15 kelimeden uzun birebir alıntı → Tırnak içi metinler: "should no longer be relied upon" (5 kelime), "inexact" (1 kelime), başlıklar ve tanımlar. Sorun yok.
- [x] 5. Hype / abartı → "revolution", "game-changer", "insane", "unprecedented", "first time" taranmadı-bulunmadı. "Not the first exit" başlığı 02'nin "not first, not rare" notuna uygun (abartısız).
- [x] 6. Frontmatter → 03: title, type brief, date, status draft, tags, summary (≈140 karakter), weather (61 karakter ≤80) tam. 04: title (44 karakter ≤70), type article, date, status draft, tags, summary, deck (tek cümle, nokta yok), readingMinutes 5, motif wire (geçerli seçenek), weather yok (doğru).
- [x] 7. Uzunluklar → 03: 7 madde (5–7 aralığında), her maddede tek satır Source ve ✅/🟡 etiketi (7/7). 04: 862 kelime (700–1100 aralığında). 04'te 4 kaynak, 1'i birincil (Cloudflare, Quad9, Nvidia ... ana makalede Cloudflare ve Quad9 birincil).
- [x] 8. Kişisel veri, anahtar, şüpheli talimat → Yok. 02'deki Cloudflare sayfa metaverisindeki ⚠️ talimat notu taslaklara girmemiş.
- [x] 9. `<dfn>` kuralı → 03: 2 tanım (sınır 2), 04: 4 tanım (sınır 4). Her biri ≤140 karakter, tek cümle, yeni iddia/rakam içermiyor. İlk geçtiği yerde kullanılmış ("DNS resolver", "10-Q", "ex parte", "IP geolocation", "hard-coded").

Ayrıca tarih, rakam ve adların tutarlılığı kontrol edildi: 10 Aralık, 2 Ocak 2027, Mart/Nisan 2025, 20 Ağustos 2026, 17 Kasım ve 24 Kasım 2026 (09:00 Paris), €100.000/gün ve €20 milyon tavan (ikisi de atfedilmiş), 27%/49%/43%, 11 risk faktörü (3'ten), $12,93 milyar, $15 milyon/$20 milyon, 6,5 ve 9,6 CVSS, 3.13.3-118, 8.0.3/7.6.9 — brief ile makale ve 02 arasında tutarlı.

Notes:
- Brief, "Engadget and TechCrunch describe it as the first moratorium bill from a Republican" cümlesinde TechCrunch'a link yok. 02 bu nitelemeyi her iki yayıncıya atfediyor; kaynak satırı Engadget'i gösteriyor. Kural ihlali değil, not.
- Brief Nvidia maddesinde "Huang's salary cut to $1" ifadesi 8-K'nın "net of benefit-contribution deductions" ayrımını yazmıyor; kısaltma anlamı değiştirmiyor.
- 04'te "Cloudflare says ... fines of up to €100,000 per day" ve TorrentFreak'in gün/€20 milyon ayrımı doğru atfedilmiş.
- Brief ve makalede terim tanımı olmayan "8-K", "KEV", "ARR" gibi kısaltmalar var; kural tanım zorunluluğu koymuyor, not.

Düzeltme önerisi (Yazar, dosyanın tamamında arasın):
- 04 "## Not the first exit" 1. paragraf: OpenDNS cümlesini kaldırın ya da kaynaklı hale getirin (birincil kaynak gerekir; 02'ye Doğrulayıcı eklemeli). Yalnızca "TorrentFreak's September headline said an OpenDNS exit loomed after the August ruling [2]" kalabilir.
- 04 "## Not the first exit" 3. paragraf: "the resolver operators responded by cutting off users by geolocation" ifadesini, 02'nin desteklediği şekilde yeniden yazın (ör. Cloudflare Belçika'da, Quad9 Fransa'da coğrafi konuma göre kesinti yapıyor/yapacak; Google ve Cisco için kesin bir şey söylemeyin).
- Yazar'ın yukarıdaki iki ifadeyi kontrol etmesi yeterli; brief'te OpenDNS geçmiyor.

Round 2 için beklenen: yalnızca bu iki maddenin düzelip düzelmediği ve yeni bir ihlal olup olmadığı.

## Round 2 — 2026-12-10T15:52:14+03:00
KARAR: kabul
- [x] 1. Sources present → 04: "Not the first exit" paragrafı yalnızca Quad9 (Fransa, 24 Kasım 2026) [4] ve Cloudflare'in Kasım 17 yazısı [3] ile destekleniyor. Yeni cümle "Cloudflare's Belgian cutoff starts on January 2, 2027 [1]; Quad9's French cutoff took effect on November 24, 2026 [4]" her iki tarihi de kaynağıyla veriyor. "Both decide whose queries to cut off by geolocation [1][4]" ifadesi [1] (Cloudflare: IP geolocation ile kesinti) ve [4] (Quad9: geoIP kullanıyor, "inexact") ile karşılanıyor. OpenDNS cümlesi ve buna bağlı atıf tamamen çıktı; metinde OpenDNS yalnızca kaynak listesindeki TorrentFreak başlığında kaldı (başlığın kendisi doğru).
- [x] 2. ⛔ iddia → Yok.
- [x] 3. 02'de olmayan yeni iddia → Yok. "resolver operators responded" genellemesi kaldırılmış; Google ve Cisco için "sources ... do not describe how either company plans to respond" cümlesi ile çelişki kalmadı. "follows a similar move by another resolver operator in another country" 02'deki Quad9 Fransa bilgisiyle uyumlu.
- [x] 4. 15 kelimeden uzun alıntı → Yok ("inexact" tek kelime; kaynak başlığı 8 kelime).
- [x] 5. Hype → Yok.
- [x] 6. Frontmatter → Eksiksiz; status draft; motif wire; readingMinutes 5; deck tek cümle, nokta yok. Deck "Cloudflare is not the first resolver to leave a European country" 02 ile uyumlu: Quad9 Fransa'dan çıktı (02, Quad9 maddesi). Deck'teki "not the first" ifadesi tek bir örnekle (Quad9) destekleniyor; 02'nin "not first, not rare" notuna aykırı değil.
- [x] 7. Uzunluk → 848 kelime (700–1100).
- [x] 8. Kişisel veri, anahtar, şüpheli talimat → Yok.
- [x] 9. <dfn> → 4 tanım (sınır 4), her biri tek cümle, ≤140 karakter, yeni iddia/rakam yok. Tanımlar değişmedi.

Tutarlılık: 04'teki tarih ve rakamlar (10 Aralık 2026, 2 Ocak 2027, 24 Kasım 2026 09:00 Paris, €100.000/gün ve €20 milyon tavan - ikisi de atfedilmiş, 90 dk, 100 alan adı) 02 ve 03 ile tutarlı. 03-ozet.md bu turda değişmedi (Round 1'de temiz bulundu).

Notes:
- "Both decide whose queries to cut off by geolocation" ifadesi anlam olarak doğru ama biraz garip okunuyor; Yazar isterse "Both cut off users by their IP geolocation" gibi sadeleştirebilir. Red değil.
- Kaynak [2] (TorrentFreak) hâlâ Belçika mahkeme süreci için kullanılıyor; doğru.

## Translation round 1 — 2026-12-10T15:55:43+03:00
KARAR: kabul
- [x] 1. Eksik/fazla madde → 03-ozet.tr.md ve 04-makale.tr.md, İngilizce 03/04 ile paragraf paragraf eşleşiyor (brief 7 madde; makale tüm bölümler, deck, summary ve başlık). Atlanan ya da eklenen cümle yok. Link sayıları aynı (brief 12, makale 4) ve atıf dizisi [1]…[4] birebir aynı.
- [x] 2. Rakamlar, tarihler, adlar, unvanlar → 25 Ekim, 9 Aralık, 12,93 milyar $, 11/3 risk faktörü, %27/%49/%43, 0,33/2,9/0,97, 20 Ağustos 2026, 24 Kasım 2026 09:00 Paris, 100.000 €/gün, 20 milyon € tavan, %150, 90 dk, 100 alan adı, CVSS 6,5/9,6, sürüm numaraları birebir.
- [x] 3. Linkler ve etiketler → 12/12 ve 4/4 URL birebir aynı. Brief 7 maddede etiketler İngilizceyle aynı (6 ✅, 1 🟡: Hawley). Çoklu kaynak satırlarında "Kaynaklar:" kullanılmış, tek kaynakta "Kaynak:".
- [x] 4. İngilizcede olmayan iddia/açıklama/yorum → Yok. "Derinlemesine yazımızda" İngilizcedeki "Our Deep Dive has the details" karşılığı.
- [x] 5. 🟡 temkinli dil → Hawley maddesinde "Bildirildiğine göre" ve "Engadget'e göre" korunmuş; makalede "Cloudflare says" ve "According to TorrentFreak" atıfları korunmuş.
- [x] 6. Frontmatter → lang: tr, status: draft, date ve tags İngilizceyle aynı; readingMinutes 5 ve motif wire aynı; title, summary, deck, weather çevrilmiş. Makale başlığı 46 karakter (≤75).
- [x] 7. Kişisel veri, anahtar, şüpheli talimat → Yok.
- [x] 8. <dfn> → brief 2/2 (sınır 2), makale 4/4 (sınır 4). Terimler ilk geçtiği yerde, tanımlar aynı anlamda (DNS resolver, 10-Q, ex parte, IP geolocation, hard-coded); ≤140 karakter, yeni iddia yok.
Notes:
- Terminoloji: Çevirmen "AI" için "YZ" kullanmış (03-ozet.tr.md, "YZ veri merkezi moratoryumu" ve "YZ ajanları" ifadeleri). kurallar.md bu kısaltma için bir madde içermiyor; red sebebi sayılmadı. Önceki günlerin Türkçe yazıları "yapay zekâ" kullanıyor (blog/src/content/posts/tr/); tutarlılık kararı Zehra'nın.
- Uzunluk: makale TR 783 kelime, EN 904 (sayım yöntemine bağlı). Bölüm ve paragraf eşleşmesi tam; kural aralığı (700–1100) içinde.
