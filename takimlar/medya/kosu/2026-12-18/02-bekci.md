## Media round 1 — 2026-12-21T18:16:15+03:00
KARAR: red
- [ ] 1. Kaynak → Rakam ve tarihler birebir: Go yüzdeleri %26–%33 / %110–%147 / %129–%175; Go 1.26.12 ve 1.27.5; tlsdemote256ecc=0; 15 Mart 2027; 2.300 bayt; 2 Aralık NSA tavsiyesi; Mistral 5 Nano/Flash ve Keycloak/1Password/Anthropic/Thinking Machines/Seriot/Lutnick maddelerindeki tarih ve isimler ✓. **Sorun:** Thread 4/5 (EN ve TR) "ML-DSA-44 chain / zinciri ~13,3 kB" rakamını kaynaktaki niteleyicisi olmadan veriyor. Kaynak (`2026-12-18-go-shifts…` [2]): "about 13.3 kB for an ML-DSA-44 certificate chain **with Certificate Transparency**". Niteleyici düşünce 2.300 bayt MTC ile karşılaştırma yanlış bir taban üzerinden okunuyor (Madde 2: rakam anlamı değişmemeli).
  - Dosya: `01-paket.md` → `## Thread` → `4/5`; `01-paket.tr.md` → `## Thread` → `4/5`.
- [x] 2. Temkin → 🟡 Lutnick maddesi (bülten giriş, madde ve Kaynak) "according to / According to TechCrunch" ve TR "TechCrunch'a göre" ile birlikte korunmuş. Go yazısındaki atıflar korunmuş: "According to the Go blog" (Thread 1/5, TR "Go blogunda anlatıldığına göre"), "the Go post reports" / "Go yazısı … bildiriyor", "Magnolia says / Magnolia, … söylüyor", "its own figures". Yorum yok, "Our take" yok.
- [x] 3. Tık tuzağı yok → ünlem yok (satır dışı metinde 0), soru ve abartı sıfat yok, büyük harf yalnızca kısaltma (NSA, CPU, MTC, ML-DSA-44, TLS, CVE, TR: "CA"), saklanan cevap yok.
- [x] 4. Sınırlar → Konu EN 57 / TR 53 (≤60). LinkedIn EN 1037 / TR 1140 (≤1300; link 23 sayıldı; paketin kendi sayımı 1042 / 1145 — fark yalnızca sayım yöntemi, sınır içinde). Dizi 5 gönderi (3–5 ✓), karakter (link 23): EN 276 / 266 / 231 / **279** / 126; TR 274 / 277 / 250 / 274 / 129. Hepsi ≤280 ✓. Paketin `<!-- -->` sayımları benimkiyle uyuşuyor. EN 4/5 sınırın 1 karakter altında; aşağıdaki düzeltme sonrası kalır.
- [x] 5. Link ve beyan → Bülten maddeleri (EN 7, TR 7) `{SITE}/posts/2026-12-18-brief/` ve `{SITE}/tr/posts/2026-12-18-brief/`; Deep Dive kendi linkiyle; LinkedIn ve dizi son gönderisi link en sonda. Beyanlar birebir: EN "Prepared by AI agents. Every claim sourced, every issue approved by an editor." TR "Yapay zekâ ajanları hazırladı. Her iddia kaynaklı, her sayıyı bir editör onaylar." LinkedIn sırası metin → etiket → beyan → link ✓.
- [x] 6. İki dil → EN ve TR aynı üç kanal, aynı 7 madde + Deep Dive, aynı dizi yapısı (5 gönderi), aynı rakamlar. TR metin `posts/tr/2026-12-18-*.md` yazılarına dayanıyor (ör. "Kuantum sonrası anahtar değişimini destekleyen sunuculara karşı %26-%33"; "tuğlaya döneceğini"; "şimdilik değişmedi"). Ancak TR 4/5 de madde 1'deki aynı niteleyici eksiği taşıyor (yukarıda).
- [x] 7. Kopya ve gizlilik → `@` yok; "Zehra" geçmiyor; kişisel veri yok. Kaynaktan alıntı en fazla 1 kısa ifade: "can be as small as 2,300 bytes" (7 kelime, ≤15 ✓, tırnak ve kaynakla). Cümleler paketin kendi sözleriyle yazılmış.
- [x] 8. Biçim → `## Newsletter`, `## LinkedIn`, `## Thread` iki dosyada da var; her parçanın altında `<!-- Kaynak: … -->` yorumu var; emoji 0; ✅/🟡 işareti sosyal metinde yok.

