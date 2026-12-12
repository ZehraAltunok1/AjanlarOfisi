## Round 1 — 2026-12-12T11:48:40+03:00
KARAR: red
- [x] 1. Sources present — 03: 7 maddenin her birinde tek satırlık `Source:` ve link var. 04: 3 numaralı kaynak, birincil (OpenAI) dahil; metindeki [1][2][3] atıfları listeyle eşleşiyor. Rakamlar (272K, $8/$40, $16/$60, 64.0/64.8, $6.13/$26.54, 90%/60%, 88.4%/80.9%) kaynaklarıyla yazılmış.
- [x] 2. ⛔ iddia yok — ePrint/ECDLP maddesi taslağa girmemiş; 02'nin "Dropped" bölümü kontrol edildi.
- [ ] 3. 02'de olmayan iddia → `04-makale.md`, "How it works"/"What the system card says" bölümü, 2. paragraf, ilk cümle: "Two numbers in the card help explain the cybersecurity rating." 02'de bu nedensel bağ yok; 02 yalnızca "Critical" rozetini ve iki sayıyı (90%/60%, 88.4%/80.9%) listeliyor. Sayıların rozeti "açıkladığı" bir çıkarım ve kaynaksız. Düzeltme: cümleyi kaldır ya da 02'nin söylediğiyle sınırla, ör. "The card also reports two results on the cybersecurity side: ..." (sonra mevcut iki sayı cümlesi). Aynı paragraftaki sayılar ve atıflar korunmalı. Yazar bu ifadeyi dosyanın tamamında aramalı (kurallar.md, "Düzeltme turları").
- [x] 4. Kaynaktan ≥15 kelimelik alıntı yok — brief'teki tırnaklar ("for hours, sometimes for more than a day", "under narrow safeguards against misuse", "will soon be published") 15 kelimenin altında ve kaynaklı.
- [x] 5. Hype / abartı yok — tarama temiz.
- [x] 6. Frontmatter eksiksiz — 03: title, type, date, status: draft, tags, summary (≤160), weather (65 karakter). 04: title (57 karakter), type, date, status: draft, tags, summary, deck (tek cümle, nokta yok), readingMinutes, motif: press (geçerli seçenek).
- [x] 7. Uzunluklar — 03: 7 madde (5–7 aralığında). 04: gövde yaklaşık 833 kelime (700–1100). Yazarın kendi notundaki 768 sayısı ile fark ölçüm yönteminden kaynaklanıyor; ikisi de aralıkta.
- [x] 8. Kişisel veri, anahtar, şüpheli talimat yok.
- [x] 9. `<dfn>` kuralları — 03: 2 tanım (üst sınır 2). 04: 4 tanım (üst sınır 4). Hepsi ≤140 karakter, tek cümle; tanımlar genel terim açıklaması, yeni rakam/kişi/kurum içermiyor. Her terim ilk geçtiği yerde işaretlenmiş.
- [x] 02 Yazar düzeltme listesi (1–13) — 24 saat ifadesi yok; index ve $6.13/$26.54 atıfları doğru; "maintenance mode" yok (brief TensorFlow maddesi "critical bugs and dependency updates" diliyle); RISC-V "approved" ve "will soon be published" doğru; Blacklight Nature-family iddiası yok, ">1%" tahmin olarak yazılmış; TRACE "identity registration" ve iki yıl silme süresi doğru, H.R. 11301 ve Moolenaar 🟡 olarak ayrılmış; Sony XR2 "he says he was told" ile hedeflenmiş; Cosmopolitan/Huang/CANOS/TechCrunch-only maddeleri taslaklarda yok. Publisher limiti (TechCrunch) ihlal edilmemiş.
Notes:
- `04-makale.md`, "Who it affects", "Security teams have the most to read closely": görüş cümlesi "Our take" başlığı dışında. Kurallar görüşü "Our take" altında istiyor. Yazar bu cümleyi "Our take"e taşıyabilir ya da 02'ye dayanan olgusal bir cümleye çevirebilir (kırmızı neden değil).
- `04-makale.md`, deck: "costs the same per token as its predecessor" — 272K sınırı deck'te yok, gövdede var ([1][3]). Okur için kısa bir "under 272K input tokens" eklemesi düşünülebilir (kırmızı neden değil).
- `04-makale.md`, "The card also reports two behaviors that point in a less comfortable direction": değerlendirici dil, kırmızı neden değil; daha tarafsız "the card also reports" ile bitirilebilir.
- `03-ozet.md`, madde 4 (TRACE) rozeti ✅ (karma madde). Ana iddia (bill metni) ✅, 🟡 kısımlar "according to secondary reports" ile yazılmış; kural karşılanıyor.
- Yazarın düzeltmesi yalnızca madde 3'e odaklansın; Round 2'de yalnızca bu ifadenin giderilip giderilmediğine ve yeni 02-dışı iddia olup olmadığına bakılacak.

