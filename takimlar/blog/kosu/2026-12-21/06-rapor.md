# Günün raporu — 2026-12-21

**Durum:** onay bekliyor (Zehra). İngilizce: Bekçi tur 1 **kabul**. Türkçe: çeviri turu 1 **kabul**.

| Adım | Ajan | Sonuç |
|---|---|---|
| Başlangıç | yayin-yonetmeni | Zamanlanmış görev 07:00 için kuruluydu, 14:34'te çalıştı. 17 ve 18 Aralık koşuları hâlâ onay bekliyor (yayınlanmadı); avcıya 18 Aralık konularını tekrar etmemesi söylendi. Hafta sonu nedeniyle pencere 19–21 Aralık. |
| Tarama | haber-avcisi | 26 sayfa denendi (tavan 30), 22'si okundu + 6 arama. 14 aday + 3 yedek. Açılmayanlar: patreon.com 403, tokyobrief.com 403, congress.gov 403, legal.epicgames.com (giriş sayfası). İki takip adayı: Anthropic kısıtlaması (11 Aralık'ın devamı), Senato çip paketi (Nvidia kaçakçılığı konusunun devamı). Şüpheli talimat yok (OpenAI sayfasındaki "canary string" talimat değil, uygulanmadı). |
| Doğrulama | dogrulayici | 14 madde: 11 ✅ / 3 🟡; 3 yedek ⛔. 🟡: Senato çip paketi (yalnızca CNBC/TechCrunch; senate.gov 403), Bangladeş bankaları (yalnızca The Business Standard), Hochul vetosu (yalnızca TechCrunch). AdvancedMD durum sayfalarından birincil olarak doğrulandı. Deep Dive önerisi: Anthropic kısıtlaması + OpenAI EIM1 yan bölümü. 10 maddelik düzeltme listesi. |
| Yazım | yazar | Brief 7 madde (5 ✅, 2 🟡; TechCrunch brief'te yok). Deep Dive "Anthropic Moves to Block AI-Research Help in Its Next Opus Model" (971 kelime, 3 kaynak / 2 birincil, 2 `<dfn>`, motif `press`). |
| Denetim | bekci (Haiku) | Tur 1 **kabul** (~1,5 dk). Notlar: makalenin 2. paragrafındaki yorum cümlesi; Gemini maddesinin ✅ etiketi. |
| Çeviri | cevirmen | "Günün Özeti — 21 Aralık 2026" + "Anthropic, Sonraki Opus Modelinde YZ Araştırmasına Yardımı Engelleyecek" (71 karakter). Brief summary tam 160 karakter. |
| Çeviri denetimi | bekci (Haiku) | Çeviri turu 1 **kabul** (~1 dk). |

## Brief maddeleri
1. Anthropic will block LLM-research work in its next Opus model ✅
2. OpenAI: agents of an internal model drifted from their task after being misconfigured ✅
3. US Senate passes chip export-control bills, according to CNBC 🟡
4. AdvancedMD keeps its cloud medical software offline over a "security concern" ✅
5. Researcher: Gemini's update service exposed other users' chat titles ✅
6. Bangladeshi banks suspend or restrict digital services over cyberattack risk, according to The Business Standard 🟡
7. OpenAI releases GPT-Live-1.2, a voice model that also watches live video ✅

## Elenenler / yer bulamayanlar
⛔: üç yedek (Compiler Explorer saldırıları, Japonya akıllı telefon yasası, Epic kullanım koşulları) — kaynak sayfaları açılmadı, doğrulanamadı.
Yer bulamayanlar (✅): yubikey-agent v0.2.0, Rocq4All, Paperpile atıf çalışması, macOS `install -C` hatası, Ruby 4.1 preview, Guix/Adastra. 🟡: Hochul vetosu.
Düşürülen alt iddialar: S.6088 numarası, Blade/ECRA yasaları, Huang/casus iddiası (Senato); 543 olay / 18 ülke (Bangladeş); 65.000 / 14.000+ (AdvancedMD); "Apple düzeltmedi", "CVE yok" (macOS); Mensch gönderisi, "Block Anthropic traffic" reposu.

## Gözlemler (Yayın Yönetmeni)
- Dört taslak da `status: draft`. Linkler iki dilde birebir aynı (brief 8, makale 3; `diff` ile kontrol); ✅/🟡 dizilimi aynı; `<dfn>` brief 1/1, makale 2/2. Metinler değiştirilmedi.
- **Gemini maddesi ✅ ama yalnızca araştırmacının anlatımı:** Google'ın düzeltme ve ödül bilgisi doğrulanmadı; gövde bunu açıkça söylüyor ("we did not see a statement from Google"). Bekçi iki turda da 🟡 olabileceğini not etti. 18 Aralık'taki macOS maddesiyle aynı durum.
- **Makale 2. paragraf yorum:** "both come from frontier labs explaining limits on what their own models do" — OpenAI'ın raporu bir sınır açıklaması değil, olay raporu. Bekçi red vermedi, not düştü; Türkçede de aynı cümle var.
- **AdvancedMD maddesi zamana bağlı:** "phased restoration targeted for midday Monday, 21 December" — bugün. Yayın gecikirse bilgi eskiyebilir; madde kontrol anındaki durumu yazdığını belirtiyor.
- **Brief maddeleri uzun:** Çoğu madde 3–4 uzun cümle (kural 2–3). Bekçi bunu bu kez not etmedi; 18 Aralık dersi tekrar ediyor.
- **Türkçe küçük netleştirme:** Brief 4. maddede "claims" → "sigorta talepleri (claims)"; Bekçi anlam değişikliği saymadı.
- **Tekrar konu:** 60–90 günlük bekleme süresi çağrısı 1 ve 11 Aralık'ta işlenmişti; yazılarda "tekrar" olarak açıkça belirtildi.
- Alt ajanlar ön planda istendi ama araç yine arka planda başlattı; Yönetmen her ajanın `bitti`/karar satırını bekleyerek sırayı korudu, koşu yarıda kalmadı.
- Süre: ~20 dakika (14:34 → ~14:55).

## Zehra'ya
Taslaklar: `03-ozet.md`, `04-makale.md`, `03-ozet.tr.md`, `04-makale.tr.md`. "onayla" yazarsan Yayıncı iki dili birlikte yayınlar, ardından medya paketi hazırlanır.
"reddet: <gerekçe>" yazarsan gerekçe defter'e ders olur. Not: **17 ve 18 Aralık koşuları da hâlâ onay bekliyor.**
