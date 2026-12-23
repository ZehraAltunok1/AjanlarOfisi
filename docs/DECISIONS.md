# Kararlar (ADR-lite)

## ADR-001: Pilot proje Noonwire teknoloji blogu (2026-11-24)
- **Bağlam:** Ajan sisteminin işleyip işlemediğini, sonucu her gün görülen ve risksiz bir projede test etmek.
- **Karar:** Genel teknoloji gelişmelerini her gün özetleyen İngilizce blog. Günlük iki yazı: Daily Brief + Deep Dive.
  Çalışma adı **Noonwire** (yayın saati 12:00). Türkçe sonra eklenecek; site baştan i18n'e hazır kurulacak.
- **Sonuç:** Sadece bu proje üzerinden ajanlarla çalışılır; Kariyer/Site/Routez departmanları sonraya.

## ADR-002: Yayın onayı Zehra'da (2026-11-24)
- **Karar:** Ajanlar taslak hazırlar, Zehra "onayla" demeden yayın yok. Push her zaman Zehra'nın onayıyla.
- **Sonuç:** Günlük akış "onay-bekliyor" durumunda biter. İleride (kalite oturunca) otomatik yayına geçiş tartışılabilir.

## ADR-003: Yönetici = ana oturum, çalışanlar = Claude Code alt ajanları (2026-11-24)
- **Bağlam:** Telegram kullanılmıyor; API anahtarı yok; makine Windows (videodaki `claude -p` + fcntl betikleri doğrudan çalışmaz).
- **Karar:** Genel Yayın Yönetmeni ana Claude oturumudur ve `takimlar/blog/takim.md`'deki prosedürü yürütür.
  Çalışanlar `.claude/agents/` altındaki alt ajanlardır. Bekçi `model: haiku` ile ayrı kafa.
- **Sonuç:** Python sürücü betiği gerekmez. Zamanlama Claude masaüstü uygulamasının zamanlanmış görevleriyle yapılacak
  (her gün 12:00, bilgisayar açıkken). İleride bulut zamanlanmış ajanına taşınabilir.

## ADR-004: Ofis ekranı yalnızca yerel (2026-11-24)
- **Karar:** Ofis görünümü blog sitesinden ayrı, `ofis/` altında yerelde çalışan bir sayfa olacak; Vercel'e gitmeyecek.
- **Sonuç:** Veri kaynağı `takimlar/*/kosu/*/olaylar.jsonl` ve `durum.json`.

## ADR-008: 12:00 zamanlanmış koşu (2026-11-26)
- **Karar:** Claude masaüstü uygulamasının zamanlanmış görevi `noonwire-gunluk-kosu`, her gün 12:00 (yerel saat, ~10 dk gecikmeyle).
  Görev istemi kısa; asıl talimat repoda `takimlar/blog/GUNLUK-KOSU.md` — değişiklikler git'te izlenir.
- **Sınırlar:** Görev Auto izin modunda kayıtlı; push/yayın/dış gönderim yok, yalnızca yerel commit. Yayın, Zehra'nın aynı
  oturumda "onayla" demesiyle.
- **Sonuç:** Bilgisayar/uygulama kapalıysa koşu açılışta yapılır. Bulut zamanlanmış ajanına geçiş Vercel ile birlikte düşünülecek.

## ADR-007: Noonwire tasarımı — eski broadsheet gazete (2026-11-25)
- **Bağlam:** Üç yön sunuldu (Öğlen Baskısı, Sinyal Terminali, İsviçre Izgarası); Zehra A'yı seçip
  "eski Times gazetesi tarzında" süslenmesini istedi.
- **Karar:** Gotik başlık (UnifrakturMaguntia), manşet Old Standard TT, metin Newsreader; kulak kutuları, künye satırı
  (Vol./No./tarih/fiyat), çok kolon + iki yana yaslı metin + büyük ilk harf, gravür tarzı SVG çizimler, ❧ ve ✦ süsleri,
  ✓/◐ doğrulama rozetleri. Gece baskısı = karanlık mod. Gerçek bir gazetenin adı/logosu/arması kullanılmaz.
- **Teknik:** Astro 7 (statik), `@astrojs/rss`; TypeScript 6 (astro check henüz TS 7 desteklemiyor).
  Arayüz metinleri `blog/src/i18n/ui.ts`'te (Türkçe sonra). Fontlar şimdilik Google Fonts'tan.
- **Sonuç:** Sayı numarası tarihten otomatik; ilk sayı "No. 000 · Specimen edition" (gerçek haber değil, gazetenin nasıl yapıldığını anlatır).

