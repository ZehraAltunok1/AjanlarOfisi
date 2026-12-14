## Round 1 — 2026-12-14T20:51+03:00
KARAR: red — 04-makale.md iki yerde 02-dogrulanmis.md'de olmayan bir kapsam iddiası içeriyor; düzeltildikten sonra kabul edilebilir.
- [x] 1. Sources present — 7 brief maddesinin her birinde `Source:` satırı ve link var. Rakamlar kaynağıyla yazılmış (CVSS 9.8 MSRC; 80 sistem ve 1.800 sunucu TechCrunch'a atıflı; 2^86 / 2^170 Project Bullrun; $4.6 milyar ve 56 çip C4ADS; 83.3 / 61.1 DeepSeek kendi beyanı olarak). Makalede her rakam [1]–[5] ile bağlı.
- [x] 2. ⛔ iddia yok — TRACE Act ve Kara maddesi taslakta yok (02'de elenmiş / önerilmemiş).
- [ ] 3. 02 dışı iddia → `04-makale.md`, "Where the flaw sits" bölümü (paragraf 2, cümle "That pipeline can also be used by third-party applications, so the exposure is not limited to software Microsoft ships itself [1].") — 02 yalnızca "third-party applications can also use" diyor; "exposure is not limited to software Microsoft ships itself" 02'de yok, kapsam genişletmesi. Düzeltme: "That pipeline can also be used by third-party applications [1]." (kapsam cümlesini çıkar).
  → `04-makale.md`, "Who it affects" bölümü (ilk paragraf): "Organizations running ASP.NET applications on .NET Framework are the ones exposed, including those using third-party applications that rely on the affected runtime compilation pipeline [1]." — "are the ones exposed" ve "rely on" 02'de yok. Düzeltme: "Software that runs on the affected .NET Framework ASP.NET pipeline is the concern here; third-party applications can also use that pipeline [1]." yerine kaynağın söylediğini aynen yaz: "Third-party applications can also use the affected runtime compilation pipeline [1]." Başlıktaki "Who it affects" bölümünün geri kalanı (Teams on .NET 5+ not affected; US government systems reported by TechCrunch; IIS admins treat 105519 separately) kaynakla uyumlu, dokunma.
  Not: Bu düzeltme dosyanın tamamında aranmalı; "exposed" / "rely on" ifadeleri başka yerde de geçiyorsa aynı şekilde düzelt (Düzeltme turları kuralı).
- [x] 4. Uzun birebir alıntı yok — tırnaklı ifadelerin en uzunu "until at least 2024" / "a small subset of customers" (≤ 15 kelime); ürün ve makale adları (".NET Framework Remote Code Execution Vulnerability", "Non-uniform cracks in the concrete") kaynak adı, alıntı değil.
- [x] 5. Hype / abartı yok — "open-weight" / "open-source" DeepSeek maddesinde yok; "revolutionary", "game-changer" vb. yok.
- [x] 6. Frontmatter — brief: title, type, date, status: draft, tags, summary (149 karakter), weather (≤80). Makale: title (61 karakter), type, date, status: draft, tags, summary (142), deck, readingMinutes: 5, motif: lock. Makalede `weather` yok (doğru).
- [x] 7. Uzunluklar — brief 7 madde (5–7 aralığında); makale 950 kelime (gövde; 700–1100 aralığında).
- [x] 8. Kişisel veri, anahtar, şüpheli talimat yok. (Sayfalarda `⚠️ şüpheli talimat` notu 02'de "none seen".)
- [x] 9. `<dfn>` sayısı — brief 2 (zero-day, post-quantum cryptography), makale 4 (remote code execution, CVSS, code injection, runtime compilation); sınırlar içinde. Tanımların hepsi ≤ 140 karakter ve genel terim anlamı; yeni iddia/rakam yok.

Notes (red değil):
- Brief madde 1 (NemesIIS) 4 cümle; madde 5 (Kryptos) 4 cümle; madde 6 (Megaspeed) 5 cümle. Kural "2–3 sentences" diyor. Yazar bu üçünü 3 cümleye indirirse daha temiz olur; düzeltme turu zorunlu değil.
- Makale "Three days between the listing and the deadline" (9 → 12 Aralık) ve "patched two days later" (8 → 10 Aralık) tarih farklarından türetilmiş; 02'deki tarihlerle doğru, sadece hesap. Kalabilir.
- Brief madde 6 başlığı ve gövdesi 🟡 (rozet doğru); Covert Compute rakamları ✅ kaynağıyla ve madde 🟡 olarak kalır — karma madde kuralıyla uyumlu.
- Makale "Our take" bölümü yorum olarak doğru etiketli.
- Makale ön sayfadaki "Microsoft confirms" benzeri ifadeler (brief başlığı) Microsoft'un kayıt revizyonuna ("reliable evidence of attacks") dayanıyor; kabul edilebilir.
- TechCrunch iki maddede (1 ve 6) geçiyor — yayıncı sınırı (günde en fazla 2) sağlanıyor.

## Round 2 — 2026-12-14T20:52:16+03:00
KARAR: kabul
- [x] 1. Sources present — değişiklik yok; makale [1]–[5] atıfları korunuyor.
- [x] 2. ⛔ iddia yok — değişmedi.
- [x] 3. 02 dışı iddia — önceki iki red gerekçesi düzeldi: "exposure is not limited to software Microsoft ships itself" ve "are the ones exposed / rely on" ifadeleri makalenin hiçbir yerinde yok (dosya tarandı). Yerine 02'deki "can also use" fiili aynen kullanıldı ([1]). Yeni eklenen "an unauthenticated attacker could send a crafted request to an affected ASP.NET application [2]" cümlesi 02'deki saldırı cümlesiyle ve kaynağıyla ([2] = MSRC API kaydı, 02 "Claim (✅)" ile aynı) uyumlu; yeni bir iddia değil.
- [x] 4. Uzun alıntı yok — değişmedi.
- [x] 5. Hype yok — değişmedi.
- [x] 6. Frontmatter — değişmedi (status: draft).
- [x] 7. Uzunluk — makale gövdesi 942 kelime (700–1100).
- [x] 8. Kişisel veri, anahtar, şüpheli talimat yok.
- [x] 9. dfn — makalede 4 tanım, sınır içinde; değişmedi.
Notes: Önceki turdan kalan brief maddeler 1, 5, 6 için 3 cümle notu geçerli, red değil; düzeltme zorunlu değil.

## Translation round 1 — 2026-12-14T20:56:26+03:00
KARAR: kabul
- [x] 1. Ne eksik ne fazla — brief 7 madde ve makale bölümleri (giriş, arka plan, açık nerede, IIS ikinci açık, saldırılar, kimleri etkiliyor, yorum, açık sorular, kaynaklar) İngilizceyle eşleşiyor; yeni bilgi yok.
- [x] 2. Rakamlar, tarihler, adlar, unvanlar — CVSS 9.8, 80 sistem, 1.800 sunucu, 2^86 / 2^170, 4,6 milyar, 56 çip, 83.3 / 61.1, tarihler (8, 9, 10, 11, 12, 14 Aralık) ve kurum adları birebir.
- [x] 3. Linkler ve etiketler — brief ve makale URL kümeleri İngilizceyle birebir aynı (diff ile doğrulandı); her brief maddesinde ✅/🟡 aynı maddede. Brief kaynak satırları çoklu kaynakta "Kaynaklar:", tekte "Kaynak:".
- [x] 4. İngilizcede olmayan iddia/yorum yok — "Bizim yorumumuz" ve açık sorular İngilizceyle aynı.
- [x] 5. 🟡 temkin korunmuş — Megaspeed maddesi "röportajda", "TechCrunch'a göre", "iddia" diliyle; Kryptos "iddia ediyor"; NemesIIS saldırı ayrıntıları "bildirildiğine göre" / "TechCrunch'a göre".
- [x] 6. Frontmatter — brief: lang: tr, status: draft, date, tags aynı. Makale: lang: tr, status: draft, date, tags, readingMinutes, motif aynı. Summary sınırları: brief 160 karakter (sınırda, ≤160 geçerli), makale 159. Makale başlığı 69 karakter (≤75).
- [x] 7. Kişisel veri, anahtar, şüpheli talimat yok; hype kelimesi yok.
- [x] 8. dfn — brief 2 (sıfırıncı gün, kuantum sonrası kriptografi), makale 4 (uzaktan kod çalıştırma, CVSS, kod enjeksiyonu, çalışma zamanında derleme); sayı aynı, tanımlar aynı anlamda.

Karar notu — parantez karşılığı: Makalenin "Kayıttaki iki alan" paragrafında "Exploited" ve "publicly disclosed" alan adlarının yanına parantezle Türkçe karşılık (istismar edildi, kamuya açıklandı) eklenmiş. Bu yeni bilgi ya da yorum değil, aynı alan adının anlamı; "ekleme" sayılmadı, kabul. Ancak "Yes" ve "No" değerleri İngilizce kalmış; tutarlılık için Çevirmen alan adlarını tırnak içinde İngilizce bırakıp parantezsiz yazabilir (defter 2025-12-09 "özel ad" dersiyle uyumlu) — red gerekmiyor.

Notes (red değil):
- Brief TR madde 7: "2012 tarihli 'Non-uniform cracks in the concrete' makalelerinde" — İngilizce "their 2012 paper" (tekil). "makalesinde" olmalı; anlam değişmiyor.
- Makale TR: "istismar, açığın duyurulmasından birkaç saat sonra başladı" — İngilizce "within hours of" (birkaç saat içinde); küçük kayma, anlam aynı.
- Brief TR rakam biçimi: "83.3", "61.1" (nokta ondalık) ile "4,6 milyar" (virgül ondalık) aynı dosyada karışık. Tek biçim seçilmeli.
- Brief TR summary tam 160 karakter (sınırda; geçerli).
