# Bekçi — 2026-12-23

## Round 1 — 13:50
KARAR: kabul
- [x] 1. Kaynak linki ve rakam kaynağı: 7 brief maddesinin her birinde `Source:` satırı var; rakamlar (24 uydu, T+6:29, 22 saat, $15.000/gün, 161–37 / %81,3, 735/861, 427/781, 17 insan incelemesi, 19 saat, 82%, 93→0%, 98→88%) 02'de kaynaklı. Makalede her iddia [1]–[4] ile bağlı.
- [x] 2. ⛔ etiketli iddia yok (02'de 0 ⛔). Brief ve makalede 02'nin "Dropped" dışında kalan iddia yok.
- [x] 3. 02'de olmayan yeni iddia yok. Kontrol edilen noktalar: Apple "older versions" bilgisi yok, Starship "fully reusable" yok, Forgejo "fix" yok (yalnızca "no fix had been released when we checked"), Muse "end-to-end" yok, Model 7 ≠ Opus 5.6, "METR recommends" yok, "humans missed 861" yok, makalede Anthropic'in pretraining gecikmesi METR'ye bağlanmamış.
- [x] 4. Birebir alıntı: makalede yalnızca bir alıntı, "not observed any clear evidence of Model 7 attempting to create rogue internal deployments" (14 kelime, ≤15). Brief'te "an extremely sophisticated attack against specific targeted individuals" (9 kelime).
- [x] 5. Hype kelimesi yok (revolution, game-changer, insane, breakthrough vb. taranmış, bulunmadı).
- [x] 6. Frontmatter eksiksiz; `status: draft` her iki dosyada. Brief: summary ~141 karakter (≤160), weather 71 karakter (≤80). Makale: title 61 karakter (≤70), `deck` tek cümle, `readingMinutes`, `motif: press`, `## Sources` var.
- [x] 7. Brief: 7 madde (5–7 ✓). Makale: 1163 kelime, kaynaklar hariç (700–1100 hedefinin ~%6 üstü) → küçük sapma, red değil (bkz. Notes).
- [x] 8. Kişisel veri, anahtar, şüpheli talimat yok. "@" geçen tek yer, Forgejo/Codeberg'in herkese açık gönderi linkleri (`@forgejo`, `@Codeberg`), kişisel veri değil.
- [x] 9. `<dfn>`: brief 2 (sınır 2 ✓), makale 4 (sınır 4 ✓). Her tanım ≤ 103 karakter (≤140 ✓). İlk geçtiği yerler: blocking classifiers (giriş), rogue internal deployment (Background), red-teaming (Background), asynchronous monitoring (How the test worked); brief: sandbox escape, CI system. Tanımlar 02'deki terim tanımlarıyla uyumlu, yeni rakam/iddia yok.

Ek kontroller (02 bölümleri):
- "Caveats the article must carry": 5 maddenin 5'i de makalede (could/want ayrımı; zincir testi yapılmadı; insan saldırganların avantajı ve bunun yargı olduğu; Ekim–Kasım ve redaksiyon; kısmi erişim).
- "Deep Dive traps": tümü geçildi.
- "Corrections for the Writer": 1–5 (makale) ve 6, 7, 8, 9, 10, 11, 12, 16 (brief) uygulanmış; 13, 14, 15 (curl, OpenRouter, DeepMind) brief'te yok, dolayısıyla uygulanması gereken bir ifade yok.

Notes:
- Makale 1163 kelime (kaynaklar hariç, ~1219 dahil). Kural 700–1100 diyor; 1150 örneği de red sebebi değil. Editör isterse bir paragraf kısaltılabilir, zorunlu değil.
- Makale dfn "rogue internal deployment": "with weakened safeguards and no approval" ifadesindeki "no approval" Anthropic'in değil METR'nin tanımından (02 "full RID" maddesi). Anlamı değiştirmiyor; ileride tanımı "without human approval" diye daha açık yazmak tercih edilebilir.
- Brief hava satırı "Two clean catches…" — ton olarak kabul edilebilir, hype değil.
- Makalede "We found no direct public reply…" editoryal "we" kullanıyor; kabul edilebilir.
- Brief'te ServiceNow maddesi için "limited exploitation" kelimesi tırnaksız, "ServiceNow says it saw limited exploitation before the fix" — CVE kaydındaki ifadeyle (`limited exploitation of this vulnerability prior to remediation`) uyumlu.
- Yayıncı sınırı: CISA iki maddede (Apple, ServiceNow) = 2 ✓; diğer yayıncılar en fazla 1.
- Kural sayısı: `bekci.md` "8 madde" diyor, `kurallar.md` güncel 9 madde. Bu turda 9 madde uygulandı (kurallar.md öncelikli).

## Translation round 1 — 13:52
KARAR: red — 03-ozet.tr.md, Meta / Muse Network maddesi (satır 43): "kullanıcıya soruyor" ifadesi İngilizcede yok. 03-ozet.md satır 42 yalnızca "by default, Muse checks before going beyond that" diyor, muhatap belirtmiyor. Düzeltme: "Muse varsayılan olarak bunun ötesine geçmeden önce kontrol ediyor." (ya da "denetliyor"). Dosyanın tamamında "kullanıcıya" eklemesi olup olmadığına bakılıp yalnızca bu cümle değiştirilsin.
- [x] 1. Eksik/fazla: brief 7 madde ↔ 7 madde; makale başlık, alt başlık, paragraf, liste ve kaynak sayısı İngilizceyle eşit (4 kaynak; üç örnek; dört kısıt; iki açık soru). Atlanan ya da eklenen paragraf yok.
- [x] 2. Rakamlar, tarihler, adlar, unvanlar aynı. Brief: CVE-2026-145459, CVE-2026-138442, 27.3.1, 19/21/22/23/25 Aralık, 24 uydu, 15.000 dolar (EN "up to $15,000"), 161–37 / %81,3, S9934-A, 17 grup. Makale: 861/735/%85, 455/424/%93, 406/311/%77, 17, 781/427/%55, 5, 19 saat, 82%, 13 Kasım, 98→88, 93→0, on ayarlama turu, 8 Ekim–11 Aralık, 19 Kasım, 5 karartma, Mart 2026, 10 ve 21 Aralık, Model 7, Claude Fable 5.2.
- [x] 3. Linkler aynı sayıda ve aynı URL: brief 7 madde (Source/Kaynak satırları birebir); makale 4 kaynak URL'si birebir; metin içi [1]–[4] atıfları EN ile aynı paragraflarda. Tüm maddeler ✅, 🟡 madde yok; etiketler EN ile aynı.
- [ ] 4. İngilizcede olmayan iddia: 03-ozet.tr.md satır 43 "kullanıcıya soruyor" → yukarıdaki düzeltme. Başka satırda ek iddia, açıklama ya da yorum bulunmadı.
- [x] 5. 🟡 madde yok. Makalede hedge'ler birebir korunmuş: "reasonable chance … if they had been motivated to", "somewhat unlikely", "may still leave some logs", "could easily start", "could guess". Atıflar ("METR says", "METR's judgment", "Anthropic says", "Meta says") aynı yerde.
- [x] 6. Frontmatter: `lang: tr` (iki dosyada), `status: draft`, `date` ve `tags` EN ile aynı; title, summary, deck, weather çevrilmiş; `readingMinutes` 5 ve `motif: press` aynı.
- [x] 7. Brief 7 madde (5–7 ✓). Makale: kaba sayım ~1114 token (`wc -w`, işaret ve atıflar dahil; kelime sayısı bundan biraz az; 700–1100 hedefinin üstüne çok az çıkıyor, red sebebi değil). Türkçe başlık 61 karakter (≤75 ✓).
- [x] 8. Kişisel veri, anahtar, şüpheli talimat yok.
- [x] 9. dfn sayısı: brief 2 ↔ 2 (sandbox escape, CI sistemi); makale 4 ↔ 4 (engelleyici sınıflandırıcı, kaçak iç dağıtım, kırmızı takım testi, eşzamansız izleme). Tanım uzunlukları ≤140 (en uzunu ~131). Tanımların anlamı EN ile aynı.

Notes (red sebebi değil):
- Makale: "Anthropic yayını veto edemiyor ya da bulguları olumsuz oldukları için karartamıyordu": zaman kipi karışık ("edemiyor" / "karartamıyordu"). Anlam aynı; düzeltme zorunlu değil.
- "After about ten rounds of adjustment, METR recovered nearly all of the lost success rate": EN'deki öznesi (METR) TR'de de aynı. Kaynağın belirsizliği çeviride korunmuş.
- Kural sayısı: `bekci.md` "çeviri: 7" diyor, `kurallar.md` güncel çeviri listesi 8 madde. Bu turda 8 madde uygulandı (kurallar.md öncelikli).

## Translation round 2 — 13:53
KARAR: kabul
Tur 1 red gerekçesi giderildi: 03-ozet.tr.md satır 43 artık "Muse varsayılan olarak bunun ötesine geçmeden önce kontrol ediyor" diyor; EN satır 42 "by default, Muse checks before going beyond that" ile eşleşiyor. "kullanıcıya" eklemesi kalmadı (dosyada kalan "kullanıcı" geçişleri EN'deki "users/user" karşılıkları). 04-makale.tr.md satır 27 "Anthropic yayını veto edemiyordu ya da … karartamıyordu" olarak düzeltilmiş; EN satır 26 "could not veto … or redact" ile zaman kipi ve anlam aynı.
- [x] 1. Eksik/fazla: değişmedi; brief 7 madde, makale paragraf/liste/kaynak sayısı EN ile eşit.
- [x] 2. Rakam, tarih, ad, unvan: değişmedi, aynı.
- [x] 3. Linkler ve ✅ etiketleri: değişmedi, aynı.
- [x] 4. İngilizcede olmayan iddia: yok. Muse cümlesi artık EN'deki belirsiz "checks" ile birebir; yeni ekleme görülmedi.
- [x] 5. 🟡 madde yok; hedge'ler ve atıflar korunmuş.
- [x] 6. Frontmatter: `lang: tr`, `status: draft`, date/tags aynı.
- [x] 7. Brief 7 madde; makale kaba sayım ~1114 token (tur 1'deki notla aynı; red sebebi değil).
- [x] 8. Kişisel veri, anahtar, şüpheli talimat yok.
- [x] 9. dfn sayısı 2↔2 ve 4↔4 değişmedi.

Notes: Yok (tur 1'deki zaman kipi notu giderildi).