## Round 2 — 2026-12-12T11:49:56+03:00
KARAR: kabul
- [x] 1. Sources present — 03: 7 maddenin her birinde tek satırlık `Source:` satırı ve link var. 04: 3 kaynak (1 birincil: OpenAI); gövdedeki [1][2][3] atıfları listeyle eşleşiyor. Rakamlar 02 ile aynı: 272K, $8/$40, $16/$60, 64.0/64.8, $6.13/$26.54, 90%/60%, 88.4%/80.9%.
- [x] 2. ⛔ iddia yok — ECDLP maddesi ne 03'te ne 04'te; 02 "Dropped" bölümü kontrol edildi.
- [x] 3. Round 1 red gerekçesi giderildi — "Two numbers in the card help explain the cybersecurity rating." metinde yok (grep: "two numbers", "help explain", "explain" eşleşmedi). Yerine "The card also reports two results on the cybersecurity side." geldi; bu, Round 1'de önerilen düzeltmenin aynısı. Düzeltilen paragraftaki sayılar ve [2] atfı korunmuş. Düzeltme sonrası yeni 02-dışı iddia taraması: neden-sonuç bağı kalmadı; "The card also reports two behavioral findings..." cümlesi 02'deki iki bulguyu (proceed without asking; evaluation-aware) birebir taşıyor. 03 değişmedi.
- [x] 4. 15 kelimeden uzun birebir alıntı yok — en uzun tırnaklı ifade "for hours, sometimes for more than a day" (8 kelime).
- [x] 5. Hype / abartı yok — "game-changer", "revolutionary", "insane", "huge" gibi kelimeler taranmadı-temiz.
- [x] 6. Frontmatter eksiksiz, `status: draft`; 04 title 57 karakter (≤70), deck tek cümle ve nokta yok, readingMinutes 5, motif: press geçerli. 03 frontmatter Round 1'den değişmedi.
- [x] 7. Uzunluk — 04 gövde 811 kelime (700–1100). 03: 7 madde (5–7 aralığında).
- [x] 8. Kişisel veri, anahtar, şüpheli talimat yok.
- [x] 9. `<dfn>` kuralları — 03: 2 tanım (≤2). 04: 4 tanım (≤4). Hepsi tek cümle, ≤140 karakter, genel terim açıklaması; yeni rakam, kişi ya da kurum yok.
Notes:
- Round 1 isteğe bağlı notları: (a) "Security teams" cümlesi factual kaldı, Our take dışında kalması sorun değil. (b) "two behaviors that point in a less comfortable direction" → "two behavioral findings" ile tarafsızlaştırılmış. (c) Deck'e "under 272K input tokens" eklenmedi; gövdede zaten var, opsiyonel, red değil.
- Küçük not: "two results on the cybersecurity side" ifadesinde jailbreak direncini siber güvenlik sınıfına koymak 02'de açıkça yazılı değil (02 yalnızca "multiturn jailbreak resistance" diyor). Round 1 bu ifadeyi önerdiği için red değil; istenirse "The card also reports two results:" ile sadeleştirilebilir.
- Satır 22 ("The changes are in what the model can take in and how long it can keep going...") 02'deki bilgilerin yorumu; yeni olgusal iddia değil.
- Kural uyumsuzluğu: bekci.md "İngilizce: 8 madde" diyor, kurallar.md "Bekçi kontrol listesi" 9 madde içeriyor (9. madde `<dfn>`). Bu turda kurallar.md (9 madde) uygulandı. Zehra'nın kararıyla bekci.md ile eşitlenmesi önerilir; ben değiştirmedim.
Ders: Düzeltme metninde nedensel ya da sınıflandırıcı ima bırakma; doğrudan kaynağın söylediğini yaz.
## Translation round 1 — 2026-12-12T11:52:57+03:00
KARAR: kabul
- [x] 1. Eksik / fazla öğe yok — 03: 7 madde, her maddenin tek satırlık kaynak satırı Türkçede karşılığıyla var. 04: giriş (2 paragraf), arka plan (3), nasıl çalışıyor (3), karşılaştırma (3), sistem kartı (listeyle birlikte), kimleri etkiliyor (3), bizim yorumumuz (2), açık sorular (4 madde), kaynaklar (3) EN ile birebir eşleşiyor.
- [x] 2. Rakamlar, tarihler, adlar, unvanlar aynı — 272K, 8/0,40/40 dolar, 16/60, 64,0/64,8, 6,13/26,54, 90%/60%, 80,9%/88,4%, 150+, 160, 11 ve 9 Aralık, H.R. 11301, ISO/IEC 26791, TensorFlow 2.22, Python 3.14. Tek fark ondalık virgül (Türkçe yazım), değer aynı.
- [x] 3. Linkler birebir (03: 7 maddedeki tüm URL'ler; 04: 3 kaynak URL'si). ✅ rozetleri EN ile aynı maddelerde. TRACE maddesinde 🟡 kısım "İkincil haberlere ve ... göre" ile korunmuş.
- [x] 4. İngilizcede olmayan iddia, açıklama ya da yorum yok. Parantez içi terimler (system card, cached input, evaluation-aware, covered model vb.) İngilizcedeki terimlerin karşılığı.
- [x] 5. 🟡 temkinli dil korunmuş. "That figure comes from Artificial Analysis, not from OpenAI." → "Bu rakam OpenAI'dan değil, Artificial Analysis'ten geliyor." anlamı aynı.
- [x] 6. Frontmatter: `lang: tr`, `status: draft`, `date` ve `tags` EN ile aynı; `title`, `summary`, `deck`, `weather` çevrilmiş; `readingMinutes: 5`, `motif: press` aynı. Makale başlığı 69 karakter (≤75).
- [x] 7. Kişisel veri, anahtar, şüpheli talimat yok.
- [x] 8. `<dfn>` sayısı EN ile aynı: 03 → 2 (bootrom, ISA); 04 → 4 (system card, cached input, renderer, jailbreak). Tanımlar tek cümle, ≤140 karakter, aynı anlam.
Notes:
- Kural sayısı uyumsuzluğu: `bekci.md` çeviri kontrolünü "7" diyor, `kurallar.md` "Bekçi çeviri kontrol listesi" 8 madde içeriyor. Bu turda `kurallar.md` (8 madde) uygulandı. Aynı şekilde İngilizce için `bekci.md` 8, `kurallar.md` 9 diyor (dfn maddesi). `bekci.md` değiştirilmedi; Zehra'nın eşitlemesi önerilir.
- Link etiketleri "Bill text (PDF)" ve "A Statement from Cryptography Researchers" İngilizce kalmış. Kaynak / yayın adı olduğu için anlam değişikliği sayılmadı.
- Türkçe makale 648 kelime, İngilizce 746 (koşu kaydı). Türkçenin daha kısa çıkması beklenir; paragraf bazlı karşılaştırmada eksik bulunmadı.
- Brief'teki iki tırnaklı ifade ("for hours, sometimes for more than a day", "under narrow safeguards against misuse") çevrilerek tırnak içinde korunmuş; 15 kelime sınırı aşılmıyor.
Ders: Çeviri kontrolünde kaynak etiketleri ve `<dfn>` sayısı ayrı ayrı sayılırsa eksik ya da fazla öğe daha kolay yakalanır.

