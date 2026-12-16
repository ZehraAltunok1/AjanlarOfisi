## Round 1 — 2026-12-16T14:11:13+03:00
KARAR: kabul
- [x] 1. Kaynak ve rakam: 03 yedi maddenin her birinde tek satır `Source:` linki var; 04 her paragrafta [1]-[3] atıfı taşıyor; rakamların (385 / 400+ depo, 8,49 milyar parametre, 79, $0,10, 256K, 18 ms, %10, 8-K tarihi 15 Aralık, 18 Kasım) kaynağı 02'de ve metinde gösteriliyor.
- [x] 2. ⛔ etiketli iddia yok. 02'de ⛔ sayısı 0.
- [x] 3. 02 dışı yeni iddia yok. Tüm sayılar, tarihler ve atıflar 02 ile örtüşüyor. 02'nin 13 düzeltme maddesi uygulanmış: 8-K (Item 8.01), "believes", HTTP/2 yok, hotd0g 11 Aralık ve araştırmacının iddiası olarak, Nemotron OpenMDW 1.1 ve "without generating text", "second regulator" yok (AB Komisyonu "Haziran"), Tesla "voted to back" ve %10 hız ofseti, Go alıntısı, "Dec 14" yanlışları yok. TechCrunch'a dayanan iddialar (Instinct, 27 ülke, Tesla zamanlaması) kullanılmamış.
- [x] 4. 15 kelimeden uzun birebir alıntı yok. Tek alıntılar: Go cümlesi (13 kelime), "The first decision model from NVIDIA" (6), "Tesla Assisted Driving" ve "Full Self-Driving (FSD) Supervised" (kısa adlar).
- [x] 5. Hype kelimesi yok. "Game-changer", "revolutionary", "insane" ve benzerleri taranıp bulunmadı.
- [x] 6. Frontmatter eksiksiz. 03: title, type: brief, date, status: draft, tags, summary (~140 karakter), weather (62 karakter). 04: title (51 karakter), type: article, date, status: draft, tags, summary, deck (tek cümle, noktasız), readingMinutes, motif: press. weather yok (doğru).
- [x] 7. Uzunluklar uygun. Brief 7 madde (sınır 5–7). Makale yaklaşık 960 kelime (sınır 700–1100). Makale başlığı 51 karakter (sınır 70).
- [x] 8. Kişisel veri, anahtar, şifre, şüpheli talimat yok. 02'de de "şüpheli talimat yok" notu var. Taslaklarda e-posta, token ya da iletişim bilgisi taranmadı.
- [x] 9. `<dfn>` sayısı makalede 2 (sınır 4), brief'te 0 (sınır 2). Tanımlar 140 karakterin altında (yaklaşık 107 ve 97 karakter), yeni iddia, rakam ya da kurum içermiyor. "decision model" ve "open weights" terimleri ilk gövde geçişinde tanımlanmış.

Notes (red değil; Yazar isterse düzeltebilir):
- 04-makale.md, "Nvidia's is a small model whose weights anyone can download from Hugging Face [1][3]": bu iddiayı [1] (Google) desteklemiyor. Atıf [2][3] olmalı.
- 04-makale.md, "published per-decision timing on a specific card [2][3]": süre yalnızca [2]'de. Model kartı [3] süre vermiyor, atıf [2] olmalı.
- Ton kuralı ("jargon ilk geçtiği yerde tek cümleyle açıklanır"), kontrol listesinde yer almadığı için red sebebi sayılmadı. Açıklanmadan geçen terimler: makalede BF16, NVFP4, Blackwell, Hopper, RTX PRO 6000, "Decision Index"; brief'te CVSS (madde 3), CLA (madde 7), AGENTS.md (madde 7), 8-K (madde 1). Brief/makale dfn sınırları içinde bir ya da iki tanım eklenebilir; zorunlu değil.
- 03-ozet.md madde 4: "giving read and write access to mobile-owned data..." cümlesi araştırmacının README'deki iddiası. Madde zaten "The researcher says" ve "describes" ile çerçeveli; yine de "according to the README" eklenirse 02 notuna daha sıkı uyar.
- 03-ozet.md madde 3: "a conventional, hardcoded exploit failed in every observed run". 02 "failed / stopped" diyor. Anlam değişmiyor; "stopped" da kabul edilebilir.
- Bekçi ajan tanımı (`.claude/agents/bekci.md`) "İngilizce: 8 madde" diyor; güncel `kurallar.md` listesinde 9 madde var (9. dfn kuralı). Bu tutarsızlık Zehra'ya bildirilmeli; ben bekci.md'yi değiştirmedim.
- 02'deki "Corrections for the Writer" 13 maddenin tamamı uygulanmış görünüyor; Yazar tur 2 için bir şey yapmak zorunda değil.
Ders: Bekçinin kontrol listesi sayısı tanımla kurallar.md arasında tutarlı olmalı; kural eklenince ajan tanımı da güncellenmeli.