## ADR-006: Commit'ler otomatik, push onaylı (2026-11-24)
- **Bağlam:** Zehra sistemin daha otomatik olmasını, yalnızca gerçekten önemli konularda sorulmasını istedi.
- **Karar:** Claude ve ajanlar sormadan commit atar; şart: testler/build geçer ve pre-commit güvenlik taraması
  (`scripts/guvenlik-tarama.mjs`: anahtar, şifre, telefon, TC no, IBAN, e-posta, `.env`, kimlik belgeleri) temiz çıkar.
  `--no-verify` yasak. Push, yayın onayı, kural değişikliği, yeni bağımlılık, veri silme hâlâ Zehra'ya sorulur.
- **Sonuç:** Yeni klonda hook bir kez etkinleştirilir: `git config core.hooksPath .githooks`.

## ADR-005: Barındırma Vercel — sonra (2026-11-24)
- **Karar:** Blog Vercel'de yayınlanacak, ama ilk aşamada yerelde çalışılır. Site teknolojisi: Astro (öneri, tasarım aşamasında kesinleşir).

## ADR-009: Koşu açılışta + saat damgası düzeltmesi (2026-12-01) — ADR-008'i günceller
- **Bağlam:** 27 Kasım–1 Aralık arası hiçbir koşu olmadı. Uygulama günlüklerine göre: 27, 28, 30 Kasım'da uygulama hiç açılmadı;
  29 Kasım'da açıldı ama Code sekmesi yüklenmediği için zamanlayıcı devreye girmedi; 1 Aralık'ta kaçan koşu 13:10'da tetiklendi
  ama Claude girişi eskidiği için (`session_stale_relogin`) oturum açılamadı. Zehra sabit saate uyamıyor.
- **Karar:** Görev cron'u `0 7 * * *` (~07:10). O saatte uygulama kapalı olacağı için kaçan koşu, uygulamanın (Code sekmesinin)
  o gün ilk açıldığı anda çalışır. Günde tek koşu `GUNLUK-KOSU.md` ön kontrolüyle garanti. Sitedeki "12:00 baskısı" kimliği aynen kalır.
- **Ek düzeltme:** Git Bash'te `TZ=Europe/Istanbul` tanınmıyor (zoneinfo yok) ve UTC veriyordu; kayıtlar 3 saat geriydi.
  Artık `date +%Y-%m-%dT%H:%M:%S%:z` (Windows saat dilimi = Türkiye). 2026-11-24 kayıtları olduğu gibi bırakıldı.
- **Sonuç:** Zehra'nın yapması gereken: Code sekmesini açmak, giriş uyarısı çıkarsa yeniden girmek.

## ADR-011: Canlı gazete — gravürler, ajan portreleri, mürekkeplenen manşet (2026-12-02)
- **Bağlam:** Zehra blogun "canlı portreli büyülü gazete" havası vermesini, daha ilgi çekici olmasını istedi.
  Bir filmdeki gazetenin adını, görünüşünü ya da karakterlerini kopyalamıyoruz; Noonwire'ın kendi gravür ve
  ajan karakterleriyle özgün bir "canlı gazete" yapıyoruz. Zehra üç yönün üçünü de seçti (A + B + C).
- **Karar:**
  - **A · Canlı gravür:** makalenin çizimi konusuna göre hareket eder (`motif:` frontmatter; yoksa ilk etiketten tahmin).
    Yeni motif `orbit`. Yazar seçer, Çevirmen korur.
  - **B · Ajan portreleri:** ön sayfanın altında altı ajan oval çerçevelerde (ofisteki piksel karakterler) göz kırpar,
    etrafa bakar ve sırayla bir cümle söyler. Cümleler `blog/src/content/voices/<tarih>.json`'dan gelir; Yayıncı bunları
    yalnızca o koşunun `olaylar.jsonl` kayıtlarından yazar (haber içeriği hakkında iddia yok). Dosyası olmayan sayılarda
    ajanlar işlerini anlatır.
  - **C · Mürekkeplenen manşet:** ana manşet sayfa açılınca soldan sağa mürekkeple belirir; baskı şeridinde küçük bir
    matbaa döner ve buhar çıkarır.
  - Erişilebilirlik: `prefers-reduced-motion` açıksa bütün hareket durur; bütün cümleler metin olarak sayfada.
- **Sonuç:** Yeni bağımlılık yok (saf SVG + CSS, uydunun yörüngesi SVG animasyonu). Portre cümleleri Zehra'nın
  "onayla"sından sonra yazılır ama yalnızca kayıttaki olayları aktarır; ileride Bekçi kontrolüne eklenebilir.

