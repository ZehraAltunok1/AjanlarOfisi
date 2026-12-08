# The Noonwire'ı bir uygulamaya çevirmek — araştırma raporu (2026-12-08)

> Zehra'nın sorusu: "İnsanların bu haberleri takip edecekleri bir uygulama olsun; ne ekleyebiliriz, nasıl bir uygulamaya çevirebiliriz?"
> Bu rapor karar vermen için seçenekleri, maliyetleri ve önerimi toplar. Hiçbir şey kurulmadı, satın alınmadı, hesap açılmadı.

## 1. Kısa cevap

1. **Önce site internete çıkmalı.** Bugün The Noonwire yalnızca senin bilgisayarında çalışıyor (ADR-005: Vercel "sonra").
   Okurun takip edebilmesi için her yolun ilk adımı bu. Vercel veya Cloudflare Pages ücretsiz planı yeter.
2. **Önerim: önce "yüklenebilir web uygulaması" (PWA), sonra gerekirse mağaza uygulaması.**
   Aynı Astro kodu telefonda uygulama gibi açılır, ana ekrana eklenir, çevrimdışı okunur ve **öğlen bildirimi** gönderebilir.
   Mağaza ücreti yok, Apple incelemesi yok, ajan akışı hiç değişmez.
3. **Mağaza uygulaması (App Store / Google Play) ikinci adım olsun.** Apple, "web sitesini sarmalayan" uygulamaları
   sık sık reddediyor (Kılavuz 4.2 "asgari işlev"). Mağazaya ancak siteden fazlasını sunan özelliklerle (ana ekran widget'ı,
   sesli bülten, çevrimdışı arşiv) girmeye değer.
4. **Uygulamaya ek olarak kanallar:** Telegram kanalı ve haftalık e-posta, okura uygulama indirmeden ulaşmanın en ucuz yolu.

## 2. Üç yol

### Yol A — Yüklenebilir web uygulaması (PWA) · **önerilen ilk adım**
- **Ne:** Siteye bir "manifest" ve "service worker" eklenir. Okur siteyi açınca "Ana ekrana ekle" der; ikonuyla, tam ekran açılır.
- **Ne yapabilir:**
  - Çevrimdışı okuma: günün sayısı telefona kaydedilir, metroda internet yokken de okunur.
  - **Bildirim:** "Öğlen baskısı çıktı" gibi günde bir bildirim. Android'de her tarayıcıda; iPhone'da iOS 16.4'ten beri,
    ama **yalnızca ana ekrana eklenmiş** uygulamada ve okur bir düğmeye bastıktan sonra izin istenerek.
  - Konu takibi, kaydetme, okundu işaretleri (telefonda saklanır, hesap gerekmez).
- **Kısıtlar:**
  - iPhone'da okur uygulamayı Safari → Paylaş → Ana Ekrana Ekle ile kurmalı; bunu sitede küçük bir rehberle anlatmak gerekir.
  - AB'de iPhone PWA bildirimleri çalışmıyor (Türkiye'yi etkilemiyor, yabancı okur için not).
  - Mağazada görünmez; keşfedilmesi siteden olur.
- **Maliyet:** 0 ₺. Bildirim için küçük bir sunucu parçası gerekir (bkz. §5): ücretsiz katmanlarla karşılanır.
- **Emek:** Orta (≈ 2–4 gün): manifest + ikonlar, service worker, bildirim aboneliği, "ana ekrana ekle" rehberi.

### Yol B — Mağaza uygulaması (Capacitor ile)
- **Ne:** Aynı Astro çıktısı Capacitor ile iOS ve Android kabuğuna konur; mağazalarda yayınlanır.
  Expo/React Native de mümkün ama arayüzü baştan yazmak gerekir; Astro için doğal yol Capacitor.
- **Artıları:** Mağazada bulunur; gerçek bildirimler (APNs/FCM), ana ekran widget'ı, sesli bülten arka planda çalar.
- **Eksileri:**
  - **Apple reddi riski:** "Siteden farkı ne?" sorusu. Yalnızca bildirim eklemek bazen yetmiyor; çevrimdışı arşiv,
    widget gibi yerel özellikler gerekir.
  - Bildirimin çalışması için site dosyaları uygulamanın içine paketlenmeli (uzaktaki adresi açan kabukta bildirim sorun çıkarıyor).
    Yani her yeni sayıda uygulama içeriği internetten çekmeli; bu ek bir veri katmanı (JSON) demek.
  - Her sürüm için mağaza incelemesi, gizlilik formları, ekran görüntüleri.
- **Maliyet:** Apple Developer Programı yılda **99 $**, Google Play tek seferlik **25 $**. Hesaplar senin adına açılır (senin kararın ve işin).
- **Emek:** Yüksek (≈ 1–2 hafta + inceleme süreleri).

