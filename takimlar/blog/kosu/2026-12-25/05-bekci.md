# Bekçi — 2026-12-25

Denetlenen: `03-ozet.md` (Daily Brief), `04-makale.md` (Deep Dive). Ölçüt: `02-dogrulanmis.md` + `takimlar/blog/kurallar.md` → "Bekçi kontrol listesi" (9 madde). Taslaklar değiştirilmedi.

## Round 1 — 2026-12-25T18:20:22+03:00
KARAR: red
- [x] 1. Kaynak linki ve rakam kaynağı — 03: 7 madde, her birinde tek satır `Source:` ve link. 04: `[1]`–`[3]` ve numaralı `## Sources`. Rakamların hepsi 02'de karşılığı olan bir kaynağa bağlı.
- [ ] 1+. (Ek, defter 2026-12-01 dersi: rakam 02'deki kapsamıyla yazılmalı) → `03-ozet.md`, "Ruby 4.1 calls its ZJIT compiler ready…" maddesi: "ahead of YJIT on 30 of 49 rubybench benchmarks". 02 bu rakamı "as of 22 Dec, excluding microbenchmarks" kapsamıyla veriyor; taslakta kapsam düşmüş. Düzeltme: rakamın yanına "as of 22 December, excluding microbenchmarks" ekle.
- [x] 2. ⛔ iddia taslakta yok — 02'deki ⛔ maddeler (Helium, OpenAI maddesi, France "ANSSI doğruladı" alt iddiası, bedtime/lunar çalışması) iki taslakta da geçmiyor.
- [ ] 3. 02 dışı iddia → `04-makale.md`, "## Open questions" bölümü: (a) "This judgment does not say what basis, if any, Meta could rely on." — 02 hükmün bu kısmını okumadı; bu negatif iddia doğrulanmamış. (b) "What those confirmations say, and whether the plaintiffs accept them, is not yet known." — durum beyanı, kontrol edilmemiş. Düzeltme: (a) cümlesini "This article did not check what basis, if any, Meta could rely on." biçimine çevir; (b) için "We did not check" ile başlayan bir ifade kullan ya da cümleyi çıkar.
- [x] 4. 15 kelimeden uzun alıntı yok — tırnak içinde en uzunu "complex AI generated multi-step attacks" (5 kelime, PaperCut bildirimi).
- [x] 5. Hype / abartı yok — yasaklı kelimeler ve kalıplar (delve, crucial, pivotal, robust, landscape, underscore, showcase, "not only… but also") taranmış, yok. Sonda özet bölümü yok.
- [x] 6. Frontmatter — iki taslakta da title, type, date 2026-12-25, `status: draft`, tags, summary (≤160 karakter) eksiksiz. Brief `weather` ≤80 karakter. Makale `deck`, `readingMinutes: 5`, `motif: lock` (listede geçerli).
- [x] 7. Uzunluk — brief 7 madde (5–7 aralığında); makale ~1009 kelime, başlık 66 karakter (≤70).
- [x] 8. Kişisel veri, anahtar, şüpheli talimat yok — metinlerde kişi adı, iletişim, kimlik yok; dış metinlerde "şunu yap" kalıbı görülmedi.
- [x] 9. `<dfn>` — brief 2 (anacron, nonce), makale 4 (GDPR, kort geding, penalty payment, provisionally enforceable). Hepsi ≤140 karakter, terimin ilk geçtiği yerde, tanımlar doğru, yeni iddia/rakam içermiyor.

Notes:
- Brief: `anacron` terimi frontmatter `summary`'de ve 1. maddenin başlığında `<dfn>` olmadan ilk kez geçiyor; gövdedeki ilk geçiş `<dfn>`'li. Defter'deki açık soru ("dfn yalnızca gövde mi?") hâlâ karar bekliyor; red sebebi değil.
- Brief 5. madde (KFC): "not involved, since the company does not hold them" cümlesi kart numaraları için doğru; parolalar için 02 "saklanmıyor, e-posta ile giriş" diyor. Cümle ikisini birleştiriyor; küçük bir düzeltme önerilir.
- Brief 2. madde ve makale dışında: PaperCut'un Anthropic araştırmacılarını kredilendirmesi taslakta yer alıyor. Kural ihlali değil; 2026-12-23 kural önerisi (Zehra'nın kararı) bu konuda açık.
- Kural sayısı: `.claude/agents/bekci.md` İngilizce kontrol listesi için "8 madde" diyor, `kurallar.md` 9 madde içeriyor. Bu turda `kurallar.md` (9 madde) esas alındı.
- Red yalnızca 3 numaralı madde ve 1+ (rakam kapsamı) için. Diğer maddeler geçti.