## ADR-010: Türkçe sürüm — Çevirmen ajanı (2026-12-01)
- **Bağlam:** Zehra blogun Türkçe bir alternatifini istedi. Seçenekler: (a) Yazar iki dilde yazar, (b) ayrı bir Çevirmen
  ajanı kabul edilmiş İngilizceyi çevirir. Zehra (b)'yi ve eski 3 sayının da çevrilmesini seçti.
- **Karar:**
  - Site: sayfalar `[...lang]` rotasına taşındı; İngilizce adresler aynı kaldı, Türkçe `/tr/...`. Türkçe yazılar
    `blog/src/content/posts/tr/` altında **İngilizceyle aynı dosya adıyla** (`lang: tr`); iki dil birbirine bu adla bağlanır.
    Sayı numaraları dilden bağımsız (No. 002 iki dilde de 002). Başlıkta dil anahtarı, `hreflang`, dil başına RSS (`/tr/rss.xml`).
  - Akış: … → Bekçi **kabul** (İngilizce) → **Çevirmen** (`03-ozet.tr.md`, `04-makale.tr.md`) → **Bekçi çeviri turu**
    (ölçüt İngilizce taslak; en fazla 2 red) → Zehra'nın tek "onayla"sı iki dili birlikte yayınlatır.
  - Doğrulama yalnızca İngilizcede yapılır; çeviri yeni bilgi ekleyemez, bir şey çıkaramaz (`kurallar.md` → "Türkçe çeviri").
  - Etiketler (`tags`) iki dilde aynı İngilizce kısaltmalar (adresler için).
- **Sonuç:** Günlük koşu biraz uzar (bir ajan + bir bekçi turu). Çeviri takılırsa İngilizce yine onaya hazır kalır.
  Arşiv çevirisi tek seferlik bir koşuyla `takimlar/blog/ceviri-arsiv/` altında yapıldı (eski koşu kayıtlarına dokunulmadı).

## ADR-012: Büyülü baskı atmosferi — mum ışığı, varak, mühür, telgraf şeridi, görünmez mürekkep (2026-12-07)
- **Bağlam:** Zehra Pinterest'teki "büyücü dünyası" estetiğini, daha çok görsel ve hareket istedi.
  Araştırma `docs/BUYULU-GAZETE-ARASTIRMASI.md`, demo `docs/demo/buyulu-gazete.html`. Zehra demodaki hâliyle onayladı.
  Bir film ya da kitabın adını, armasını, gazete düzenini kopyalamıyoruz; genel "dark academia" ve Viktorya baskı öğelerini kullanıyoruz.
- **Karar:**
  - Her sayfada: gece baskısında titreyen mum ışığı + loş köşeler, gündüz hafif sıcak vinyet; çok hafif kâğıt dokusu (`Atmosphere.astro`).
  - Süslü ilk harf (kırmızı, altın çerçeveli), başlıkta altın kıvrımlar ve kulaklarda varak çerçeve.
  - Ön sayfa: günün başlıklarıyla akan telgraf şeridi, manşette altın varak parıltısı, her habere başlığından seçilen küçük simge
    (`lib/vignettes.ts`), sayının sonunda "editör onayıyla baskıya girdi" mum mührü (kişi adı yok).
  - Paragraflar kaydırınca mürekkeple belirir (CSS scroll-driven animations; desteklemeyen tarayıcıda normal görünür).
  - Derinlemesine yazıda okudukça kısalan mum; yazı sayfalarının sonunda da mühür.
  - Görünmez mürekkep terimleri: yazıda `<dfn title="…">terim</dfn>`, sitede üzerine gelince/odaklanınca tanım belirir.
    Yazar ekler, Çevirmen çevirir, Bekçi denetler (`kurallar.md` → "Görünmez mürekkep terimleri"). Yayınlanmış yazılara geri dönük eklenmedi.
- **Sonuç:** Hepsi SVG + CSS, yeni bağımlılık yok. `prefers-reduced-motion`'da tüm hareket durur, içerik eksiksiz kalır;
  süsler `aria-hidden`. Manşetteki eski mürekkep animasyonundan bulanıklık filtresi çıkarıldı (altın varakla birlikte metni görünmez yapıyordu).

