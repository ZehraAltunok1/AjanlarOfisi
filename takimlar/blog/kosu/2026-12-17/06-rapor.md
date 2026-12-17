# Günün raporu — 2026-12-17

**Durum:** onay bekliyor (Zehra). İngilizce: Bekçi tur 1 **red** (makale), tur 2 **kabul**. Türkçe: çeviri turu 1 **kabul**.

| Adım | Ajan | Sonuç |
|---|---|---|
| Başlangıç | yayin-yonetmeni | Zamanlanmış görev 07:00 için kuruluydu, 12:41'de çalıştı. 16 Aralık yayınlandı; bugün yeni koşu. |
| Tarama | haber-avcisi | 30 sayfa okundu (tavan; 3'ü hata verdi: annas-archive ECONNRESET, lists.x.org ve phoronix 403) ve 4 arama yapıldı. 15 aday + 6 yedek (yedekler doğrulanmadı, kullanılmadı). Takip adayı yok; Allstate takibinde yeni bir şey yoktu. Şüpheli talimat yok. |
| Doğrulama | dogrulayici | 15 madde: 13 ✅ / 2 🟡 / 0 ⛔. 🟡 olanlar #5 ve #6 (eyalet başsavcılarının davası ve eski araştırmacıların yeminli beyanları): AG siteleri 403 verdi, yalnızca TechCrunch'a dayanıyor. #14 Muse, Meta Newsroom ile ✅'e çıktı. Deep Dive: Kanada C-22. 14 maddelik düzeltme listesi. |
| Yazım | yazar | Brief 7 madde (6 ✅, 1 🟡; #5 ve #6 tek maddede birleşti, TechCrunch 1 maddede). Deep Dive "Canada's Lawful Access Act Becomes Law" (4 kaynak, 3'ü birincil; 4 `<dfn>`; motif `lock`). |
| Denetim | bekci (Haiku) | Tur 1 **red**: makalede 2 kaynaksız ifade ("most visible so far" ve sağlayıcının sistemik açığı "nasıl gösterdiği"); 2 yorum cümlesi not edildi. Yazar düzeltti (~858–932 kelime; ajanlar farklı saydı). Tur 2 **kabul**. |
| Çeviri | cevirmen | "Günün Özeti — 17 Aralık 2026" + "Kanada'nın Lawful Access Act'i Yasalaştı". "Yasalaştı" ile "yürürlüğe girdi" ayrımı bilerek korundu. |
| Çeviri denetimi | bekci (Haiku) | Çeviri turu 1 **kabul**. Notlar: para birimi (USD/$ → ABD doları/dolar), TR brief'te "YZ" / "yapay zekâ" tutarsızlığı. |

## Brief maddeleri
1. "Dirty Wrap": a Linux kernel bug present since v4.20 lets local users become root ✅
2. Google DeepMind introduces Gemini Titanium, a model for cyber defense ✅ (rakamlar "Google says")
3. Redis says an attacker planted malicious GitHub workflows in its repositories ✅
4. Four state attorneys general sue frontier AI developers, with ex-researchers' sworn statements, TechCrunch reports 🟡
5. TRM Labs puts North Korea's 2026 crypto theft at $7.41 billion ✅
6. Micron will make LPDDR5X memory in Virginia for Apple's in-house modems ✅
7. PgBouncer 1.26.2 fixes ten CVEs, one allowing logins with the password "md5" ✅

## Elenenler / yer bulamayanlar
⛔ yok. Deep Dive'a giden: C-22 (#3).
Yer bulamayanlar (hepsi ✅): Gemini Live 1 / Duplex 1, Anthropic–Arm Model Hardware Standard, Anthropic GTG-23003, PHP güvenlik sürümü (bugün 14:00–14:30 UTC için planlanmıştı, çıktığı doğrulanmadı), Meta Muse Image/Video 2, Cyera'nın 1 milyar dolarlık yatırımı.
Kullanılmayan alt iddialar: C-22'nin "180 günde yürürlük" bilgisi kesin bilgi olarak yazılmadı, CCLA/HN'nin "yargı onayı yok" görüşü kullanılmadı, TRM maddesinde FBI atfı yok, Muse Ember 1.1 yok, mahkeme bölgesi ve "16 beyan" yok.

## Gözlemler (Yayın Yönetmeni)
- Dört taslak da `status: draft`. Linkler iki dilde birebir aynı (brief 10, makale 4); `Source`/`Kaynak` satırı 7/7; `<dfn>` sayısı brief'te 1/1, makalede 4/4; ✅/🟡 dizilimi aynı.
- **🟡 madde (4.):** OpenAI ve Anthropic hakkında ağır iddialar içeriyor; her şey "TechCrunch'a göre" ve "iddia" diliyle yazıldı. Davanın birincil metni okunamadı (AG siteleri 403). Hassas bir madde; kalmasına sen karar ver.
- **Para birimi:** EN brief başlıkta "$7.41 billion", gövdede "USD 7.41 billion" (TRM'in kendi yazımı); TR'de "dolar" / "ABD doları". Bekçi iki turda da not etti, red değil. Kural önerisi defter'e yazıldı.
- **"YZ" kısaltması:** TR brief `summary` alanında yine "YZ şirketlerine" var, 4. maddede "yapay zekâ". 16 Aralık'ta da aynı not düşülmüştü; tercih senin.
- **"Why it matters:"** brief'teki Redis maddesinde satır içi etiket olarak kullanılmış ama içerik bilgi (anahtar değişikliği). Küçük.
- **Makale sesi:** "The bill text available to us", "we could not read the Royal Assent version" gibi birinci çoğul şahıs, nihai metnin okunamadığını açıkça söylemek için kullanılmış. Bilerek bırakıldı; yanlış değil, ama blogun alışık olduğu ses mi diye bakmak isteyebilirsin.
- **Kelime sayısı:** Ajanlar makaleyi farklı saydı (Yazar ~858, Bekçi 932; Sources ve `<dfn>` tanımlarının sayılıp sayılmamasına göre). Her durumda 700–1100 içinde.
- **PHP:** Güvenlik sürümü bugün çıkacaktı; brief'e girmedi. Yayın saatinde çıkmış olabilir, takip adayı.
- Alt ajanlar ön planda istendi ama araç onları yine arka planda başlattı. Yönetmen her ajanın `bitti`/karar satırını bekleyerek sırayı korudu; koşu yarıda kalmadı.
- Yazar dersini `defter.md`'ye kendisi yazdı (Madde 8'e uygun); diğer dört ders ve 1 kural önerisi yönetmen tarafından eklendi.
- Süre: ~25 dakika (12:41 → ~13:06).

## Zehra'ya
Taslaklar: `03-ozet.md`, `04-makale.md`, `03-ozet.tr.md`, `04-makale.tr.md`. "onayla" yazarsan Yayıncı iki dili birlikte yayınlar, ardından medya paketi hazırlanır.
"reddet: <gerekçe>" yazarsan gerekçe defter'e ders olur. 🟡 dava maddesini çıkarmak ya da "YZ" / para birimi biçimini değiştirmek istersen, onaydan önce söylemen yeterli (iki dilde birlikte düzeltilir).