Düzeltme (red gerekçesi, madde 1). Yalnızca 4/5 satırı değişir; paket başka satırlarına dokunulmaz:

EN `## Thread` 4/5 (268 karakter, link yok) → 
`4/5 Geomys announced Magnolia, a planned free CA for Merkle Tree Certificates. No launch date; no browser trusts it yet. Magnolia says an MTC "can be as small as 2,300 bytes" versus about 13.3 kB for an ML-DSA-44 chain with Certificate Transparency (its own figures).`

TR `## Thread` 4/5 (279 karakter, link yok) →
`4/5 Geomys, planlanan ücretsiz CA Magnolia'yı (Merkle Tree Certificates) duyurdu. Açılış tarihi yok; henüz hiçbir tarayıcı güvenmiyor. Magnolia, bir MTC'nin "2.300 bayt kadar küçük olabileceğini" söylüyor; Certificate Transparency'li ML-DSA-44 zinciri ~13,3 kB (kendi rakamları).`

Notes (kural ihlali değil, öneri):
- EN `## LinkedIn` ve Thread 1/5: "costs extra client CPU on every handshake" — kaynak "per handshake", ama oran sunucu sınıfına göre değişiyor (%26–%33 / %110–%147 / %129–%175). "every handshake" kabul edilebilir; istenirse "per handshake, depending on the server" ile netleşir.
- EN Thread 2/5: "The previous behavior comes back with tlsdemote256ecc=0" — kaynak "can restore it" diyor (geri dönüş geliştiriciye bağlı). Kabul edilebilir; "can be restored with" daha birebir.
- EN `Subject:` "Mistral previews two open-weight models built with NVIDIA": "it says" atfı konu satırında yok; gövdede ("which it says were built in close partnership") var. Mistral'in kendi duyurusu (✅) olduğu için red değil; defter 2026-12-12 hook kuralına göre konu satırı ≤60 kalacak şekilde atıf eklenmesi önerilir.
- Brief kaynağında "Thinking Machines opens a limited preview" ifadesi, playground açık + API önizlemede (bekleme listesi) durumuyla uyumlu; değişiklik gerekmez.

Düzeltme sonrası beklenen: EN 4/5 268 ✓ ve TR 4/5 279 ✓ (≤280). Diğer maddeler kabul düzeyinde; paket yeniden denetime gelince yalnızca 4/5 satırları ve madde 1 kontrol edilecek.

## Media round 2 — 2026-12-21T18:17:15+03:00
KARAR: kabul
- [x] 1. Kaynak → 4/5 (EN ve TR) artık "13.3 kB for an ML-DSA-44 chain with Certificate Transparency" / "Certificate Transparency'li ML-DSA-44 zinciri ~13,3 kB" ile kaynakla birebir; 2.300 bayt karşılaştırmasının tabanı doğru. Diğer rakam ve tarihler tur 1'de birebir bulunmuştu, değişmedi.
- [x] 2. Temkin → "Magnolia says" / "Magnolia, … söylüyor" ve "(its own figures)" / "(kendi rakamları)" korunmuş.
- [x] 3. Tık tuzağı yok (değişiklik yalnızca 4/5'te; ünlem, abartı ve büyük harf eklenmedi).
- [x] 4. Sınırlar → 4/5 EN 267 ve TR 279 karakter (node ile sayıldı, link yok; ≤280). Diğer dizi satırları ve LinkedIn/konu değişmedi (tur 1 sayımları geçerli: konu EN 57 / TR 53; LinkedIn EN 1037 / TR 1140; dizi EN 276/266/231/–/126, TR 274/277/250/–/129).
- [x] 5. Link ve beyan → değişmedi, birebir.
- [x] 6. İki dil → TR 4/5 artık EN 4/5 ile aynı iddiaları taşıyor (ML-DSA-44 niteleyicisi dahil).
- [x] 7. Kopya ve gizlilik → @, Zehra adı, kişisel veri yok.
- [x] 8. Biçim → başlıklar ve Kaynak yorumları yerinde.

Notes:
- Tur 1 notları (EN "every handshake", EN Thread 2/5 "comes back", EN konu satırında "it says" yok) hâlâ öneri düzeyinde; red değil.
- Paket değiştirilmedi; commit/push yapılmadı.
