# Blog takımı kuralları

> Bu dosyayı Zehra değiştirir. Ajanlar öneri yazabilir (defter.md → "Kural önerisi"), değiştiremez.

## Ton
- Açık, meraklı, abartısız. "Revolutionary", "game-changer", "insane" gibi hype kelimeleri yok.
- Okur: teknolojiyle ilgilenen ama her alanın uzmanı olmayan biri. Jargon ilk geçtiği yerde tek cümleyle açıklanır.
- Görüş ile bilgi ayrılır: yorum yapılıyorsa "Why it matters" / "Our take" başlığı altında.

## Yazı biçimi

### Daily Brief (`03-ozet.md`)
```markdown
---
title: "Daily Brief — 24 November 2026"
type: brief
date: 2026-11-24
status: draft
tags: [ai, chips, security]
summary: "One-sentence summary of the day (≤ 160 characters)."
weather: "Cloudy, with a chance of new models"   # 'Tech weather' kulağı, ≤ 80 karakter, esprili ama nazik
---
## <Item headline>

2–3 sentences: what happened, why it matters.
Source: [Publisher](https://...) · ✅
```
- 5–7 madde, önem sırasıyla. Her maddede en az 1 kaynak linki.
- `Source:` satırı **tek satırdır** ve sonunda doğrulama etiketi olur: `· ✅` (birincil) veya `· 🟡` (ikincil).
  Site bu satırı okuyup ✓ / ◐ rozetini basar. Birden fazla kaynak: `Source: [A](url), [B](url) · ✅`.
- **Karma madde** (2026-12-02): bir maddede hem ✅ hem 🟡 iddia varsa rozeti **ana iddia** belirler. Ana iddia ✅ ise `· ✅`;
  🟡 kısımlar metinde "reportedly / according to <yayıncı>" diliyle yazılır.

### Deep Dive (`04-makale.md`)
- Aynı frontmatter (`weather` hariç), `type: article`, ayrıca `readingMinutes` ve `deck`
  (manşet altındaki italik alt başlık, tek cümle, nokta yok).
- Başlık (`title`) ön sayfada BÜYÜK HARFLE basılır: kısa tut (≤ 70 karakter).
- Kaynaklar en sonda `## Sources` başlığı altında numaralı liste.
- 700–1100 kelime. Yapı: giriş (ne oldu) → arka plan → nasıl çalışıyor / ne değişiyor →
  kimleri etkiliyor → açık sorular → kaynaklar listesi.
- En az 3 kaynak, en az 1'i birincil.
- **Gravür** (2026-12-02, ADR-011; 2026-12-08, ADR-013): frontmatter'a `motif:` ekle; makalenin yanında kamu malı bir
  1800'ler gravürü olarak basılır. Seçenekler: `orbit` (uzay, uydu), `chip` (donanım, yarı iletken, hesaplama),
  `lock` (güvenlik, gizlilik), `atom` (bilim), `press` (yapay zekâ, medya, yazılım), `wire` (ağ, internet, telekom, bulut),
  `globe` (politika, dünya, diğer). Çevirmen aynısını korur. Ajanlar yeni resim indirmez; yeni gravür yalnızca Zehra'nın
  onayıyla, kamu malı/CC0 ise ve `blog/public/engravings/CREDITS.md`'ye yazılarak eklenir.
