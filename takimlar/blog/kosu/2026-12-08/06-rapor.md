# Günün raporu — 2026-12-08

**Durum:** onay bekliyor (Zehra). İngilizce: Bekçi tur 2 **kabul**. Türkçe: Bekçi çeviri turu 1 **kabul**.

| Adım | Ajan | Sonuç |
|---|---|---|
| Başlangıç | yayin-yonetmeni | Zamanlanmış koşu 12:30'da başladı (açılışta). Ön kontrol temiz. |
| Tarama | haber-avcisi | 29 sayfa (tavan 30) + 1 web araması, 15 aday. Şüpheli talimat yok. nytco.com otomatik erişime kapalı. |
| Doğrulama | dogrulayici | 10 ✅ / 5 🟡 / 0 ⛔. 5 🟡'nin hepsi yalnızca TechCrunch'a dayanıyor (brief'te en fazla 2). Deep Dive: iki eski Linux çekirdek açığı (4 birincil kaynak) + kaynaklı terim tanımları. Yazar'a 15 maddelik düzeltme listesi. blueorigin.com 429, help.doordash.com 403. |
| Yazım | yazar | Brief 7 madde (6 ✅, 1 🟡). Deep Dive "Two Old Linux Kernel Bugs, Two Very Different Risks" (~919 kelime, 4 kaynak, 3 `<dfn>`, motif `lock`). |
| Denetim | bekci (Haiku) | Tur 1 **red**: LG başlığı "after a cyberattack" diyordu, 02'de yalnızca 🟡 "potential intrusion". Tur 2 **kabul** ("after a possible cyber intrusion"). |
| Çeviri | cevirmen | "Günün Özeti — 8 Aralık 2026" (7 madde) + "İki Eski Linux Çekirdeği Hatası, Birbirinden Çok Farklı İki Risk" (64 karakter). TR brief summary ilk denemede 163 karakterdi, 159'a indirildi. |
| Çeviri denetimi | bekci (Haiku) | Translation round 1 **kabul** (8/8). |

## Brief maddeleri
1. Tesla and SpaceX end talks on a possible combination ✅ (SEC 8-K; %9 düşüş "according to TechCrunch")
2. Two long-hidden Linux kernel flaws, both now fixed ✅
3. TeamViewer patches a critical remote code execution chain ✅ (CVSS 10.0)
4. DoorDash breach data with about 273.9 million email addresses surfaces ✅ (HIBP)
5. Hex details how a researcher's AI agent broke into hex.pm ✅
6. GitHub launches Copilot Fusion, a multi-model agent mode ✅ (rakamlar GitHub'ın iddiası)
7. LG Energy Solution restarts most battery plants after a possible cyber intrusion 🟡

## Elenenler / yer bulamayanlar
⛔ yok. Yer bulamayan (TechCrunch sınırı ya da yer): Blue Origin yatırımı 🟡, NYT–Letterboxd 🟡, OpenAI okul saldırısı davaları 🟡, Allstate kesintisi 🟡, Pachocki "stopping point" ✅, Cohere Transcribe 2 ✅, tardigradlar/Mars ✅ (pencere dışı).
Avcı aşamasında alınmayanlar: Zoom codec "zero-day" (CVE yok, Zoom itiraz ediyor), Alpöge abc iddiası (yalnızca X), Nvidia–Mellanox Çin anlaşması, Suno etiket planı, MIT TR kriptografi analizi.

## Gözlemler (Yayın Yönetmeni)
- **TeamViewer maddesi** (EN + TR): "limits affected versions to partners that connected before" ifadesi bültenle birebir değil (bülten: etkilenen sürümlerdeki cihazlar yalnızca daha önce bağlanmış ortaklardan bağlantı kabul ediyor). Bekçi iki turda da not düştü, red sebebi saymadı. İstersen tek cümlelik düzeltme.
- **Brief başlığı "both now fixed"**: çekirdekte (upstream/stable) düzeltildi; IPv6 açığında birçok dağıtımın yaması Orca'nın 7 Aralık yazısına göre henüz bekliyordu. Makale bunu açıkça yazıyor; brief başlığı biraz iyimser.
- **"21-year-old"** (makale summary'si): Orca'nın ifadesi; 2.6.15 Ocak 2006 tarihli, yani ~20 yıl 11 ay. Kaynağın sözü, ihlal değil.
- Makale "Background" bölümünde port açığının CVE kaydının 7 Aralık'ta yayımlandığı yazıyor; 02 ile tutarlı.
- Linkler iki dilde birebir aynı (brief ve makale). Dört taslak da `status: draft`.
- Brief'te TechCrunch iki maddede (Tesla ikincil link olarak, LG tek kaynak).
- Süre: ~16 dakika (12:30 → ~12:46).

## Zehra'ya
Taslaklar: `03-ozet.md`, `04-makale.md`, `03-ozet.tr.md`, `04-makale.tr.md`. "onayla" → Yayıncı iki dili birlikte yayınlar.
"reddet: <gerekçe>" → defter'e ders olur.
