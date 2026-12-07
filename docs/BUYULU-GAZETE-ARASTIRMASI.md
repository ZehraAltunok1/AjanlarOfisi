# Büyülü gazete araştırması — Noonwire (2026-12-07)

Zehra'nın isteği: Pinterest'teki "büyücü dünyası" estetiği, daha çok görsel, daha çok hareket, yeni özellikler.
Bu belge seçenekleri sunar; karar Zehra'nın. Seçilenler ADR olarak `DECISIONS.md`'ye yazılır.

## 1. Sınır: ilham evet, kopya hayır
ADR-011'de de dediğimiz gibi havayı alıyoruz, markayı almıyoruz.
- **Alınmayacaklar:** Harry Potter isimleri, armalar (ör. okul arması, binalar), Daily Prophet başlık düzeni,
  Çapulcu Haritası'na benzeyen ayak izli harita, baykuş postası, film afişi / fontu taklidi, telifli görsel.
- **Serbest olanlar:** Pinterest'te bu estetiği oluşturan genel öğeler. Bunlar "dark academia" ve
  Viktorya dönemi baskı kültürüne ait, kimsenin malı değil.

## 2. Pinterest estetiğinin parçaları (genel)
Moodboard rehberlerinde tekrar eden öğeler:
- **Renk:** koyu kahve, antik altın, bordo (oxblood), koyu yeşil, siyah; yazılar parşömen tonunda.
- **Işık:** tavan ışığı yok; mum, lamba, loş sıcak ışık; açık/koyu karşıtlığı.
- **Doku:** parşömen, deri cilt, eskimiş yüzey, hafif "grain" (kumlanma) katmanı.
- **Nesneler:** deri ciltli kitaplar, eski masa lambası, mühür mumu, tüy kalem, mürekkep hokkası, yıldız haritası.

Noonwire'ın gündüz baskısı zaten parşömen tarafında. En büyük boşluk: **gece baskısının "mum ışığı" havası**,
**doku** ve **görsel çeşitliliği**.

## 3. Bugün sitede olanlar (ADR-011)
Canlı gravürler (6 motif), konuşan portreler, mürekkeple beliren manşet, buharlı matbaa çubuğu,
gündüz/gece baskısı, `prefers-reduced-motion` ile tüm hareketin durması.

## 4. Seçenekler

Emek: S küçük (yarım gün), M orta (1 gün), L büyük (2+ gün).

### A · Atmosfer (görsel his)
| # | Fikir | Ne görünür | Emek |
|---|---|---|---|
| A1 | **Mum ışığı gece baskısı** | Gece modunda sayfa köşeleri loş, ortada hafifçe titreyen sıcak bir ışık halesi (CSS radial-gradient + yavaş titreme) | S |
| A2 | **Kâğıt dokusu ve grain** | Gündüz ve gece zeminde çok hafif kâğıt lifi / kumlanma (SVG `feTurbulence`, dosya indirmeden) | S |
| A3 | **Altın varak başlıklar** | Bölüm başlıklarında üzerinden yavaşça geçen altın parıltı | S |
| A4 | **Onay mührü** | Her sayının altında kırmızı mum mühür: "Zehra onayladı · 7 Ara 2026". Yayıncı basar, gerçek onay kaydına bağlı | S |
| A5 | **Süslü çerçeveler ve köşe süsleri** | Viktorya baskı tarzı köşe ornamanları, ayraç çizgileri, büyük süslü ilk harf (drop cap) | M |

### B · Hareket
| # | Fikir | Ne görünür | Emek |
|---|---|---|---|
| B1 | **Kaydırınca mürekkeple beliren yazı** | Paragraflar ekrana girerken mürekkep gibi soldan dolar. CSS scroll-driven animations; Chrome, Safari ve Firefox 159 artık destekliyor, JS yok | S |
| B2 | **Sayfa çevirme geçişi** | Sayfalar arasında gazete sayfası çevrilir gibi geçiş (View Transitions API, Astro'nun `ClientRouter`'ı) | M |
| B3 | **Haber şeridi (telgraf bandı)** | Başlığın altında günün 7 maddesinin başlıkları yavaşça akar; üzerine gelince durur | S |
| B4 | **Okuma mumu** | Derinlemesine yazıda okuma ilerledikçe kenardaki mum kısalır (okuma çubuğunun büyülü hali) | S |
| B5 | **Daha canlı portreler** | Portreler ara sıra birbirine bakar, biri konuşurken diğerleri dinler; tıklayınca o ajanın o günkü kaydı açılır | M |
| B6 | **Hareketli gravür kütüphanesi** | 6 motife yenileri: anahtar/kilit, kalkan, uydu çanağı, sunucu rafı, DNA, terazi (hukuk haberleri) | M |