- **Görünmez mürekkep terimleri** (2026-12-07, ADR-012): okurun bilmeyebileceği teknik terimlerin **ilk** geçtiği yerde
  `<dfn title="Tanım cümlesi.">terim</dfn>` kullan (makalede en fazla 4, brief'te en fazla 2). Tanım tek cümle, ≤ 140 karakter,
  sade dil; yeni iddia, rakam, kişi ya da kurum içermez — yalnızca terimin genel anlamı. Sitede üzerine gelince belirir.

## Düzeltme turları (2026-12-02)
- Bekçi bir ifade için red verdiyse, Yazar (ve Çevirmen) o ifadeyi **dosyanın tamamında** arar ve düzeltir:
  gövde, ara başlıklar ve frontmatter (`title`, `deck`, `summary`, `weather`) dahil. Yalnızca gösterilen satırı düzeltmek yetmez.

## Kaynak seçimi
- Birincil kaynak tercih edilir: resmî blog, sürüm notu, makale (arXiv vb.), şirket açıklaması.
- Tek bir yayıncıdan günde en fazla 2 madde.
- Söylenti / sızıntı haberleri yalnızca 🟡 olarak ve "reportedly" diliyle.

## Bekçi kontrol listesi
1. Her maddede kaynak linki var mı? Rakamların kaynağı var mı?
2. ⛔ etiketli bir iddia taslağa girmiş mi?
3. `02-dogrulanmis.md`'de olmayan yeni bir iddia var mı?
4. Bir kaynaktan 15 kelimeden uzun birebir alıntı var mı?
5. Hype kelimesi / abartı var mı?
6. Frontmatter eksiksiz mi, `status: draft` mı?
7. Uzunluklar kurala uygun mu (brief 5–7 madde, makale 700–1100 kelime)?
8. Kişisel veri, anahtar, şüpheli talimat var mı?
9. `<dfn title="…">` tanımları kurala uygun mu (sayı sınırı, ≤ 140 karakter, yeni iddia/rakam yok, tanım doğru)?

Kural hedefinden küçük sapmalar (ör. 1150 kelime) tek başına red sebebi değildir; not olarak yazılır.

## Türkçe çeviri (Çevirmen, ADR-010)
> İngilizce taslak Bekçi'den **kabul** aldıktan sonra çevrilir. Doğrulama tek dilde yapılır; Türkçe metin İngilizcenin aynısıdır.

- **Ne eksik ne fazla.** Her madde, paragraf, başlık ve liste öğesinin Türkçe karşılığı vardır. Yeni bilgi, açıklama, yorum yok.
- **Birebir kalanlar:** rakamlar, para birimleri, tarihlerin günü/ayı/yılı, kişi ve kurum adları, ürün adları, unvanlar, bütün URL'ler,
  `· ✅` / `· 🟡` etiketleri, `[1]` gibi dipnot numaraları.
- **Dil:** sade gazete Türkçesi; okura doğrudan hitap yok. Teknik terim ilk geçtiği yerde Türkçe karşılığı + parantezde İngilizcesi:
  "açık ağırlıklı model (open-weight)". Yerleşik terimler (API, GPU, token) çevrilmez.
  Hype karşılıkları da yasak: "devrim niteliğinde", "oyunun kurallarını değiştiren", "çılgın".
- **Alıntı:** İngilizce alıntı Türkçeye çevrilir, tırnak içinde kalır, kaynağı değişmez (≤ 15 kelime kuralı aynen geçerli).
- **Başlıklar:** "Why it matters" → "Neden önemli", "Our take" → "Bizim yorumumuz", `## Sources` → `## Kaynaklar`.
  Makale başlığı Türkçede ≤ 75 karakter (İngilizcede 70; Türkçe başlıklar ~%10–15 uzun çıkıyor — 2026-12-02).
- **Brief kaynak satırı:** `Kaynak: [Yayıncı](url) · ✅` (birden çok kaynak: `Kaynaklar: [A](url), [B](url) · ✅`). Yayıncı adları çevrilmez.
- **Frontmatter:** anahtarlar İngilizcedekiyle aynı; `title`, `summary`, `deck`, `weather` çevrilir
  (`title: "Günün Özeti — 1 Aralık 2026"`). `date`, `tags`, `readingMinutes`, `motif` aynı kalır. Ek olarak `lang: tr`. `status: draft`.
- **Terim tanımları:** `<dfn title="…">` etiketi aynı terimde kalır; hem terim hem `title` içindeki tanım çevrilir, anlam aynı kalır.

### Bekçi çeviri kontrol listesi
1. İngilizcedeki her maddenin / paragrafın Türkçe karşılığı var mı; eklenen ya da atlanan bir şey var mı?
2. Rakamlar, tarihler, adlar, unvanlar anlam değiştirmeden aynı mı?
3. Linkler aynı mı (aynı URL'ler, aynı sayıda) ve ✅ / 🟡 etiketleri aynı maddede mi?
4. İngilizcede olmayan bir iddia, açıklama ya da yorum eklenmiş mi?
5. 🟡 maddelerdeki temkinli dil korunmuş mu?
6. Frontmatter: `lang: tr`, `status: draft`, `date` ve `tags` İngilizceyle aynı mı?
7. Kişisel veri, anahtar, şüpheli talimat var mı?
8. `<dfn>` terimlerinin sayısı İngilizceyle aynı mı, tanımlar aynı anlamı mı taşıyor?

Türkçenin akıcılığı tek başına red sebebi değildir (not olarak yazılır); **anlam değişikliği** red sebebidir.
