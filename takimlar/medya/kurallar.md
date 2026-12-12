# Medya kuralları

> Bu dosyayı Zehra onaylar; ajanlar değiştiremez, `defter.md` → `## Kural önerileri` altına öneri yazabilir.

## Kanallar (ADR-015, aşama 1)
Her kanal için **iki dil**: `01-paket.md` İngilizce, `01-paket.tr.md` Türkçe. Türkçe sürüm İngilizcenin çevirisi değil, aynı yazının
Türkçe yayınlanmış hâlinden (`posts/tr/…`) yazılır.

| Başlık | Kanal | Biçim |
|---|---|---|
| `## Newsletter` | E-posta bülteni (Substack; EN ve TR iki ayrı yayın) | Konu satırı (≤ 60 karakter) + 2–3 cümlelik giriş + brief başlıklarının madde listesi (her biri okuma linkiyle) + Deep Dive için 1 cümle ve link |
| `## LinkedIn` | LinkedIn (Noonwire sayfası) | Deep Dive'dan **tek çıkarım**. İlk cümle tek başına anlaşılır, ≤ 1.300 karakter, en fazla 2 etiket (#), okuma linki en sonda |
| `## Thread` | X ve Bluesky (aynı dizi ikisinde de kullanılır) | 3–5 gönderi, numaralı (`1/5`). **Her gönderi ≤ 280 karakter** (link 23 karakter sayılır), her biri tek başına anlaşılır. 1. gönderi günün manşeti, son gönderi okuma linki + beyan |

## Her parçada
- **Okuma linki**: site adresi henüz yoksa `{SITE}` yer tutucusu: İngilizce `{SITE}/posts/<dosya-adı>/`, Türkçe `{SITE}/tr/posts/<dosya-adı>/`
  (`<dosya-adı>` = `D-brief` veya `D-<slug>`).
- **Beyan satırı** (birebir):
  - EN: `Prepared by AI agents. Every claim sourced, every issue approved by an editor.`
  - TR: `Yapay zekâ ajanları hazırladı. Her iddia kaynaklı, her sayıyı bir editör onaylar.`
  Bültende metnin sonunda; LinkedIn'de sıra: metin → etiketler → beyan → okuma linki (link en son); dizide son gönderide.
- Bülten maddeleri brief sayfasının linkine gider (madde başına ayrı adres yok); Deep Dive kendi linkine.
- Her parçanın altında `Kaynak:` satırı: hangi yazının hangi başlığından geldiği (Bekçi için; paylaşılmaz, `<!-- -->` içinde yazılır).

## Yasaklar
- Yayınlanmış metinde olmayan iddia, rakam, tarih, isim. Rakamlar birebir.
- 🟡 maddeyi kesinmiş gibi sunmak; "reportedly / according to" ve "…'e göre / bildirildi" korunur.
- Tık tuzağı: abartı sıfatlar ("shocking", "huge", "şok", "inanılmaz"), BÜYÜK HARF vurgusu, cevabı saklayan merak cümlesi, ünlem.
- Emoji en fazla 1 (parça başına); ✅/🟡 işaretleri sosyal metinde kullanılmaz.
- Başka yayının cümlesi, logosu, görseli (ANAYASA Madde 4). Kişi etiketleme (@) yok.
- Zehra'nın adı, kişisel bilgisi; "ben/biz" ile kişisel anı. Ses: Noonwire masası, sakin ve net.
- "Our take" yorumu kullanılırsa yorum olduğu belli edilir ("Our take:", "Bizce:").

## Bekçi medya kontrol listesi (8 madde)
1. **Kaynak**: her iddia o günün yayınlanmış yazılarında var; rakam/tarih/isim birebir.
2. **Temkin**: 🟡 maddelerde temkinli dil korunmuş; yorum olduğu belli.
3. **Tık tuzağı yok**: yasak listesindeki ifade, abartı, büyük harf, ünlem, saklanan cevap yok.
4. **Sınırlar**: bülten konu ≤ 60, LinkedIn ≤ 1.300, her dizi gönderisi ≤ 280 karakter (link 23 sayılır); dizi 3–5 gönderi. 280 sınırı **kesindir** (platform kabul etmez): aşım red sebebidir; diğer sınırlarda küçük sapma not olur.
5. **Link ve beyan**: her parçada doğru dilde okuma linki ve birebir beyan satırı.
6. **İki dil**: TR paketi EN ile aynı kanalları ve aynı iddiaları taşıyor; TR metin Türkçe yazıya dayanıyor.
7. **Kopya ve gizlilik**: başka yayından cümle, @etiket, kişisel veri, Zehra'nın adı yok.
8. **Biçim**: başlıklar (`## Newsletter`, `## LinkedIn`, `## Thread`) ve `Kaynak:` yorumları yerinde.
