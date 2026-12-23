# İlerleme günlüğü

## 2026-12-23 — Zehra + Claude
- **İş Arama departmanı kuruldu (ADR-016):** `takimlar/is-arama/` (takım, kurallar), 5 yeni ajan, Bekçi'ye iş arama turu.
  Özel veri klasörü `Desktop/IsArama` (repo dışı) şablonlarla açıldı.
- **ANAYASA Madde 10 onaylandı** ve yürürlüğe girdi (Madde 1 ve 7'ye istisna notları).
- **Ofis:** Kariyer Kanadı + yürüyen, konuşan karakterler.
- **Kariyer Paneli (ADR-017):** http://127.0.0.1:4400/kariyer.html — kurulum listesi, onay bekleyen taslaklar, son tarihler, ilan tablosu; salt okunur.
- **Sıradaki:** Zehra `IsArama/profil/` doldurur ve CV ekler; ardından Gmail ve iş sitelerini bağlar. Yerel iş arama paneli bir sonraki faz.

## 2026-12-12 — Zehra + Claude
- **Medya takımı kuruldu (ADR-015):** `takimlar/medya/` (takım, kurallar, defter), `icerik-uretici` ajanı, Bekçi'ye medya turu,
  ofiste yeni masa. Kanallar: Substack bülteni, LinkedIn, X + Bluesky dizisi; EN + TR.
- İlk paket 11 Aralık sayısı için: `takimlar/medya/kosu/2026-12-11/01-paket(.tr).md`, Bekçi tur 1 kabul.
- **Sıradaki:** Zehra Vercel'de siteyi yayına alır, Substack/LinkedIn/X/Bluesky hesaplarını açar (`docs/MEDYA-ARASTIRMASI.md` §7);
  adres gelince `{SITE}` yer tutucuları değişir. 12 Aralık sayısı onay bekliyor.

## 2026-12-11 — Zehra + Claude
- 11 Aralık koşusu zamanlanmış görevle kendiliğinden tamamlandı (ön plan düzeltmesi işe yaradı); onay bekliyor.
- **Medya tarafı araştırması** `docs/MEDYA-ARASTIRMASI.md`: kanal seçenekleri, yapay zekâ etiketi ve okur güveni, bülten platformları,
  Medya takımı önerisi. **İçerik Üreticisi** pozisyonu taslak olarak `.claude/agents/icerik-uretici.md` (devreye alınmadı).
- **Sıradaki:** Zehra kanalları seçer (§6); sonra `takimlar/medya/` kurulur, Bekçi'ye medya turu eklenir. Ön koşul: site yayına alınır.

## 2026-12-08 (akşam) — Zehra + Claude
- Gravürler main'e birleştirildi, push edildi. Uygulama araştırması `docs/UYGULAMA-ARASTIRMASI.md`.
- **Uygulama temeli (ADR-014, dal `feat/pwa`):** ana ekrana eklenebilir uygulama (manifest + mühür ikonları), son 7 sayıyı çevrimdışı
  okuma (service worker), Pagefind ile arşiv araması, "Takip et" sayfası. Derlenmiş sitede çevrimdışı okuma ve Türkçe arama denendi.
- **Sıradaki:** Zehra Vercel hesabıyla depoyu bağlar (kök dizin `blog`), adres seçilir, `SITE_URL` ayarlanır. Sonra aşama 2: öğlen bildirimleri.

## 2026-12-08 — Zehra + Claude
- **Büyülü baskı** main'e birleştirildi ve push edildi.
- **Gravürler (ADR-013, dal `feat/engravings`):** Zehra telifsiz eski gravürleri seçti. Wikimedia Commons'tan 18 kamu malı resim
  indirildi (kaynaklar `blog/public/engravings/CREDITS.md`), demo `docs/demo/gravur.html`. Manşet çizimi gravüre, ajan portreleri
  Jost Amman'ın 1568 meslek gravürlerine, slogan kıvrımları ve ayraçlar baskı süslerine dönüştü. Yeni motif `wire`.
- **Sıradaki:** Zehra bakıp beğenirse main'e birleştirme ve push (sorulur).

## 2026-12-07 (akşam) — Zehra + Claude
- **7 Aralık sayısı** onaylandı, yayınlandı ve push edildi (87 sayfa, 0 hata).
- **Büyülü baskı (ADR-012, dal `feat/wizard-print`):** araştırma raporu ve demo hazırlandı, Zehra demodaki hâliyle onayladı.
  Mum ışığı, kâğıt dokusu, altın varak manşet, süslü ilk harf, telgraf şeridi, haber simgeleri, kaydırınca mürekkeple beliren paragraflar,
  okuma mumu, onay mührü ve görünmez mürekkep terimleri (`<dfn>`) siteye eklendi; EN/TR, gece/gündüz ve mobilde kontrol edildi.
- Yazar/Çevirmen/Bekçi kurallarına terim tanımları eklendi; ilk kez yarınki koşuda denenecek.
- **Sıradaki:** Zehra bakıp beğenirse main'e birleştirme ve push (sorulur). Paket 2/3 ve diğer fikirler raporda bekliyor.

## 2026-12-02 (gece) — Zehra + Claude
- **Canlı gazete (ADR-011, dal `feat/living-newspaper`):** hareketli gravürler (bugün yörüngede dönen uydu),
  ön sayfanın altında altı ajanın göz kırpan, sırayla konuşan portreleri (cümleler koşu kaydından, `content/voices/`),
  mürekkeple beliren manşet ve buhar çıkaran matbaa. 3 sayı için portre cümleleri yazıldı; deneme sayısında ajanlar işini anlatır.
- Yazar artık `motif:` seçer, Yayıncı her yayında `voices/<tarih>.json` yazar.
- **Sıradaki:** Zehra bakıp beğenirse main'e birleştirme ve push (sorulur). Yarınki koşuda yeni adımlar ilk kez denenecek.

## 2026-12-01 (gece) — Zehra + Claude
- **Yapıldı:** Ön sayfadaki makale rozeti yalnızca makalenin kaynaklarını sayıyor (3; önceden brief dahil 12).
- **Türkçe sürüm (ADR-010, dal `feat/turkish-edition`):** site `/tr` altında iki dilli (dil anahtarı, hreflang, `/tr/rss.xml`);
  yeni **Çevirmen** ajanı + Bekçi çeviri turu; günlük koşu, takım, kayıt formatı, Yayıncı güncellendi; ofiste Çevirmen masası.
- **Arşiv çevirisi:** 3 sayı / 6 yazı → Bekçi tur 1 kabul → onay bekliyor (`takimlar/blog/ceviri-arsiv/`).
- **Sıradaki:** Zehra'nın onayı → yayın → dalı main'e birleştirme (push sorulur). Kişisel Site departmanı için anayasa Madde 7 kararı.

## 2026-12-01 — Zehra + Claude
- **Sorun:** 27 Kas–1 Ara arası otomatik koşu olmadı. Günlükler: uygulama o günler kapalıydı / Code sekmesi açılmadı;
  1 Aralık'ta kaçan koşu tetiklendi ama Claude girişi eskidiği için oturum açılamadı. Ayrıca Git Bash `TZ=Europe/Istanbul`
  UTC veriyordu (kayıtlar 3 saat geri).
- **Yapıldı:** Görev açılışta çalışacak şekilde 07:00'ye alındı (kaçan koşu açılışta telafi edilir), saat komutu düzeltildi (ADR-009).
  Ofise figüran eklendi: Enes Ercan (Zehra'nın yanında).
- **Koşu 2026-12-01 (elle):** 14 aday → 10 ✅ / 4 🟡 / 1 ⛔ → brief 7 madde + Deep Dive "Anthropic and OpenAI Both Propose Slowing the Frontier".
  Bekçi tur 1 red (GitHub rakamı, CEO unvanı), tur 2 red (unvan `deck` satırında kalmış) → takıldı; Zehra 3. tura izin verdi → tur 3 **kabul**, onay bekliyor.
- **Sıradaki:** Zehra'nın yayın onayı; kaynaklar.md ve "düzeltmeyi bütün dosyada ara" kural önerileri.

## 2026-11-26 (2) — Zehra + Claude
- **Yapıldı:** Faz 6 — zamanlayıcı. Masaüstü uygulamasında zamanlanmış görev `noonwire-gunluk-kosu`
  (cron `0 12 * * *`, yük dengeleme gecikmesiyle ~12:10, Auto izin modu). Görev yalnızca
  `takimlar/blog/GUNLUK-KOSU.md` talimatını uygular; taslakları commit'leyip "onay-bekliyor"da bırakır, push/yayın yapmaz.
- **Not:** Uygulama kapalıysa koşu bir sonraki açılışta çalışır. İlk otomatik koşu: 2026-11-27.
- **Sıradaki:** Faz 7 — 2 hafta gözlem (kabul oranı, takılma noktaları, kural güncellemeleri).

## 2026-11-26 — Zehra + Claude
- **Yapıldı:** Faz 5 — ofis ekranı (`ofis/`): bağımlılıksız Node sunucusu (127.0.0.1:4400, salt okunur) +
  pixel-art haber odası: 7 masa (5 ajan, Yayın Yönetmeni, Zehra'nın cam odası), durum lambaları, konuşma balonları,
  uçan kâğıt teslimleri, baskı makinesi, duvar saati ve durum panosu; masa detayı, günün akışı, defter, koşu dosyası görüntüleyici,
  "tekrar oynat" ve 4 sn'de bir canlı yenileme. Tarayıcıda test edildi, konsol hatası yok.
- **Sıradaki:** Faz 6 — her gün 12:00 zamanlayıcı.

## 2026-11-24 (akşam) — Zehra + Claude
- **Yapıldı:** İlk gerçek ajan koşusu (Faz 4). 27 sayfa → 15 aday → 13 ✅ / 2 🟡 → brief 7 madde + Deep Dive (~890 kelime).
  Bekçi tur 1 red (02 dışı 3 cümle), tur 2 kabul. Zehra onayladı, Yayıncı yayına aldı: **No. 001**.
  Örnek sayı 23 Kasım'a taşındı.
- **Açık:** karışık ✅/🟡 maddelerde rozet kuralı (defter → kural önerisi); makale içi [1] dipnot işaretleri sitede düz metin görünüyor.
- **Sıradaki:** Faz 5 — ofis ekranı; ardından Faz 6 — 12:00 zamanlayıcı.

## 2026-11-25 — Zehra + Claude
- **Yapıldı:** Noonwire sitesi kuruldu (`blog/`, Astro 7): ön sayfa (gotik başlık, kulaklar, künye, manşet,
  2 kolon makale + gravür + "In brief" kolonu, koşu satırı), sayı sayfaları `/issue/<tarih>`, makale sayfası,
  arşiv, konular, RSS, 404, gece baskısı, mobil düzen. Örnek sayı No. 000 eklendi.
  `pnpm --dir blog build` geçiyor; tarayıcıda masaüstü/mobil, gündüz/gece kontrol edildi, konsol hatası yok.
- **Önizleme:** `pnpm --dir blog dev` → http://localhost:4321
- **Sıradaki:** Faz 4 — ilk gerçek deneme koşusu ("günlük koşuyu başlat").

## 2026-11-24 (2) — Zehra + Claude
- **Yapıldı:** Commit'ler artık sormadan (ADR-006). Pre-commit güvenlik taraması eklendi ve test edildi
  (sahte anahtar/telefon/TC/e-posta/.env/kişisel klasör → commit durdu; temiz dosyalar → geçti).
- **Sıradaki:** Faz 2 — tasarım araştırması.

## 2026-11-24 — Zehra + Claude
- **Yapıldı:** Ofis temeli kuruldu: `ANAYASA.md`, `CLAUDE.md`, `sirket/` (ajan kimliği, kayıt formatı),
  `takimlar/blog/` (iş tarifi, kurallar, kaynaklar, defter, durum), `.claude/agents/` altında 5 alt ajan
  (haber-avcisi, dogrulayici, yazar, bekci, yayinci). Kararlar ADR-001…005.
- **Yarım:** Blog sitesi ve ofis ekranı henüz yok; zamanlayıcı kurulmadı.
- **Sıradaki:** Faz 2 — tasarım araştırması ve 2–3 tasarım yönü.
