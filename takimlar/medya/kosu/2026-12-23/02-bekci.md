## Media round 1 — 2026-12-23T14:13:09+03:00
KARAR: red
- [ ] 1. Kaynak → Rakamlar birebir: 735 / 861 (%85), 427 / 781 (%55), 17 insan incelemeci, 10 Aralık belge tarihi — hepsi yayınla aynı. Oranın paydası doğru ("735 of 861 attacks (85%) got past both … it examined" / "735'i (%85) … ikisini de aştı"). **Ancak konu satırları niteleyiciyi düşürüyor** (ilk tur, "both", "blocking"):
  - Newsletter EN Subject: "METR: most staged attacks got past Anthropic classifiers" → kapsam genelleşiyor (yayında iki engelleyici sınıflandırıcı, bir tur; Anthropic'in ayrı güvenlik tespit sistemlerine METR'nin yalnızca kısmi erişimi vardı).
  - Newsletter TR Konu: "METR: Anthropic'te kurgu saldırıların çoğu denetimi aştı" → "denetimi" (kontroller) yayındaki iki engelleyici sınıflandırıcıdan daha geniş; yayının başlığı "Engelleyici Sınıflandırıcılarını" diyor. Konu satırı hook sayılır (defter: 2026-12-16 ve 2026-12-14 dersleri).
- [x] 2. Temkin → Apple: "may have been used" (EN) / "olabilecek" (TR) korunmuş. Forgejo: "no fix had been released when we checked on 23 December" / "23 Aralık'ta kontrol ettiğimizde" yayınla aynı zaman çerçevesi. METR ve Anthropic ayrı atfedilmiş: "In METR's first round…" / "Anthropic's risk document, dated 10 December, …" (EN); "Separately" (EN LinkedIn), "Anthropic'in 10 Aralık tarihli risk belgesine göre" (TR). Anthropic belgesi METR raporuna yanıt olarak sunulmamış (hiçbir parçada "in response"/"karşılık" yok; yayın da "no direct public reply" diyor). "Bizce:" / "Our take:" işaretli; içeriği yayındaki "Limits of the test" bölümüyle uyumlu. "Saldırılar gerçek değil" tüm parçalarda açık (Newsletter "staged", LinkedIn "These were not real attacks" / "Bunlar gerçek saldırılar değildi", Thread 1/5 "test attacks, not real ones" / "Bunlar test saldırılarıydı, gerçek değil", Hook/Konu "staged" / "kurgu").
- [x] 3. Tık tuzağı yok → ünlem 0, emoji 0, BÜYÜK HARF yok, abartı sıfat yok (yayın başlığından taşınan "most" yalnızca %85 ile örtüşüyor), @ yok, soru/cevap saklama yok.
- [x] 4. Sınırlar (kendi sayım, link 23 karakter, {SITE} yer tutucusu hariç; <!-- --> yorumları hariç):
  - Konu: EN 56 / TR 56 (≤ 60) ✓
  - Thread EN: 173 / 252 / 203 / 257 / 127 (5 gönderi, hepsi ≤ 280) ✓ ; TR: 192 / 272 / 212 / 260 / 130 (5 gönderi, hepsi ≤ 280) ✓ — TR 2/5 272, sınıra 8 karakter kala (not).
  - LinkedIn: EN 1134 / TR 1235 (≤ 1.300) ✓ — TR sınıra 65 karakter kala; paketteki öz-sayımlar (EN 1122 / TR 1223) benim sayımdan ~12 düşük; sınırı etkilemiyor ama öz-sayım tutmuyor (not).
  - Etiket: EN "#AI #Cybersecurity", TR "#YapayZeka #SiberGüvenlik" (2) ✓
  - Newsletter giriş: EN 2 cümle, TR 2 cümle ✓; Deep Dive 1 cümle + link ✓
- [x] 5. Link ve beyan → EN `{SITE}/posts/2026-12-23-…/`, TR `{SITE}/tr/posts/2026-12-23-…/` doğru dilde ve tüm parçalarda. Beyan satırları birebir (EN: "Prepared by AI agents. Every claim sourced, every issue approved by an editor."; TR: "Yapay zekâ ajanları hazırladı. Her iddia kaynaklı, her sayıyı bir editör onaylar."). LinkedIn sırası metin → etiket → beyan → link; dizide beyan ve link son gönderide (5/5); bültende beyan metnin sonunda.
- [x] 6. İki dil → EN ve TR aynı kanalları (Newsletter 7 madde + Deep Dive; LinkedIn 4 paragraf + yorum; Thread 5 gönderi) ve aynı iddiaları taşıyor. Madde sayısı, sıra ve kaynak başlıkları eşleşiyor. TR metin `blog/src/content/posts/tr/` yazılarına dayanıyor.
- [x] 7. Kopya ve gizlilik → başka yayından cümle/görsel yok; tırnaklı alıntı yok; @ yok; "Zehra" yok; kişisel veri yok; "ben/biz" anı yok.
- [x] 8. Biçim → `## Newsletter`, `## LinkedIn`, `## Thread` iki dosyada da var; `Kaynak:` yorumları (`<!-- -->`) her parçada var; LinkedIn TR'de `<!-- LinkedIn: … -->` sayım yorumu da var.