## ADR-013: Kamu malı gravürler — manşet, ajan portreleri, baskı süsleri (2026-12-08)
- **Bağlam:** Zehra kodla çizilen resimlerin daha güzel olmasını istedi ve seçenekler arasından telifsiz eski gravürleri seçti.
  Adaylar Wikimedia Commons'tan listelendi, Zehra indirmeye izin verdi; karşılaştırma demosu `docs/demo/gravur.html`.
- **Karar:**
  - Manşet çizimi (ADR-011'deki SVG motifler) yerine motif başına bir gravür: `press`, `chip`, `lock`, `atom`, `orbit`, `globe`
    ve yeni `wire`. Eşleme `lib/motifs.ts` → `PLATES`. Gravür mürekkeple belirir, yavaşça yakınlaşır, arada altın parıltı geçer.
  - Ajan portreleri: piksel yüzler yerine Jost Amman'ın 1568 meslek gravürleri (avcı, gözlükçü, çizer, fenerci, gökbilimci,
    matbaacı), altın oval çerçevede hafifçe sallanır; konuşan ajan aydınlanır.
  - Baskı süsleri saydam PNG olarak maske ile altına boyanır: slogan kıvrımları, `✦ ✦ ✦` ayraçları, portre galerisi başlığı.
  - Gündüz gravür kâğıda basılı gibi (multiply); gece ters çevrilmez, mum ışığında duvardaki eski baskı gibi loşlaşır.
  - Dosyalar `blog/public/engravings/` (gri JPEG, kırpılmış/küçültülmüş, toplam ~1,6 MB), kaynaklar `CREDITS.md`.
  - Elenenler: çıplak figürlü Hollar şeridi, tüfekli avcı (yerine boru öttüren avcı), baykuşlu süsler.
- **Sonuç:** Yeni bağımlılık yok. Küçük haber simgeleri ve mum mühür kodla çizilmeye devam ediyor (küçük boyutta gravür
  detayı kayboluyor; mühürdeki tarih her sayıda değişiyor). Ajanlar resim indirmez; yeni gravür yalnızca Zehra'nın onayıyla eklenir.

## ADR-014: Yüklenebilir web uygulaması (PWA) temeli + yayına hazırlık (2026-12-08)
- **Bağlam:** Zehra okurların haberleri bir uygulamada takip etmesini istedi. Araştırma `docs/UYGULAMA-ARASTIRMASI.md`;
  Zehra "önce yayın + uygulama temeli" yolunu seçti (aşama 0 ve 1). Mağaza uygulaması ve bildirimler sonraya kaldı.
