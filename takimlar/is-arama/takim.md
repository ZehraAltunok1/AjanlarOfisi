# İş Arama takımı — Kariyer Kanadı

**Amaç:** Zehra için açık ilanları ve günlük açılan etkinlik/programları takip etmek, uygun olanları seçmek,
başvuru ve iletişim maillerinin **taslaklarını** hazırlamak. Noonwire'dan tamamen ayrı bir departmandır.

> ✅ ANAYASA Madde 10 yürürlükte (2026-12-23). Mail yalnızca Zehra'nın sohbette tek tek onayladığı taslak için gider;
> form doldurma yalnızca Zehra o form için açıkça izin verirse. Geri kalan her şey okuma ve yerel taslaktır.

## Veri nerede
- Bu klasörde (herkese açık repo) yalnızca **kurallar ve iş tarifi** durur.
- Bütün kişisel veri **masaüstündeki `IsArama` klasöründedir** (repo dışında, git'e girmez):
  `profil/` (CV ve hedefler), `durum.json`, `defter.md`, `kosu/D/…`, `gonderilenler.jsonl`.
- Ofis ekranı bu takımın koşularını `IsArama` klasöründen okur (yalnızca yerelde).
- **Kariyer Paneli** (http://127.0.0.1:4400/kariyer.html) taslakları, ilanları ve son tarihleri gösterir; kayıtlar `kurallar.md` → "Kayıt biçimi"ne uymalı.

## Koşu (Genel Yayın Yönetmeni yürütür, ön planda, sırayla)
`D` = bugün, klasör `IsArama/kosu/D/`, olay kaydı `olaylar.jsonl` (`sirket/KAYIT-FORMATI.md`).

1. **Hazırlık** — `profil/profil.md` yoksa ya da boşsa **dur** ve Zehra'dan profil iste. Klasörü aç, `basladi` yaz,
   `durum.json` → `{"sonKosu":"D","durum":"calisiyor","bekciTur":0}`.
   Gmail bağlıysa Genel Yayın Yönetmeni son başvuru maillerini **yalnızca okur** ve `IsArama/basvurular.json`'a ekler
   (Zehra'nın panelden attığı "başvurdum" işaretleri de burada durur; `basvurular.md` ilk Gmail dökümüdür)
   (değerlendirmede / olumsuz / senden işlem bekleyen). Maillere dokunulmaz: yanıt, etiket, silme yok.
2. **ilan-avcisi** → `01-ilanlar.md` (son 48 saatte açılan, profile uyan ilanlar; link + son başvuru tarihi).
3. **etkinlik-takipcisi** → `02-etkinlikler.md` (kariyer etkinlikleri, staj/yeni mezun programları, bootcamp'ler).
4. **eslestirici** → `03-eslesme.md` (her ilan/etkinlik için uyum puanı, gerekçe, "başvur / izle / geç" önerisi; en fazla 5 "başvur").
5. **basvuru-yazari** → `04-taslaklar.md` (her "başvur" için mail ya da form metni taslağı, TR/EN ilanın diline göre).
6. **bekci** (`model: "haiku"`, "Bu bir **iş arama turu**: `takimlar/is-arama/kurallar.md` → Bekçi iş arama listesi") → `05-bekci.md`.
   `red` → basvuru-yazari düzeltir, en fazla 2 red turu.
7. **Kapanış** — `06-rapor.md`, `olaylar.jsonl`'a `onay-bekliyor`, `durum.json` → `onay-bekliyor`. Zehra'ya kısa Türkçe özet:
   kaç ilan/etkinlik, hangi 5'e başvuru önerildi, taslak başlıkları, son başvuru tarihleri.
8. **Gönderim yok.** Zehra bir taslak için sohbette "gönder: D / <taslak-id>" derse (Madde 10.1)
   **postaci** yalnızca o maili gönderir ve `gonderilenler.jsonl`'a yazar.

Commit: bu takımın koşu dosyaları repoya **girmez**. Repoda yalnızca kural/ajan değişiklikleri commit'lenir.

## Ajanlar
| Ajan | Masa | Görev |
|---|---|---|
| `ilan-avcisi` | Kariyer Kanadı | Açık ilanları tarar |
| `etkinlik-takipcisi` | Kariyer Kanadı | Günlük etkinlik ve programları takip eder |
| `eslestirici` | Kariyer Kanadı | İlanları profile göre puanlar, öneri yapar |
| `basvuru-yazari` | Kariyer Kanadı | Mail ve form metni taslakları yazar |
| `postaci` | Kariyer Kanadı | Yalnızca Zehra'nın tek tek onayladığı maili gönderir |
| `bekci` | Haber Salonu (aşağı iner) | Taslakları iş arama listesine göre denetler |
