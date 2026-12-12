# Medya araştırması — Noonwire'ı içeriğe dönüştürmek (2026-12-11)

> Zehra'nın isteği: şirkete bir **İçerik Üreticisi** pozisyonu açmak ve Noonwire için bir **medya tarafı** kurmak;
> siteyi tek başına bir blog olmaktan çıkarıp dağıtılan bir içerik markasına dönüştürmek.
> Bu belge araştırma + öneridir; hiçbir şey devreye alınmadı. Kararlar en altta.

---

## 1. Bugünkü durum

- Her gün iki yazı çıkıyor: **Daily Brief** (7 madde) ve **Deep Dive** (~850–1000 kelime), İngilizce + Türkçe.
- Hepsi kaynaklı, ✅/🟡 etiketli, Bekçi'den geçmiş. Yani **ham malzeme zaten doğrulanmış** — medya tarafının en büyük avantajı bu.
- Site Astro ile derleniyor; RSS var, PWA var, arama var. **Henüz canlı bir adres yok** (ADR-014: Vercel bağlantısı Zehra'yı bekliyor).
  Her sosyal gönderi okuru bir yere yönlendirmek isteyeceği için **önce sitenin yayında olması gerekir.**
- Anayasa: hiçbir ajan sosyal medyaya yazamaz, e-posta gönderemez, siteye giriş yapamaz (Madde 1). Bu, medya tarafının şeklini belirliyor:
  **ajanlar paketi hazırlar, gönderme düğmesine Zehra basar.**

## 2. Araştırmadan çıkanlar

### 2.1 Tek yazıdan çok format ("repurposing")
- Uygulayıcı rehberlerinin ortak önerisi: uzun içerikten **kendi başına anlam taşıyan anları** çıkar (çarpıcı bir rakam, net bir "neden önemli",
  bir "bizim yorumumuz"), her biri için platforma uygun ayrı bir parça yaz; aynı metni her yere kopyalama.
- **LinkedIn:** güçlü bir ilk cümle + tek bir çıkarım. **X:** kısa özetler; dizi (thread) yazılacaksa her gönderi tek başına anlaşılmalı;
  X'te videolar bir dakikanın altında tercih ediliyor.
- Kısa videoların büyük kısmı **sessiz izleniyor** → altyazı şart.
- Kaynakların çoğu pazarlama blogları ve araç satıcıları; **günlük teknoloji bültenine özel 2026 verisi bulunamadı.** Ölçüp öğrenmek gerekecek.

### 2.2 Yapay zekâ etiketi ve okur güveni (bizim için en kritik konu)
- **YouTube:** gerçekçi görünen sentetik/değiştirilmiş içerik beyan edilmeli; başkasının sesinin klonlanması beyan gerektiren örneklerden.
  Mayıs 2026'dan beri YouTube fotogerçekçi yapay zekâ içeriğini kendisi de algılayıp etiketliyor. YouTube'a göre etiket tek başına erişimi veya
  para kazanmayı etkilemiyor. (Birincil kaynak: YouTube yardım sayfası ve blogu.)
- **TikTok:** gerçekçi sentetik kişi/olay/ses için görünür etiket istendiği bildiriliyor; resmî metni doğrulayamadım — kullanmadan önce bakılmalı.
- **Okur güveni:** Reuters Institute'un 2026 raporuna dair ikincil bir habere göre insanların yalnızca ~%12–14'ü **tamamen yapay zekâyla
  üretilmiş haberden** rahat; "insan üretti, yapay zekâ yardım etti" kabulü çok daha yüksek (~%45). (Rapor sayfası açılmadı, rakamlar ikincil kaynaktan.)
  Küçük bir 2026 deneyinde (40 kişi) **uzun, ayrıntılı** yapay zekâ beyanı güveni düşürdü; **tek satırlık beyan** ile beyansız arasında fark çıkmadı.
- **Sonuç:** Noonwire'ın gerçek farkı "yapay zekâ yazdı" değil, **"her cümlenin kaynağı var ve bir insan onaylıyor"**. Medya tarafı bunu öne çıkarmalı;
  tek satırlık, dürüst bir beyan kullanmalı ("Ajanlar hazırlar, kaynakları denetlenir, bir editör onaylar"). Sahte insan sunucu veya
  gerçek bir kişinin klon sesi **kullanılmamalı**.

### 2.3 E-posta bülteni platformları (ücretsiz katmanlar, ikincil kaynaklar — fiyat sayfasından teyit edilmeli)
| Platform | Ücretsiz katman | Not |
|---|---|---|
| beehiiv | 2.500 aboneye kadar, 1 yayın | Para kazanma ücretli katmanda |
| Substack | Abone/gönderim sınırı yok | Ücretli aboneliklerden %10 alır; kendi keşif ağı var |
| Kit (ConvertKit) | ~10.000 aboneye kadar | Otomatik dizi yok |
| Buttondown | 100 aboneye kadar | Markdown dostu, eklentiler ücretli |

Bülten metni zaten var (Daily Brief); bu kanal **en az ek emekle en sadık okuru** getirir.

## 3. Kanal seçenekleri (emek / fayda)

| Kanal | Ne olur | Ek emek | Not |
|---|---|---|---|
| **E-posta bülteni** | Brief'in e-posta sürümü, öğlen | Çok düşük | En güvenilir kanal; abone listesi senin |
| **LinkedIn** (EN + TR) | Günde 1 gönderi: Deep Dive'dan tek çıkarım | Düşük | Teknoloji okuru burada |
| **X / Bluesky** | Brief'ten 3–5 gönderilik kısa dizi | Düşük | Haber hızı burada |
| **Instagram kaydırmalı görsel** | Brief'ten 5–7 kart (gravür estetiğiyle) | Orta | Görsel şablon bir kez yapılır, sonra otomatik |
| **Kısa dikey video** (Shorts/Reels/TikTok) | 30–45 sn, altyazılı, ses + kartlar | Yüksek | En geniş erişim; ses ve etiket kararı gerekir |
| **Sesli özet / podcast** | Brief'in 3–4 dakikalık okunuşu | Orta | Sentetik ses kullanılırsa açıkça beyan edilir |

## 4. Öneri: Medya takımı ve İçerik Üreticisi pozisyonu

**Yer:** `takimlar/medya/` (blog takımının yanına, ayrı takım). **Ajan:** `icerik-uretici`.

**Ne zaman çalışır:** Yalnızca Zehra bir sayıyı **onayladıktan ve yayınlandıktan sonra**. Onaylanmamış taslaktan medya üretilmez
(yanlış bir şey sosyalde blogdan önce yayılmasın).

**Girdi:** O günün yayınlanmış brief + Deep Dive (EN + TR). **Yeni bilgi eklemez**, yalnızca yayınlanmış metindeki iddiaları kullanır.

**Çıktı:** `takimlar/medya/kosu/D/` → `01-paket.md` (ve `.tr.md`): seçilen her kanal için kopyala-yapıştır hazır metin
(gönderi, dizi, kart metinleri, video senaryosu + altyazı, bülten girişi), her parçada kaynak/okuma linki ve tek satırlık beyan.

**Denetim:** Mevcut **Bekçi** ek bir "medya turu" yapar: abartı/tık tuzağı başlık var mı, yayınlanmış metinde olmayan iddia var mı,
🟡 maddeler kesinmiş gibi sunulmuş mu, karakter sınırları tutuyor mu. En fazla 2 red turu (Madde 5).

**Gönderme:** Ajan **göndermez**. Zehra ofis ekranında paketi görür, kopyalar, kendi hesaplarından paylaşır
(ya da ileride bir zamanlama aracına kendisi yükler). Anayasa değişmeden kurulabilir.

**Ölçüm (sonra):** Zehra haftada bir takipçi/abone sayısını bir dosyaya yazarsa ajan hangi formatın tuttuğunu raporlar.

### Aşamalar
1. **Aşama 0 — Ön koşul:** siteyi yayına al (Vercel + adres). Noonwire adıyla hesapları Zehra açar (kişisel adın görünmez).
2. **Aşama 1 — Metin kanalları:** bülten + LinkedIn + X/Bluesky. İçerik Üreticisi + Bekçi medya turu. 2 hafta dene.
3. **Aşama 2 — Görsel:** Instagram kartları için şablon (sitedeki gravür/varak estetiği), ajan kart metnini yazar, derleme kartı üretir.
4. **Aşama 3 — Video/ses:** kısa video ve sesli özet. Ses kararı (Zehra'nın kendi sesi mi, beyanlı sentetik ses mi) ve ücretli araç gerekip
   gerekmediği ayrıca sorulur.

## 5. Riskler
- **Hız baskısı:** sosyal medya hızı ödüllendirir; bizim akış öğlen onayla ilerliyor. Kabul edilecek bir ödünleşim: hızlı değil, **güvenilir**.
- **Kopya kuralı (Madde 4):** kartlarda/videoda başka yayının görseli, logosu, cümlesi kullanılmaz; yalnızca kamu malı gravürler ve kendi metnimiz.
- **Platform kuralları değişir:** etiket ve otomasyon kuralları her kanal açılmadan önce resmî sayfasından yeniden kontrol edilir.
- **Gizlilik:** hesaplarda Zehra'nın adı, fotoğrafı, e-postası görünmez (mevcut kural sürer).

## 6. Zehra'nın kararları
1. İlk aşamada hangi kanallar? (öneri: bülten + LinkedIn + X/Bluesky)
2. Dil: sosyal gönderiler iki dilde mi, yalnızca İngilizce mi?
3. Bülten platformu (öneri: beehiiv ya da Substack; ikisi de ücretsiz başlar).
4. Site önce yayına alınsın mı? (öneri: evet, aşama 0)
5. Video/sesli içerikte ses: senin sesin mi, beyanlı sentetik ses mi, hiç mi? (aşama 3'e kadar beklenebilir)

**Karar (2026-12-12):** Zehra önerilen yolu seçti → ADR-015. Bülten için Substack seçildi: abone sınırı yok ve iki dil için
iki ayrı yayın ücretsiz açılabiliyor (beehiiv'in ücretsiz katmanı tek yayına izin veriyor).

## 7. Zehra'nın kurulum listesi (ajanlar hesap açamaz, giriş yapamaz)
1. **Site (Vercel):** vercel.com'a GitHub ile gir → "Add New Project" → `AjanlarOfisi` deposunu seç → **Root Directory: `blog`**
   (çerçeve ve derleme ayarları `blog/vercel.json`'dan gelir) → Deploy. Çıkan adresi (ör. `noonwire.vercel.app`) bana söyle;
   paketlerdeki `{SITE}` yer tutucusunu o adresle değiştireceğim. Kendi alan adı istersen sonra eklenir.
2. **Substack:** Noonwire adıyla iki yayın: İngilizce ve Türkçe. Profilde kişisel adın yerine "Noonwire" kullan.
3. **LinkedIn:** kişisel profilinden bir **Noonwire sayfası** (Company Page) aç; gönderiler sayfa adına paylaşılır.
4. **X ve Bluesky:** `noonwire` benzeri bir kullanıcı adıyla hesaplar; biyografide tek satırlık beyan ve site linki.
5. Her gün: Zehra "onayla" → yayın → paylaşım paketi `takimlar/medya/kosu/D/01-paket(.tr).md` → kopyala, paylaş → bana "paylaştım" de.

## Kaynaklar
- YouTube — Disclosing use of altered or synthetic content: https://support.google.com/youtube/answer/14328491
- YouTube Blog — Improving AI labels for viewers and creators (Mayıs 2026): https://blog.youtube/news-and-events/improving-ai-labels-viewers-creators/
- Barrett Media — Reuters Institute 2026 raporu üzerine (ikincil): https://barrettmedia.com/2026/12/04/reuters-report-ai-generated-news/
- Prajod ve ark., "Full Disclosure, Less Trust?" (FAccT 2026): https://arxiv.org/html/2601.09620v1
- Email Tool Tester — ücretsiz bülten platformları: https://www.emailtooltester.com/en/blog/free-newsletter-platforms/
- Superframeworks — beehiiv alternatifleri: https://superframeworks.com/articles/best-beehiiv-alternatives
- Sprout Social — repurposing content for social media: https://sproutsocial.com/insights/repurposing-content-for-social-media/
- NoGood — Repurposing content for social media: https://nogood.io/blog/repurposing-content-social-media/