### Yol C — Okura giden kanallar (uygulamasız takip)
| Kanal | Nasıl | Maliyet | Not |
| --- | --- | --- | --- |
| **RSS** | Zaten var (`/rss.xml`, `/tr/rss.xml`) | 0 | Sitede daha görünür bir "Takip et" sayfası yeterli |
| **Telegram kanalı** | Her sayı yayınlandığında kanala kısa özet + bağlantı | 0 (Bot API ücretsiz) | Türkiye'de çok kullanılıyor; en ucuz "bildirim" |
| **Haftalık e-posta** | Haftanın en iyi 5 haberi | Buttondown ücretsiz 100 aboneye kadar; RSS'ten otomatik gönderim ücretli olabilir | E-posta adresi kişisel veri: KVKK aydınlatma metni gerekir |
| **WhatsApp Kanalı** | Elle paylaşım | 0 | Otomatik gönderim resmî yoldan zor; elle yapılır |

> **Kural notu:** Bugünkü kurala göre ajanlar sosyal medyaya paylaşım yapamaz ve e-posta gönderemez.
> Telegram/e-posta otomatik olacaksa bu kural değişmeli: öneri, gönderimin yalnızca senin "onayla" dediğin sayıda,
> yayınla aynı anda, Yayıncı tarafından yapılması. Bu senin kararın.

## 3. Uygulamaya eklenebilecek özellikler

Önem sırasıyla; "Yol" sütunu hangi yolda mümkün olduğunu gösterir.

| # | Özellik | Ne yapar | Yol | Emek |
| --- | --- | --- | --- | --- |
| F1 | **Öğlen bildirimi** | Günde en fazla 1 bildirim: "Öğlen baskısı çıktı · bugün 7 haber". Saat ve gün okur tarafından seçilir, sessiz saatler var | A, B | O |
| F2 | **Konu takibi** | Okur "yapay zekâ, güvenlik, çipler" seçer; ön sayfa ve bildirim ona göre sıralanır | A, B | O |
| F3 | **Çevrimdışı okuma** | Son 7 sayı telefona kaydedilir | A, B | K |
| F4 | **Kaydet / okuma listesi** | Habere yer imi; hesap gerekmez (telefonda saklanır) | A, B | K |
| F5 | **Arşivde arama** | Tüm sayılarda arama (Pagefind: sitenin içine gömülü, ücretsiz, sunucusuz) | A, B, site | K |
| F6 | **Sesli bülten** | Günün Özeti'ni sesli dinleme ("öğlen radyosu"). Başlangıçta telefonun kendi sesi (Web Speech, ücretsiz) | A (ön planda), B (arka planda) | O |
| F7 | **Kaynak izi** | Her iddiaya dokununca hangi kaynakla doğrulandığı görünür (araştırma raporundaki C3) | A, B, site | O |
| F8 | **Terim sözlüğü** | Görünmez mürekkep terimleri (`<dfn>`) tek bir sözlük sayfasında birikir | A, B, site | K |
| F9 | **Haftalık özet** | Pazar günü haftanın 5 haberi; uygulamada kart, isteyene e-posta | A, B, C | O |
| F10 | **"Düzeltme bildir"** | Okur bir hatayı işaretler; Bekçi bir sonraki koşuda bakar | A, B | O (sunucu + kötüye kullanım koruması gerekir) |
| F11 | **Ana ekran widget'ı** | Telefonun ana ekranında günün manşeti ve gravürü | yalnız B | Y |
| F12 | **Nazik seri** | "Bu hafta 4 sayı okudun." Suçlayıcı seri yok, kaçırınca uyarı yok | A, B | K |

K = küçük (≤1 gün), O = orta (2–4 gün), Y = yüksek (1 hafta+).

**Uygulamaya özel görünüm fikirleri** (mevcut büyülü baskı tarzıyla):
- Açılış ekranında mum mührünün basılması, sonra günün gravürünün mürekkeple belirmesi.
- Bildirim ikonu olarak küçük "N" mührü; bildirim metni gazete dili: "Öğlen baskısı matbaadan çıktı."
- Kaydedilen haberler "çekmece", okunanlar sayfa kenarında küçük bir mürekkep izi.

## 4. Önerilen yol haritası

| Aşama | İçerik | Ön koşul / karar |
| --- | --- | --- |
| **0 · Yayına çık** | Siteyi Vercel'e (ya da Cloudflare Pages'e) koy, alan adı seç | Senin hesabın ve alan adı kararın |
| **1 · PWA temeli** | Ana ekrana ekleme, ikon, çevrimdışı son 7 sayı, arşiv araması (F3, F5), "Takip et" sayfası (RSS + nasıl kurulur rehberi) | Yok |
| **2 · Takip** | Öğlen bildirimi + konu takibi (F1, F2), kaydetme (F4), nazik seri (F12) | Bildirim sunucusu seçimi (§5), KVKK metni |
| **3 · Kanallar** | Telegram kanalı, haftalık özet (F9) | Ajan kuralının değişmesi (§2 not) |
| **4 · Mağaza** | Capacitor ile iOS/Android, widget ve arka planda sesli bülten (F6, F11) | 124 $ ilk yıl, mağaza hesapları; 1–3. aşamalarda okur ilgisi görülmesi |