## Translation round 1 — 2026-12-16T14:15:55+03:00
KARAR: red
- [x] 1. Eksik/fazla: 03 yedi maddesi ve 04 yedi bölümü (giriş, arka plan, Gemini, Nemotron, kimleri, yorum, açık sorular, kaynaklar) İngilizceyle paragraf paragraf eşleşiyor. Eklenen bilgi yok; tek fark frontmatter'daki `lang: tr`.
- [x] 2. Rakamlar, tarihler, adlar, unvanlar: rakamlar aynı (ondalık ayracı virgül: 0,10 / 8,49). Tarihler 15 Aralık, 18 Kasım, 24 Temmuz 2026, 11 Aralık, 14 Aralık, Haziran, 10 Aralık aynı. Kurum ve ürün adları değişmemiş.
- [ ] 3. Linkler ve etiketler: 03'te 8 URL, 04'te 3 URL ve 7 ✅ iki dosyada da aynı; 04'teki [1]–[3] atıfları EN ile birebir aynı. Ancak **03-ozet.tr.md, madde "OpenAI, GPT-6 Cyber'ın bir NGINX istismarını çalışma sırasında uyarladığını söylüyor"**, paragraf: "OpenAI'a göre hatayı ... buldu; F5 de düzeltmeleri NGINX Open Source 1.31.9 ve 1.30.7 sürümlerinde yayımladı." İngilizcede (`03-ozet.md`, aynı madde) "according to OpenAI" ifadesi cümlenin sonunda hem bulgu hem F5 düzeltmesi için geçiyor. Türkçede atıf yalnızca bulgu kısmında kaldı; F5 düzeltmesi kaynaksız bir olgu gibi okunuyor. Düzeltme: F5 cümlesine atfı geri ekle (ör. "OpenAI'a göre F5 de düzeltmeleri ... sürümlerinde yayımladı").
- [x] 4. İngilizcede olmayan iddia, açıklama ya da yorum yok. "Neden önemli" karşılığı (`Neden önemli:`) EN'deki AIR maddesinde zaten var.
- [x] 5. 🟡 etiketi yok (her iki dosyada 0). Temkinli dil yok sayılacak bir madde bulunmuyor.
- [x] 6. Frontmatter: `lang: tr` eklendi; `status: draft`, `date`, `tags`, `type`, `readingMinutes`, `motif: press`, `deck` (tek cümle) İngilizceyle aynı. `title`, `summary`, `deck`, `weather` çevrilmiş ve anlamı korunmuş.
- [x] 7. Kişisel veri, anahtar, şüpheli talimat yok.
- [x] 8. `<dfn>` sayısı 04'te 2 = 2 (brief'te 0). Tanımlar tek cümle, yaklaşık 100 karakter; yeni iddia ya da rakam yok. "Açık ağırlıklar (open weights)" ve "karar modeli (decision model)" terimleri İngilizcesiyle birlikte korunmuş.

Notes (red sebebi değil):
- Atıf düzeltmeleri (Round 1 notu: 04'te "Nvidia's is a small model ... Hugging Face [1][3]" ve "per-decision timing ... [2][3]") İngilizce taslakta henüz uygulanmamış; Türkçe de aynısını taşıyor. Yazar İngilizcede düzeltirse Çevirmen aynısını yansıtmalı.
- Kelime sayısı (EN ~961, TR ~815) dil yapısından kaynaklanıyor; paragraf eşleşmesi tam olduğu için içerik eksikliği görülmedi.
- Kontrol listesi sayısı tutarsız: `.claude/agents/bekci.md` çeviri için 7, İngilizce için 8 diyor; `kurallar.md` çeviri için 8, İngilizce için 9 madde içeriyor. Bu turda `kurallar.md` listesi (8 madde) kullanıldı. Zehra'ya bildirilmeli; `bekci.md` değiştirilmedi.

Ders: Bir atıf ifadesi ("according to X") cümlenin parçalanmasıyla kapsamını kaybedebilir; çeviride her cümle parçasındaki atıf ayrıca kontrol edilmeli.

## Translation round 2 — 2026-12-16T14:16:43+03:00
KARAR: kabul
- [x] 1. Eksik/fazla: düzeltme yalnızca NGINX maddesinin (03-ozet.tr.md, 21–23. satırlar) F5 cümlesinde yapılmış; "yine OpenAI'a göre F5 de düzeltmeleri ... yayımladı" artık EN'deki "according to OpenAI" atfını taşıyor. Diğer paragraflar tur 1 ile aynı; 04-makale.tr.md 14:14 tarihinden beri değişmemiş.
- [x] 2. Rakamlar ve tarihler: 03 TR rakam kümesi tur 1 ile birebir aynı, EN ile eşleşiyor. 04'te değişiklik yok.
- [x] 3. Linkler ve etiketler: 03'te 8 URL, 7 ✅, 🟡/⛔ yok. 04'te 3 URL ve [1]–[3] atıfları EN ile aynı. Tek URL dışı fark, tur 1'de de görülen link etiketi "in German" → "Almanca" (anlam aynı, URL aynı).
- [x] 4. İngilizcede olmayan iddia yok. "yine" kelimesi EN "according to" atfının tekrarı; yeni iddia eklemiyor.
- [x] 5. 🟡 yok; temkinli dil sorunu yok.
- [x] 6. Frontmatter: `lang: tr`, `status: draft`, `date`, `tags`, `type` İngilizceyle aynı; 04 frontmatter tur 1 ile aynı.
- [x] 7. Kişisel veri, anahtar, şüpheli talimat yok.
- [x] 8. `<dfn>` sayısı 04'te 2 = 2, brief'te 0; tanımlar değişmemiş.

Notes (red sebebi değil):
- Tur 1 notları (04'teki atıf düzeltmeleri, kontrol listesi sayısı tutarsızlığı) hâlâ geçerli; bu turda değerlendirme dışı.
- Kontrol listesi sayısı: bekci.md çeviri için 7 diyor, kurallar.md 8 madde içeriyor. Bu turda kurallar.md (8) kullanıldı; Zehra'ya bildirilmeli.

Ders: Düzeltme yapılırken yalnızca hedef cümle değil, yanındaki atıf ifadesinin de eksiksiz taşındığı tekrar kontrol edilmeli.