### C · Görseller
| # | Fikir | Ne görünür | Emek |
|---|---|---|---|
| C1 | **Kamu malı eski gravürler** | Library of Congress, Wikimedia Commons, Old Book Illustrations gibi kaynaklardan telifsiz 19. yüzyıl gravürleri; siteye uyan tek renk (duotone) filtre. Yazar ajan seçer, lisans `CREDITS.md`'ye yazılır | M |
| C2 | **Her habere küçük vinyet** | 7 maddenin her birine konusuna göre minik bir SVG simge (kilit, çip, yıldız…) | S |
| C3 | **Kaynak haritası** | Derinlemesine yazının altında, kaynakların geldiği şehirler eski bir dünya haritasında (yerel SVG, harita servisi yok) | M |

### D · Yeni özellikler
| # | Fikir | Ne yapar | Emek |
|---|---|---|---|
| D1 | **Görünmez mürekkep sözlüğü** | Teknik terimlerin üzerine gelince tanımı mürekkep gibi belirir. Defterdeki "Doğrulayıcı terim tanımı versin" önerisiyle birleşir | M |
| D2 | **Arşiv = kitap rafı** | Arşiv sayfası deri ciltli cilt sırtları olarak; her hafta bir cilt, tıklayınca açılır | M |
| D3 | **Haftanın kehaneti** | Pazartesi sayısında küçük bir "bu hafta neye bakacağız" kutusu; geçen haftanın tahmini doğru çıktı mı, açıkça yazılır (doğrulama kültürümüze uygun) | M (yeni ajan işi) |
| D4 | **Ses (varsayılan kapalı)** | Açılırsa sayfa çevirme hışırtısı ve matbaa tıkırtısı, CC0 seslerle | S |
| D5 | **Gizli sürpriz** | Başlıktaki logoya 3 kez tıklayınca matbaa bir "özel baskı" basar (o günün ilginç bir istatistiği) | S |

## 5. Önerilen paketler
- **Paket 1 · Hızlı büyü (≈1 gün):** A1 mum ışığı, A2 doku, A4 onay mührü, B1 mürekkeple beliren yazı,
  B3 haber şeridi, C2 vinyetler. En çok "vay" etkisini en az riskle verir.
- **Paket 2 · Canlı kitap (≈2 gün):** B2 sayfa çevirme, B4 okuma mumu, B5 portre etkileşimi, D2 kitap rafı arşiv.
- **Paket 3 · Görsel arşiv (≈2 gün):** C1 kamu malı gravürler + B6 yeni motifler + C3 kaynak haritası.
- **Ayrı karar:** D1 sözlük ve D3 kehanet ajan iş akışını değiştirir; kurallar ve ajan talimatları da güncellenir.

## 6. Her seçenekte değişmeyecekler
- `prefers-reduced-motion`: her yeni hareket durur, içerik eksiksiz kalır.
- Erişilebilirlik: süs öğeleri `aria-hidden`, renk tek bilgi taşıyıcı değil, büyük yazıda düzen bozulmaz.
- Hız: video/GIF yok; SVG + CSS. Yeni bağımlılık gerekirse önce sorulur.
- Görseller yalnızca kamu malı / CC0, kaynakları listelenir.

## Kaynaklar
- Dark academia renk ve doku: https://chrislemke.github.io/website_designs/examples/Dark_Academia.html
- Dark academia öğeleri: https://www.adobe.com/uk/express/learn/blog/what-is-dark-academia
- Mum ışığı / loş ışık: https://petalandhearth.substack.com/p/16-dark-academia-decor-ideas-to-transform
- Baskı tarzı CSS örnekleri: https://speckyboy.com/css-imitating-print-design/
- Sayfa çevirme düzeni: https://tympanus.net/codrops/?p=36406
- Scroll-driven animations, Firefox 159: https://infoq.com/news/2026/12/firefox-159-scroll-animations
- Interop 2026 (View Transitions): https://webkit.org/?p=17818
