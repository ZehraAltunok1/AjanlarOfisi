## Media round 1 — 2026-12-23T13:59:28+03:00
KARAR: kabul
- [x] 1. Kaynak → Bülten maddeleri (EN 7 + Deep Dive, TR 7 + Deep Dive), LinkedIn (EN/TR) ve Thread (EN/TR) yayınlanmış `2026-12-22-brief` ve `2026-12-22-who-gets-the-cyber-capable-models` yazılarıyla birebir karşılanıyor. Rakamlar paketlerde yok (82,7 / 63,5 / 36,5, 91,44, 70 ajan, 3.000 ajan-saat) → uydurma veya yuvarlama riski yok. Tarihler (20 ve 21 Aralık, "within two days" / "İki gün içinde") kaynakla aynı. Deck cümlesi ("OpenAI hands its strongest exploit model to vetted customers" / TR karşılığı) kaynak deck'iyle birebir.
- [x] 2. Temkin → Tüm atıflar yerinde: "Anthropic says" (Thread 2/5), "OpenAI says" (Thread 3/5), "which it calls" (Newsletter, LinkedIn), "Satya Nadella wishes" (LinkedIn, Thread 4/5); TR "OpenAI'ye göre" (Thread 3/5), "Lansman sayfasına göre" (LinkedIn). "Our take:" / "Bizce:" yorum olduğu belli. Kaynakta 🟡 yok; tüm maddeler ✅. Nadella yazısı OpenAI duyurusuna yanıt gibi sunulmamış (EN/TR LinkedIn ve Thread'de "in response" / "karşılık" yok; giriş cümlesi iki yayını yan yana sıralıyor, yanıt değil).
- [x] 3. Tık tuzağı yok → ünlem yok (ayrıca `grep -v '<!--'` ile doğrulandı: içerikte 0), soru yok, abartı sıfat yok, BÜYÜK HARF yalnızca kısaltmalar/ürün adları (AI, GPT-6.2, W3C, TR: YZ yok, "Cyber", "Critical" kaynaktaki eşik adı).
- [x] 4. Sınırlar (node ile sayıldı; `<!-- -->` ve `{SITE}` yer tutucuları hariç, link 23 karakter):
  - Konu: EN 33 / TR 36 (≤ 60) ✓
  - Thread EN: 137 / 216 / 211 / 180 / 122 (5 gönderi, hepsi ≤ 280) ✓ ; TR: 150 / 262 / 225 / 190 / 125 (5 gönderi, hepsi ≤ 280) ✓
  - LinkedIn: EN 1022 / TR 1129 (link 23 sayılarak; link tam uzunlukta sayılsa bile EN 1057 / TR 1167, ≤ 1.300) ✓
  - Etiket: EN `#AI #Cybersecurity`, TR `#YapayZeka #SiberGüvenlik` (2) ✓
  - Newsletter giriş: EN 2 cümle, TR 2 cümle ✓; Deep Dive 1 cümle + link ✓
- [x] 5. Link ve beyan → Her parçada doğru dilde okuma linki (EN `{SITE}/posts/2026-12-22-…/`, TR `{SITE}/tr/posts/2026-12-22-…/`). Beyan satırları birebir: EN "Prepared by AI agents. Every claim sourced, every issue approved by an editor." TR "Yapay zekâ ajanları hazırladı. Her iddia kaynaklı, her sayıyı bir editör onaylar." LinkedIn sırası metin → etiket → beyan → link; dizide beyan ve link son gönderide (5/5) ✓
- [x] 6. İki dil → EN ve TR aynı kanalları (Newsletter 7 madde + Deep Dive, LinkedIn 3 paragraf + yorum, Thread 5 gönderi), aynı iddiaları ve aynı kaynak yapısını taşıyor. TR metin `blog/src/content/posts/tr/` yazılarına dayanıyor (ör. "Daybreak Blue", "kundakçılardan yangın söndürücü", "Lansman sayfasına göre", "Ne değişiyor" bölümü).
- [x] 7. Kopya ve gizlilik → `@` yok; Zehra'nın adı yok; alıntı yok (tek tırnaklı ifade "our strongest model for finding exploits" kaynaktaki OpenAI ifadesi ve atıfla birlikte, ≤ 15 kelime); başka yayının cümlesi/görseli yok; kişisel veri yok.
- [x] 8. Biçim → `## Newsletter`, `## LinkedIn`, `## Thread` başlıkları iki dosyada da var; her parçanın altında `<!-- Kaynak: ... -->` yorumu var; emoji 0 (✅/🟡 yok).

Notes (red değil, düzeltme zorunlu değil):
- Paket "Kaynak" yorumlarındaki bölüm adları yayındaki başlıklarla uyumlu; LinkedIn EN'de "defensive work goes through a Cyber Verification Program" yayındaki "defensive work goes through" ifadesini birebir taşıyor.
- EN Newsletter bullet "OpenWrt 25.12.7 fixes a critical flaw that allowed unauthenticated root commands": kaynakta bu, bildirenin gösterdiği bir durum; "allowed" geçmiş zaman, kabul edilebilir ama ileride "demonstrated by the reporter" eklemek daha temkinli olur (öneri, zorunlu değil).
- TR Thread 2/5 262 karakter (sınıra 18 karakter kala); ileride düzenlemede tekrar sayılmalı.
- Paket dosyaları git'te izlenmiyor (untracked); karar dosyanın bugünkü içeriğine göre verildi.
