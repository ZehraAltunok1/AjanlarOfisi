# Günün raporu — 2026-12-12

**Durum:** onay bekliyor (Zehra). İngilizce: tur 1 **red** (makalede tek cümle), tur 2 **kabul**. Türkçe: Bekçi çeviri turu 1 **kabul**.

| Adım | Ajan | Sonuç |
|---|---|---|
| Başlangıç | yayin-yonetmeni | Zamanlanmış koşu 11:38'de başladı (07:00 planlıydı, uygulama açılışında çalıştı). Ajan araçları yine arka planda başladı; Yönetmen her birini aynı turda `olaylar.jsonl` üzerinden bekledi, koşu yarıda kalmadı. |
| Tarama | haber-avcisi | 26 sayfa + 3 arama (tavan 30), 15 aday. Şüpheli talimat yok. |
| Doğrulama | dogrulayici | 15 madde: 11 ✅ / 3 🟡 / 1 ⛔ (Bochum ECDLP ePrint). TRACE Act karma (metin ✅; numara, tarih, Moolenaar 🟡). Deep Dive: GPT-6.3 Astra. Yazar'a 13 maddelik düzeltme listesi. |
| Yazım | yazar | Brief 7 madde (7 ✅, TechCrunch 0). Deep Dive "GPT-6.3 Astra: Longer Tasks and a 'Critical' Cyber Rating" (~746 kelime gövde, 3 kaynak, 4 `<dfn>`, motif `press`). |
| Denetim | bekci (Haiku) | Tur 1 **red**: makalede 02'de olmayan nedensel cümle ("Two numbers in the card help explain the cybersecurity rating."). Yazar cümleyi sınırladı + 3 isteğe bağlı notu uyguladı. Tur 2 **kabul** (9/9). |
| Çeviri | cevirmen | "Günün Özeti — 12 Aralık 2026" (7 madde) + "GPT-6.3 Astra: Daha Uzun Görevler ve 'Kritik' Siber Güvenlik Derecesi" (69 karakter, ~648 kelime). |
| Çeviri denetimi | bekci (Haiku) | Translation round 1 **kabul** (8/8). |

## Brief maddeleri
1. OpenAI releases GPT-6.3 Astra with a "persistent mode" and a "Critical" cybersecurity rating ✅
2. About 160 cryptographers ask Anthropic and OpenAI to reopen model access for crypto research ✅
3. Researcher reports a serial boot "backdoor" in a Sony camera's bootrom ✅
4. TRACE Act text would require identity registration to download certain AI models ✅ (karma: numara/tarih/Moolenaar "according to secondary reports")
5. Scan of over a million papers flags 500 that present random-number output as data ✅
6. Google narrows TensorFlow work to critical bug fixes and dependency updates ✅
7. RISC-V instruction set manuals approved as international standard ISO/IEC 26791 ✅

## Elenenler / yer bulamayanlar
⛔ Bochum alt-üstel ECDLP makalesi (ePrint 403, tarihler çelişkili).
Yer bulamayan: CANOS ✅, Servo 0.9 ✅, Crush 1.0 ✅, Cosmopolitan 5.0 ✅, Huang/Meclis 🟡, Tom Brown hisse bağışı 🟡, Karman $320M 🟡.
Avcının listeye almadıkları: MSNightmare ölüm haberi (hassas, doğrulanmadı), Aralık Patch Tuesday/Exchange (CVE numaraları tutarsız), Ruby Central–André uzlaşması.

## Gözlemler (Yayın Yönetmeni)
- **Çıkar ilişkisi:** Deep Dive, GPT-6.3 Astra'yı Anthropic'in Claude Fable 5.2'siyle karşılaştırıyor (Astra puanda az geride, görev başına maliyette ~4 kat ucuz — Artificial Analysis). Brief madde 2 de Anthropic'i ilgilendiriyor. Ajanlar Claude ile çalışıyor; dün olduğu gibi bir not düşmek isteyebilirsin (karar senin).
- Makalede bekçinin tur 2 küçük notu: "two results on the cybersecurity side" ifadesi jailbreak direncini siber güvenlik başlığına koyuyor; 02 bunu açıkça söylemiyor. Red değil; istersen "The card also reports two results:" ile sadeleşir.
- Makale (EN) "persistent mode"un günlerce sürebileceğini OpenAI'a atfediyor; Doğrulayıcı'nın uyardığı "24 saat" sınırı hiçbir dilde geçmiyor. ✓
- Yazar, düzeltme turunda `olaylar.jsonl`'daki kendi `bitti` satırını sonradan değiştirdi (kelime sayısı 768 → 746). Kayıt ekle-yalnız olmalı; küçük ama not edildi.
- Bekçi iki turda da `bekci.md` ile `kurallar.md` arasındaki madde sayısı uyumsuzluğunu bildirdi (İngilizce 8 vs 9, çeviri 7 vs 8; fark `<dfn>` maddesi). `kurallar.md` uygulandı. Kural önerisi olarak deftere yazıldı.
- Linkler iki dilde birebir aynı (brief 10, makale 3); `<dfn>` sayıları aynı (2 + 4). Dört taslak da `status: draft`, Türkçeler `lang: tr`.
- Süre: ~17 dakika (11:38 → ~11:55).

## Zehra'ya
Taslaklar: `03-ozet.md`, `04-makale.md`, `03-ozet.tr.md`, `04-makale.tr.md`. "onayla" → Yayıncı iki dili birlikte yayınlar.
"reddet: <gerekçe>" → defter'e ders olur.
