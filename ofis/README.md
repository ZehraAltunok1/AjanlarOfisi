# Ofis ekranı

Ajanların çalışmasını gece vakti bir büyücülük salonu gibi gösteren, **yalnızca bu bilgisayarda** çalışan sayfa (ADR-004).
Görünüm kişisel sitedeki "Gece Salonu" sayfasıyla aynı pixel-art dili paylaşır: taş duvarlar, süzülen mumlar, sandalyelerde oturan karakterler.

```powershell
node ofis/server.mjs
```
Sonra tarayıcıda: http://127.0.0.1:4400

- **Bağımlılık yok** — yalnızca Node.js. Sunucu `127.0.0.1`'e bağlanır, ağdan erişilemez, **salt okunur**.
- Veri kaynağı ajanların kendi dosyaları: `takimlar/<takim>/kosu/<tarih>/olaylar.jsonl`, `durum.json`, `defter.md`,
  `.claude/agents/*.md`. Kayıt formatı: `sirket/KAYIT-FORMATI.md`.
- Dosyalar 4 saniyede bir okunur: koşu sürerken masalar canlı yanar, teslimlerde kâğıt masadan masaya uçar.
- Teslimlerde ajan masasından kalkıp kâğıdı yürüyerek götürür; boşta olanlar birbirini ziyaret edip konuşur
  (hareket azaltma tercihinde kapalı).

## Kariyer Paneli
http://127.0.0.1:4400/kariyer.html — İş Arama departmanının ekranı (ofis üst çubuğundaki "Kariyer Paneli →").
- Veriyi repo dışındaki masaüstü `IsArama` klasöründen okur (ANAYASA Madde 10.4); kayıt biçimi `takimlar/is-arama/kurallar.md` → "Kayıt biçimi".
- Gösterir: kurulum listesi (Madde 10, profil, imza, CV), onayını bekleyen mail taslakları ve Bekçi kararı, yaklaşan son tarihler,
  gönderilenler, ilan/etkinlik tablosu (uyum puanı, öneri süzgeci), koşu raporu.
- **Başvurduklarım:** ilan tablosundaki "Başvurdum" kutusu ve elle ekleme formu `IsArama/basvurular.json`'a yazar (ADR-018);
  durum (başvurdum, değerlendirmede, mülakat, teklif, olumsuz, senden işlem bekliyor) listeden değiştirilir. Panelin tek yazması budur.
- **Mail göndermez:** panelde gönderme düğmesi yok. Her taslağın altında Claude'a yazılacak komut durur (`gönder: <tarih> / <taslak-id>`);
  mail yalnızca bu komut sohbette yazılınca gider (Madde 10.1).
- Kurgusal örnek veriyle denemek için: `node ofis/server.mjs --ornek` → http://127.0.0.1:4401/kariyer.html (`ofis/ornek-isarama/`).

| Ekranda | Ne |
|---|---|
| Masalar | Her ajan sandalyesinde oturan bir karakter: Yayın Yönetmeni = yavru ejderha, Haber Avcısı = kedi, Doğrulayıcı = baykuş, Yazar = küçük büyücü, Bekçi = cadı, Çevirmen = kurbağa, Yayıncı = fare (`CAST`, `app.js`; çizimler `sprites.js`). Masadaki kristal küre durum lambasıdır (uyuyor / çalışıyor / bitti / red / onay bekliyor / takıldı); çalışırken karakter kıpırdar ve büyü kitabı parlar, iş bitince karakter gülümser. Konuşma balonu son notu gösterir |
| Patron kürsüsü | Zehra'nın masası, perdeli kürsüde — taslaklar onay beklerken küresi mavi yanar |
| Figüran | Şimdilik yok (`FIGURANTS` boş, `app.js`; Enes Ercan geçici olarak çıkarıldı, sonra geri eklenecek) |
| Durum panosu | Koşu tarihi, takım durumu, olay ve dosya sayısı |
| Baskı makinesi | Sayı yayınlanınca çıktısı görünür |
| ▶ Tekrar oynat | Günün olaylarını sırayla canlandırır |
| Masaya tıkla | Görev tanımı, model, son not, ürettiği dosyalar, defterdeki dersleri |
| Günün akışı / Defter | Tüm olaylar ve ajanların dersleri, kural önerileri |

Arka plan (`sahne.js`) 320×200 piksellik bir canvas'tır, SVG'nin arkasında durur. Hareket azaltma tercihi açıksa mumlar ve yıldızlar durağan çizilir.
