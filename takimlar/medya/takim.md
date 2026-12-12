# Medya takımı — Noonwire'ın dağıtım masası

**Amaç:** Zehra'nın onaylayıp yayınladığı her Noonwire sayısını, okurun bulunduğu kanallara uygun **paylaşım paketine** çevirmek.
Takım hiçbir şey paylaşmaz; paketi hazırlar, Bekçi denetler, Zehra kopyalayıp kendisi paylaşır (ANAYASA Madde 1).
Karar: ADR-015. Araştırma: `docs/MEDYA-ARASTIRMASI.md`.

## Ne zaman çalışır
- Yalnızca blog takımının o günkü sayısı **yayınlandıktan sonra** (`takimlar/blog/durum.json` → `durum: yayinlandi`,
  yazıların frontmatter'ında `status: published`). Yayınlanmamış taslaktan medya üretilmez.
- Yayın Yönetmeni, Yayıncı işini bitirip yayın commit'ini attıktan hemen sonra bu akışı başlatır (aynı oturumda, ön planda).

## Koşu (Yayın Yönetmeni yürütür)
`D` = yayınlanan sayının tarihi, klasör `takimlar/medya/kosu/D/`, olay kaydı `olaylar.jsonl` (`sirket/KAYIT-FORMATI.md`).

1. **Hazırlık** — klasörü oluştur, `olaylar.jsonl`'a `yayin-yonetmeni basladi`. `durum.json` → `{"sonKosu":"D","durum":"calisiyor","bekciTur":0}`.
2. **İçerik Üreticisi** (`icerik-uretici`, ön planda) → `01-paket.md` + `01-paket.tr.md`. Teslimi kaydet (`kimden: icerik-uretici`, `kime: bekci`).
3. **Bekçi medya turu** (`bekci`, `model: "haiku"`, isteme "Bu bir **medya turu**: `takimlar/medya/kurallar.md` → Bekçi medya kontrol listesi") → `02-bekci.md`.
   - `red` → İçerik Üreticisi'ni (SendMessage) gerekçeyle tekrar çağır, sonra Bekçi. **En fazla 2 red turu**; sonra `takildi`, raporla ve dur.
4. **Kabul** → `olaylar.jsonl`'a `onay-bekliyor`; `durum.json` → `{"sonKosu":"D","durum":"paylasima-hazir","bekciTur":<n>,"paket":"01-paket.md"}`.
5. Ajanın "Ders:" önerisini `defter.md` → `## Dersler` altına ekle (en fazla 1).
6. Commit (sormadan, güvenlik taraması çalışır): `chore(media): share pack D (ready for Zehra)` + Co-Authored-By satırı.
7. Zehra'ya kısa Türkçe özet: hangi kanallar, LinkedIn ve dizi ilk cümleleri, Bekçi kaç tur, dosya yolu.
   Zehra paylaştığında "paylaştım" derse `olaylar.jsonl`'a `yayinlandi` ve `durum: paylasildi` yazılır.

## Ajanlar
- **icerik-uretici** — `.claude/agents/icerik-uretici.md`. Kanal kuralları `kurallar.md`.
- **bekci** — blog takımının Bekçisi; burada `kurallar.md` → "Bekçi medya kontrol listesi" ile çalışır.
