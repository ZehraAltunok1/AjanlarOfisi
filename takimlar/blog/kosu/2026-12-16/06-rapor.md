# Günün raporu — 2026-12-16

**Durum:** onay bekliyor (Zehra). İngilizce: Bekçi tur 1 **kabul**. Türkçe: çeviri turu 1 **red**, çeviri turu 2 **kabul**.

| Adım | Ajan | Sonuç |
|---|---|---|
| Başlangıç | yayin-yonetmeni | Zamanlanmış görev 07:00 için kuruluydu, 13:57'de çalıştı. 15 Aralık'ta koşu yok (son yayın 14 Aralık). |
| Tarama | haber-avcisi | 24 sayfa + 9 alan adı sınırlı arama, pencere ~48 saat. 15 aday + 5 yedek (yedekler doğrulanmadı, kullanılmadı). Şüpheli talimat yok (AIR raporundaki zararlı hook/workflow örnekleri kopyalanmadı). |
| Doğrulama | dogrulayici | 15 madde: 15 ✅ / 0 🟡 / 0 ⛔. #7 CMA, #9 Tesla ve #15 NemesIIS maddelerinde yalnızca TechCrunch'a dayanan 🟡 alt iddialar var. Allstate 8-K (Item 8.01) EDGAR'da bulundu, hotd0g tarihi 11 Aralık. Deep Dive: decision models. 13 maddelik düzeltme listesi. |
| Yazım | yazar | Brief 7 madde (7 ✅, TechCrunch linki yok). Deep Dive "Decision Models Arrive: Scores Instead of Sentences" (~925–960 kelime, 3 birincil kaynak, 2 `<dfn>`, motif `press`). |
| Denetim | bekci (Haiku) | Tur 1 **kabul**. Notlar: 2 atıf numarası hatası, açıklanmamış jargon, kontrol listesi sayısı tutarsızlığı. |
| Çeviri | cevirmen | "Günün Özeti — 16 Aralık 2026" + "Karar Modelleri Geldi: Cümle Yerine Puan" (40 karakter). |
| Çeviri denetimi | bekci (Haiku) | Çeviri turu 1 **red**: TR brief'teki NGINX maddesinde F5 düzeltmeleri cümlesindeki "OpenAI'a göre" atfı düşmüş. Çevirmen atfı geri ekledi ("yine OpenAI'a göre…"). Çeviri turu 2 **kabul**. |

## Brief maddeleri
1. Allstate tells the SEC it now believes its November outage came from AI-driven cyberattacks ✅
2. "AI-Hulud" worm spreads through coding-agent configuration files ✅
3. OpenAI says GPT-6 Cyber adapted an NGINX exploit at runtime ✅
4. Researcher describes an unpatched iOS sandbox escape called "hotd0g" ✅ (araştırmacının iddiaları olarak)
5. UK's CMA orders Meta to keep rival AI agents running on WhatsApp ✅
6. EU member states vote to back EU-wide recognition of Tesla's assisted-driving system ✅
7. Go project sets rules for LLM-assisted contributions ✅

## Elenenler / yer bulamayanlar
⛔ yok. Deep Dive'a giden: Gemini Decision 2, Nemotron 3.5 Decision.
Yer bulamayan (hepsi ✅): OpenAI Skydive, Claude ana ekran widget'ları, comma.ai openpilot 1.0, TRM Labs (Kuzey Kore %83), ECDLP ön baskısı, NemesIIS takibi (yeni bilgi az; Artex, ajanslar, 80/1.800 rakamları 14 Aralık'ta yayımlandı).

## Gözlemler (Yayın Yönetmeni)
- Dört taslak `status: draft`. Linkler iki dilde birebir aynı (brief 8, makale 3). `Source`/`Kaynak` satırı 7/7.
- **Atıf numaraları (Bekçi notu, red değil):** makalede "Nvidia's is a small model whose weights anyone can download from Hugging Face [1][3]" — [1] Google, doğrusu [2][3]. "a published per-decision timing on a specific card [2][3]" — süre yalnızca [2]'de. Türkçe de aynısını taşıyor. Taslak Bekçiden sonra değiştirilmedi; onay öncesi düzeltilmesi istenirse iki dilde birlikte yapılmalı.
- **"YZ" kısaltması:** TR brief `summary` alanında "YZ destekli" geçiyor (160 karakter sınırı için). 14 Aralık'ta "YZ" kullanılmamıştı; tercih Zehra'nın.
- Makalede "licence" (İngiliz yazımı) ile "license" (lisans adları) karışık; küçük.
- Açıklanmamış jargon (Bekçi notu): makalede BF16, NVFP4, Blackwell, Hopper; brief'te CVSS, CLA, 8-K.
- `bekci.md` kontrol listesi sayıları `kurallar.md` ile hâlâ uyumsuz (İngilizce 8 / 9, çeviri 7 / 8). Bu, 12 Aralık'taki kural önerisiyle aynı. Bekçi `kurallar.md`'yi esas aldı.
- Alt ajanlar ön planda istendi ama araç onları arka planda başlattı. Yönetmen her ajanın `bitti`/karar satırını bekleyerek sırayı korudu; koşu yarıda kalmadı.
- Süre: ~20 dakika (13:57 → ~14:18).

## Zehra'ya
Taslaklar: `03-ozet.md`, `04-makale.md`, `03-ozet.tr.md`, `04-makale.tr.md`. "onayla" yazarsan Yayıncı iki dili birlikte yayınlar, ardından medya paketi hazırlanır.
"reddet: <gerekçe>" yazarsan gerekçe defter'e ders olur. Atıf numaralarının ([1][3] → [2][3], [2][3] → [2]) onaydan önce düzeltilmesini istersen söylemen yeterli.