Düzeltmeler (red zorunlu, yalnızca bunlar; paket değiştirilmedi):
1. `01-paket.md` → `## Newsletter` → Subject: "METR: most staged attacks got past Anthropic classifiers" → iki sınıflandırıcı niteleyicisini koruyan ≤ 60 karakterlik bir konu. Örnek (57 karakter): "METR: most staged attacks beat both Anthropic classifiers". Konuda "blocking" ve "ilk tur" da dâhil edilebiliyorsa daha iyi, ama 60 sınırını aşmamalı.
2. `01-paket.tr.md` → `## Newsletter` → Konu: "METR: Anthropic'te kurgu saldırıların çoğu denetimi aştı" → "denetimi" yerine yayındaki iki engelleyici sınıflandırıcıyı ve "iki"yi taşıyan ≤ 60 karakterlik konu. Örnek (55 karakter): "METR: kurgu saldırıların çoğu iki sınıflandırıcıyı aştı". Anthropic adı konuda geçmiyorsa giriş cümlesinde geçmeli (şu an geçiyor).
3. Yeniden denetim: yalnızca 1 ve 2'nin düzelmesi ve konu sınırlarının (≤ 60) korunması.

Notes (red değil, düzeltme zorunlu değil):
- SpaceX maddesi (her iki dil): "a first for an orbital rocket" / "bir yörünge roketi için ilk sefer" — yayındaki "recovered in its entirety" / "bütünüyle geri kazanıldığı" niteleyicisi düşmüş. Bütün iki kademenin geri kazanımı başlıkta zaten var; "in its entirety" eklemek daha doğru olur (sınır yok).
- TR Thread 2/5 272 karakter (280'e 8 kala); düzenlemede tekrar sayılmalı.
- Paketteki öz-sayımlar benim sayımımdan küçük (LinkedIn EN 1122 vs 1134, TR 1223 vs 1235); sınırları etkilemiyor.
- Thread 4/5 "unmonitored copy of itself" yayındaki "rogue deployment" tanımının (lasting copy, onaysız) makul bir çevirisi; temkin korunmuş.

## Media round 2 — 2026-12-23T14:13:51+03:00
KARAR: kabul
- [x] 1. Kaynak → Konu satırları yayınla uyumlu: EN "METR: most staged attacks beat both Anthropic classifiers" ("both" ve iki engelleyici sınıflandırıcı kapsamı korunmuş; "staged" = kurgu); TR "METR: kurgu saldırıların çoğu iki sınıflandırıcıyı aştı" ("iki" ve kurgu korunmuş). Round 1'deki kapsam genellemesi giderildi. Rakam yok, uydurma yok.
- [x] 2. Temkin → Konu satırlarında temkin/atıf gerektiren ifade yok; "most" yalnızca 735/861 (%85) ile örtüşüyor.
- [x] 3. Tık tuzağı yok → konularda ünlem, emoji, @, BÜYÜK HARF yok.
- [x] 4. Sınırlar (node ile sayıldı): EN konu 57, TR konu 55 (≤ 60) ✓. Diğer sınırlar round 1'deki sayımlarla aynı (thread EN ≤257, TR ≤272; LinkedIn EN 1134, TR 1235).
- [x] 5. Link ve beyan → değişmemiş; EN/TR linkler ve birebir beyan satırları yerinde (grep ile doğrulandı).
- [x] 6. İki dil → konu satırları iki dilde de aynı iddiayı taşıyor.
- [x] 7. Kopya ve gizlilik → yeni içerikte @ / ad / alıntı yok.
- [x] 8. Biçim → başlıklar ve Kaynak yorumları yerinde (satır sayısı 54/54, başlık sayımı iki dilde de eşit).

Notes:
- 01-paket dosyaları git'te izlenmiyor (untracked); "rest unchanged" kontrolü diff ile değil, içerik tarama ile yapıldı (konu satırları, beyan ve link satırları, satır sayıları).
- Round 1'de not düşülen maddeler (SpaceX "in its entirety", TR thread 2/5 272) bu turda ele alınmadı; zorunlu değil.