Her aşama ayrı dal ve ayrı onayla ilerler; aşama 1 en küçük ve en güvenli başlangıç.

## 5. Bildirim için sunucu seçenekleri (aşama 2)

Site statik; bildirim aboneliklerini saklayıp öğlen göndermek için küçük bir parça gerekiyor.

| Seçenek | Ücret | Artı | Eksi |
| --- | --- | --- | --- |
| **Kendi küçük fonksiyonumuz** (Vercel/Cloudflare ücretsiz katman + standart Web Push) | 0 | Veri bizde, üçüncü taraf yok, KVKK açısından en temiz | Biraz daha kod |
| **OneSignal** | Ücretsiz planda web bildirimi sınırsız abone (gönderim başına 10.000); mobil uygulama bildiriminde aylık 1.000 aktif kullanıcı sınırı | Hızlı kurulum, panel | Okur verisi yurt dışında üçüncü tarafta; KVKK metninde belirtilmeli |

Önerim: **kendi küçük fonksiyonumuz.** Abonelik yalnızca bildirim için gereken teknik anahtarı tutar; ad, e-posta, konum yok.

## 6. Gizlilik ve kurallar

- Hesap ve giriş **olmadan** başlamayı öneriyorum: tercihler okurun telefonunda kalır, kişisel veri toplanmaz.
- Bildirim aboneliği ve e-posta listesi başlarsa: kısa bir KVKK aydınlatma metni, "aboneliği sil" düğmesi.
- Bildirim tonu: günde en fazla 1, kapatması tek dokunuş, "kaçırdın" türünden suçlayıcı mesaj yok.
- Ajanlar bildirim/e-posta/Telegram gönderimini **yalnızca senin onayladığın sayıda** yapar; kural değişikliği senin onayınla `kurallar.md`'ye yazılır.
- Sitede senin adın yine görünmez; mağaza hesapları açılırsa geliştirici adı mağazada görünür (Apple/Google kuralı), bunu bilerek karar vermek gerekir.

## 7. Senden beklenen kararlar

1. Site hangi adreste yayına çıksın (Vercel ücretsiz adresi mi, kendi alan adın mı)?
2. Aşama 1 (PWA temeli) ile başlayalım mı?
3. Bildirimler: kendi fonksiyonumuz mu, OneSignal mı?
4. Telegram kanalı / haftalık e-posta isteniyor mu? İstenirse ajan kuralı nasıl değişsin?
5. Mağaza uygulaması: şimdilik bekletelim mi?

## Kaynaklar

- Apple / WebKit — Web Push for Web Apps on iOS and iPadOS: https://webkit.org/?p=13878
- Apple — Sending web push notifications in web apps and browsers: https://developer.apple.com/documentation/usernotifications/sending-web-push-notifications-in-web-apps-and-browsers
- OneSignal — Web push for iOS: https://documentation.onesignal.com/docs/web-push-for-ios
- MagicBell — PWA iOS limitations: https://www.magicbell.com/blog/pwa-ios-limitations-safari-support-complete-guide
- Apple Developer Forums — 4.2 Minimum Functionality reddi örnekleri: https://developer.apple.com/forums/thread/806726 , https://developer.apple.com/forums/thread/94920
- MobiLoud — App Store guidelines for WebView apps: https://www.mobiloud.com/blog/app-store-review-guidelines-webview-wrapper
- Apple Developer Forums — PWA Builder ile push: https://developer.apple.com/forums/thread/789719
- Capacitor ve Astro: https://publish.obsidian.md/pkc/Hub/Tech/Capacitor
- PkgPulse — React Native vs Expo vs Capacitor (2026): https://www.pkgpulse.com/guides/react-native-vs-expo-vs-capacitor-cross-platform-mobile-2026
- Mağaza ücretleri (2026): https://studio.adalo.com/blog/apple-developer-program-guide , https://magora-systems.com/google-play-developer-account-cost/
- OneSignal — ücretsiz plan değişiklikleri: https://onesignal.com/blog/whats-changing-on-onesignals-free-plan/ , https://documentation.onesignal.com/docs/billing-faq
- Buttondown özellikleri: https://buttondown.com/features
- RSS → Telegram örnekleri: https://rss.app/news-alerts/telegram , https://github.com/dntsk/rss2tlgrm
- Particle (yapay zekâ destekli haber uygulaması örneği): https://techcrunch.com/2025/05/06/particle-brings-its-ai-powered-news-reader-to-the-web