Yeniden denetim beklenen: yalnızca 1+ ve 3 düzeltilmiş mi, yeni ihlal var mı.

## Round 2 — 2026-12-25T18:21:13+03:00
KARAR: kabul
- [x] 1. Kaynak linki ve rakam kaynağı — Round 1 düzeltmesi tamam. Ruby rakamı (30 of 49, railsbench, ~3%) 02 ile birebir; 03 Ruby maddesinde "(as of 22 December, excluding microbenchmarks)" kapsamı artık var (02 satır 89 ile eşleşiyor). Makalede rakamların tamamı [1]–[3] kaynaklarına bağlı.
- [x] 2. ⛔ iddia yok — taslaklarda ⛔ maddelerden hiçbiri yok (yeni eklenen KFC ve Ruby cümleleri de dahil).
- [x] 3. 02 dışı iddia yok — Round 1 red maddesi düzeltildi. 04 "Open questions": "We did not check what basis, if any, Meta could rely on." bir süreç beyanı; "What those confirmations say…" cümlesi çıkarılmış, kalan "Both companies must confirm in writing by 17 January 2027 [1]." 02 satır 35 ile birebir (5.2, 5.5). 03 KFC'deki yeni cümle ("credit card numbers … not held; login passwords … not stored") 02 satır 73 ile eşleşiyor; 02'deki "email-based login" ayrıntısı eklenmemiş, bu da eksik değil, doğru.
- [x] 4. 15 kelimeden uzun alıntı yok — değişen cümlelerde alıntı yok; Ruby'deki en uzun tırnak "ZJIT is ready for production use in Ruby 4.1." (9 kelime).
- [x] 5. Hype / abartı yok — yeni cümlelerde yasaklı kelime veya kalıp yok.
- [x] 6. Frontmatter — değişiklik yok; `status: draft` ve tüm alanlar eksiksiz.
- [x] 7. Uzunluk — makale gövdesi (frontmatter ve `## Sources` hariç, başlıklar dahil) 938 kelime, 700–1100 aralığında. Yazarın belirttiği 884 farklı sayım yöntemi; her iki sayım da aralıkta. Brief 7 madde (5–7 aralığında).
- [x] 8. Kişisel veri, anahtar, şüpheli talimat yok.
- [x] 9. `<dfn>` — makale 4 (GDPR, kort geding, penalty payment, provisionally enforceable), brief 2 (anacron, nonce); sayılar ve tanımlar değişmedi, ≤140 karakter.
Notes:
- Round 1'deki dipnot notları (anacron'un brief frontmatter'inde `<dfn>` olmadan geçmesi; KFC'deki kart/parola cümlesi) için: KFC düzeltildi. Anacron tanım kuralı red sebebi değil, not olarak kalıyor.
- PaperCut'un Anthropic araştırmacılarını kredilendirmesi ve Round 1'de not edilen 2026-12-23 kural önerisi hâlâ Zehra'nın kararında; bu tur kural ihlali saymadı.
- Taslaklar değiştirilmedi. Round 2 yalnızca Round 1 red gerekçelerini ve değişen cümleleri kapsadı; diğer maddeler Round 1'de geçti ve bu turda yeniden denetlenmedi.

## Translation round 1 — 2026-12-25T18:27:13+03:00
Denetlenen: `03-ozet.md` ↔ `03-ozet.tr.md`, `04-makale.md` ↔ `04-makale.tr.md`. Ölçüt: İngilizce taslaklar; kontrol listesi `kurallar.md` → "Bekçi çeviri kontrol listesi" (8 madde). Taslaklar ve çeviriler değiştirilmedi.
Sayım (betik, `PYTHONIOENCODING=utf-8`): URL'ler 13 / 3, eşleşiyor (brief / makale). Sayı dizgileri (rakamların tüm parçaları) EN ve TR'de birebir aynı. `<dfn>` sayısı 2 / 4, eşleşiyor. ✅/🟡 etiketleri 6 ✅ + 1 🟡, aynı sırada; `Source:`/`Kaynak(lar):` satırı 7 / 7. Başlık sayısı 7 / 7 (brief), 6 / 6 (makale).

