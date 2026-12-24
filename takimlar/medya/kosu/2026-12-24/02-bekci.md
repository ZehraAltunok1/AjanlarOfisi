## Media round 1 — 2026-12-24T19:37:00+03:00
KARAR: kabul

Denetlenen: `01-paket.md` (EN) ve `01-paket.tr.md` (TR). Ölçüt: yayınlanmış `2026-12-24-brief.md`, `2026-12-24-how-a-valid-dnssec-signature-could-vouch-for-a-forged-answer.md` ve `tr/` karşılıkları. Paket değiştirilmedi.

- [x] 1. Kaynak — Bülten maddelerinin 7 konusu brief'in 7 başlığıyla birebir eşleşiyor. Rakamlar (47 kuruluş, 22 Temmuz 2026, 1.25.2, altı çözümleyici, dört ürün, 22 Aralık) yayınlanmış metinle aynı. LinkedIn ve dizi, Deep Dive'daki bilgileri doğru aktarıyor. EN ve TR aynı.
- [x] 2. Temkin — Paketteki hiçbir iddia 🟡 değil; yayınlanmış metinde ✅. Belirsiz iddia yok. "by our count" ibaresi bültende düşmüş ("most over advanced chips and computing"), ancak brief'teki 43/47 bilgisiyle çelişmiyor; yorum olarak işaretlenmesi gerekmiyor.
- [x] 3. Tık tuzağı yok — Ünlem, abartı sıfatı, BÜYÜK HARF vurgusu, emoji, "şok/inanılmaz/shocking/huge" yok. Dizi ve LinkedIn merak cümlesiyle açılmıyor; ilk cümleler bilgiyi veriyor.
- [x] 4. Sınırlar — Bülten konusu: EN 47, TR 45 karakter (≤ 60). LinkedIn (link 23 sayılarak, paragraf sonları 2 karakter): EN ≈ 1237, TR ≈ 1263 (≤ 1.300). Dizi (5 gönderi, 3–5 aralığında): EN 1/5 ≈ 204, 2/5 ≈ 224, 3/5 ≈ 274, 4/5 ≈ 211, 5/5 ≈ 126; TR 1/5 ≈ 243, 2/5 ≈ 247, 3/5 ≈ 266, 4/5 ≈ 228, 5/5 ≈ 129. Tüm gönderiler ≤ 280; en yakın EN 3/5 (≈ 274). Kesin sınır aşımı yok.
- [x] 5. Link ve beyan — EN linkler `{SITE}/posts/…`, TR linkler `{SITE}/tr/posts/…`, slug'lar dosya adlarıyla birebir. Beyan satırları kurallardaki metinle birebir (EN ve TR), bültende sonda, LinkedIn'de metin → etiket → beyan → link sırasında, dizide son gönderide.
- [x] 6. İki dil — TR paket EN ile aynı kanalları (Newsletter, LinkedIn, Thread), aynı 7 bülten maddesini, aynı 5 LinkedIn paragrafını ve aynı 5 dizi gönderisini taşıyor. TR metin yayınlanmış TR yazıya dayanıyor (ör. "Araştırmacıların test ettiği altı çözümleyici", "DNSSEC'teki boşluk" aynı yapıda). Eksik veya fazla iddia yok.
- [x] 7. Kopya ve gizlilik — @ etiketi, kişi adı, Zehra'nın adı, "ben/biz" yok. "Unit 42 belongs to Palo Alto Networks…" cümlesi bizim yayınlanmış yazımızdan; başka yayından cümle, logo, görsel yok. Kişisel veri yok.
- [x] 8. Biçim — `## Newsletter`, `## LinkedIn`, `## Thread` başlıkları EN ve TR dosyalarında yerinde; her parçada `Kaynak:` yorumu var; LinkedIn etiketi 2 (`#DNSSEC #Security` / `#DNSSEC #Güvenlik`).

Ek kontrol (yapay zekâ yazısı gibi okunma): delve, crucial, pivotal, robust, landscape, underscore, showcase yok. "not only… but also" yok. Anlamsız üçlemeler yok. Sonda özet yok (yalnızca kuralın istediği beyan satırı). Kalın yazı yok, emoji yok, uzun tire yığını yok. Kısa cümleler ("The attack has conditions.", "Fixes exist:") var; bu bir üslup tercihi, red sebebi değil.

Notes:
- LinkedIn "tek çıkarım" (EN ve TR): İlk cümle tek çıkarım olarak çalışıyor, ancak gövde 4 paragrafta Deep Dive'ın ana noktalarının neredeyse tamamını özetliyor. Kural ihlali sayılmadı; Zehra isterse gövdeyi kısaltabilir.
- Dizi 1/5: Deep Dive'ın giriş cümlesi kullanılıyor; "günün manşeti" (kurallar, Thread bölümü) bu sayıda brief'in ilk konusu (ABD kara listesi) olabilirdi. Kurallardaki ifade iki şekilde okunabilir; bu tur red sebebi yapılmadı. Ajan defterine kural önerisi olarak not düşülebilir.
- Paket yorum sayıları küçük sapma: EN LinkedIn yorumu "~1210" diyor, sayılan ≈ 1237; TR yorumu "~1270" diyor, sayılan ≈ 1263. İkisi de sınırın altında.
- TR dizi 3/5: "etkilenen dört üründe varsayılan böyle" anlaşılır ama biraz kopuk. Stil notu; değiştirilmesi zorunlu değil.
- Bülten EN maddesi "most over advanced chips and computing" (brief'teki "by our count" ibaresi düşmüş). Rakam değişmiyor; isteğe bağlı olarak "by our count" eklenebilir.