- **Karar:**
  - Dil başına web uygulaması manifesti (`/manifest.webmanifest`, `/tr/manifest.webmanifest`), mum mühürlü "N" ikonları (`public/icons/`).
  - Service worker (`public/sw.js`): sayfalar önce ağdan, yoksa önbellekten; resim ve yazı tipleri önce önbellekten.
    Son 7 sayı iki dilde ve gravürler `/offline-pages.json` listesiyle önceden kaydedilir; yeni sayı yayınlanınca liste değişir,
    önbellek arka planda yenilenir. Kaydedilmemiş sayfada iki dilli "Hat kesik" sayfası. Yalnızca derlenmiş sitede çalışır.
  - Arşiv araması: Pagefind (yeni geliştirme bağımlılığı, MIT; derlemeden sonra çalışır, sunucu gerekmez). Yalnızca yazı gövdeleri
    dizinlenir, dil başına ayrı dizin. `/search` ve `/tr/search`.
  - "Takip et" sayfası (`/follow`, `/tr/follow`): iPhone/Android/bilgisayar için ana ekrana ekleme rehberi, destekleyen tarayıcıda
    "Uygulamayı yükle" düğmesi, RSS adresi, "öğlen bildirimleri yakında" notu.
  - Hesap, izleme, çerez yok; tercihler okurun cihazında.
  - Yayın: `blog/vercel.json` (Vercel'de kök dizin `blog`). Hesap açma ve depoyu bağlama Zehra'nın işi.
- **Sonuç:** Ajan akışı değişmedi; her onaylı sayı push edilince site ve uygulama birlikte güncellenir.
  Bildirimler (aşama 2) için sunucu seçimi ve KVKK metni ayrıca karara bağlanacak.


## ADR-015: Medya takımı ve İçerik Üreticisi (2026-12-12)
- **Bağlam:** Zehra Noonwire'ı bir içerik markasına dönüştürmek, şirkete İçerik Üreticisi pozisyonu açmak istedi.
  Araştırma `docs/MEDYA-ARASTIRMASI.md`; Zehra önerilen yolu seçti.
- **Karar:**
  - Yeni takım `takimlar/medya/`, yeni ajan `icerik-uretici` (Sonnet). Yalnızca **yayınlanmış** sayıdan, yeni bilgi eklemeden
    paylaşım paketi hazırlar; Bekçi "medya turu" ile denetler (en fazla 2 red). Ajanlar paylaşmaz; Zehra kopyalayıp paylaşır.
  - Aşama 1 kanalları: e-posta bülteni (Substack, EN ve TR iki ayrı yayın), LinkedIn, X + Bluesky (ortak dizi). İki dil.
  - Tek satırlık yapay zekâ beyanı her parçada; sahte sunucu/klon ses yok. Hesaplar Noonwire adıyla, Zehra'nın adı görünmez.
  - Akış: Zehra "onayla" → Yayıncı → aynı oturumda medya koşusu → `paylasima-hazir`.
  - Ön koşul: site yayına alınır (Vercel, ADR-014). Adres belli olana dek linkler `{SITE}` yer tutucusuyla yazılır.
- **Sonuç:** Anayasa değişmedi. Görsel kartlar (aşama 2) ve video/ses (aşama 3) ayrıca karara bağlanacak;
  ölçüm için Zehra haftalık takipçi/abone sayılarını paylaşırsa ajan rapor eder.

## ADR-016: İş Arama departmanı ve Kariyer Kanadı (2026-12-23)
- **Bağlam:** Zehra, açık ilanlara bakıp başvuru hazırlayan, etkinlikleri takip eden ve onun adına mail taslağı yazan bir departman istedi. Repo herkese açık.
- **Karar:** Kişisel veri (CV, profil, ilanlar, taslaklar, gönderim kaydı) repo dışında `Desktop/IsArama` klasöründe durur; ofis onu yalnızca yerelde okur.
  Ajanlar: ilan-avcisi, etkinlik-takipcisi, eslestirici, basvuru-yazari, postaci; denetimi Bekçi yapar (iş arama turu).
  Hiçbir mail Zehra sohbette o maili tek tek adıyla onaylamadan gitmez; ajanlar hesaplara giriş yapmaz, form göndermez.
  Bu yetkiler ANAYASA Madde 10'dur; Zehra 2026-12-23'te onayladı (Madde 1 ve 7'ye istisna notları düşüldü).
- **Ofis:** sahne aşağı uzadı (960×930), kemerli kapının ardında Kariyer Kanadı (ilan panosu, posta kutusu, 5 masa). Karakterler artık
  teslimde kâğıtla yürüyüp konuşuyor, boşta birbirini ziyaret ediyor; hareket azaltma tercihinde ve tekrar oynatmada sessiz kalıyor.

## ADR-017: Kariyer Paneli — yerel, salt okunur iş arama ekranı (2026-12-23)
- **Bağlam:** Zehra iş arama departmanı için bir site istedi; seçimi "yerel iş arama paneli" oldu. Veri kişisel ve repo dışında.
- **Karar:** Ofis sunucusuna `/kariyer.html` ve `/api/kariyer`, `/api/kariyer/run` eklendi; ayrı sunucu, bağımlılık yok, yalnızca 127.0.0.1.
  Ajan çıktıları sabit bir alan biçimine bağlandı (`### <id>` + `- alan: değer`, gövde ```text``` içinde) ki panel güvenle okusun.
  Panel hiçbir şey göndermez; her taslak için sohbete yazılacak komutu gösterir (Madde 10.1: onay yalnızca sohbetten).
  Kurgusal örnek veri `ofis/ornek-isarama/` (`--ornek`, port 4401) ile denenir; gerçek veri asla repoya girmez.

## ADR-018: Kariyer Paneli'nde "başvurdum" işareti — panelin tek yazması (2026-12-23)
- **Bağlam:** Zehra başvurduğu ilanlara panelden tik atmak ve başvurularını tek listede görmek istedi.
- **Karar:** `POST /api/kariyer/basvuru` yalnızca `IsArama/basvurular.json`'a yazar (işaret, durum, elle ekleme, silme).
  Yalnızca aynı makineden ve aynı kökenden gelen JSON kabul edilir (Host/Origin denetimi, 4 KB sınır, id deseni); başka uç hâlâ salt okunur.
  Gmail'de bulunan başvurular bir kez bu dosyaya aktarıldı. Eşleştirici öneri yapmadan önce bu listeyi okur.
- **Sınır:** İşaret yalnızca Zehra'nın kendi kaydıdır; hiçbir şey göndermez ve mail onayı sayılmaz (Madde 10.1).