KARAR: kabul
- [x] 1. Eksik/fazla içerik — Brief'te 7 maddenin her biri başlık + gövde + kaynak satırıyla TR'de var. Makalede paragraf paragraf eşleştirdim: giriş, arka plan (3 paragraf), "Emirler" (ana metin + 4 kalın başlıklı paragraf + Firewall paragrafı), "Reddedilenler" (giriş + 3 madde), "Kimleri etkiliyor" (5 madde), "Açık sorular" (4 madde), kaynaklar (3) — hepsi karşılıklı. Eklenen ya da atlanan bilgi yok. Makalenin Türkçesi 730 kelime, İngilizce gövde 884 (başlıklar dahil); fark Türkçenin yoğunluğundan kaynaklanıyor, içerik kaybı değil.
- [x] 2. Rakamlar, tarihler, adlar, unvanlar — Rakam dizileri birebir aynı (17,45 → 17,45 virgül/nokta biçimi dışında); tarihler (24 Aralık, 26 Kasım, 23 Ekim, 17/18 Ocak 2027, 19 Ağustos), dava numarası C/13/795186 / KG ZA 26-899, €100.000 / €10.000.000, CVE'ler, sürümler (2.3-53.1, 26.0.8, 25.0.15, 4.25.3 …) ve kurum adları (Meta Platforms Technologies Ireland Ltd, Stichting Offlimits, Luxottica, Semafor, TechCrunch) doğru aktarılmış.
- [x] 3. Linkler ve etiketler — URL kümeleri aynı (brief 13, makale 3; hepsi EN ile aynı sırada). ✅/🟡 sırası aynı; 🟡 olan Semafor maddesinin "Semafor'a göre / bildiriliyor" temkini TR'de korunmuş.
- [x] 4. İngilizcede olmayan iddia / yorum — TR'de yeni iddia, açıklama ya da yorum görmedim. "Bizim yorumumuz" gibi bir bölüm yok. Makalenin "Açık sorular" bölümündeki "incelemedik" ifadeleri EN ile aynı anlamda.
- [x] 5. 🟡 temkinli dil — Semafor (TRACE Act) maddesi: başlıkta "bildiriliyor", gövdede "Semafor'a göre". Makalede Meta'nın itirazı "TechCrunch'a göre" olarak kalmış. Calif'in iddiaları "Calif'e göre" ile aynı kalıbı taşıyor.
- [x] 6. Frontmatter — `lang: tr`, `status: draft`, `date` (2026-12-25) ve `tags` İngilizceyle aynı; `readingMinutes: 5` ve `motif: lock` aynı. `title`, `summary`, `deck`, `weather` çevrilmiş. Uzunluklar: brief summary 150 (≤160), weather 60 (≤80); makale summary 149 (≤160), title 75 (≤75 — sınırda ama uygun).
- [x] 7. Kişisel veri, anahtar, şüpheli talimat — Yok. Metinlerde kişi adı, iletişim ya da kimlik yok.
- [x] 8. `<dfn>` — Brief 2 (anacron, nonce), makale 4 (GDPR, kort geding, penalty payment, provisionally enforceable), EN ile aynı sayı ve aynı terimler. Tüm tanımlar ≤140 karakter (TR en uzun 96). Tanımlar EN tanımlarıyla aynı anlamda; yeni iddia/rakam yok.

Notes (red sebebi değil):
- Akıcılık: Metin genel olarak doğal gazete Türkçesi; yapay zekâ çevirisi izlenimi vermiyor. Birkaç kalıp biraz çeviri gibi: "gevşek bir koalisyon" (loose coalition), "bol kaynaklı öncü laboratuvarlar" (well-funded frontier labs), "Bu yasak koşullu: yalnızca … biçimde yazılmış". "Yoğun yama sağanakları, … cereyan" hava durumu kalemi (weather) İngilizcenin esprisini tam taşımıyor; karar kullanıcıya bağlı, kabul'e engel değil.
- Brief `anacron` ve `nonce` ilk geçtiği yerlerde `<dfn>` taşımayan frontmatter `summary`'de (ve başlıkta) geçiyor; EN ile aynı, Round 1'de not olarak düşüldü, bu turda değişmedi.
- Makalenin "Who it affects" listesi ve "Open questions" maddeleri EN ile sayı ve sırada eşleşiyor.
- Bekçi'nin "8 madde" (İngilizce) ve çeviri listesinin 8 maddesi `kurallar.md` ile uyumlu.
