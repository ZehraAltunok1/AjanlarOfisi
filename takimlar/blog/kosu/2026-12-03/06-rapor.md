# Günün raporu — 2026-12-03

**Durum:** onay bekliyor (Zehra). İngilizce: Bekçi tur 2 **kabul**. Türkçe: Bekçi çeviri turu 1 **kabul**.

| Adım | Ajan | Sonuç |
|---|---|---|
| Tarama | haber-avcisi | 29 sayfa (tavan 30), 15 aday. Şüpheli talimat yok (Perplexity yazısında saldırganın kendi ajanına verdiği komut alıntılanıyor; haberin kanıtı, bize yönelik değil). nsa.gov 403. |
| Doğrulama | dogrulayici | 10 ✅ / 5 🟡 / 0 ⛔ madde; 8 alt iddia ⛔ ile elendi. Deep Dive: yapay zekâyla bulunan kriptografi sonuçları + kuantum sonrası geçiş çağrısı (4 kaynak). Yazar'a 15 maddelik düzeltme listesi. |
| Yazım | yazar | Brief 7 madde (hepsi ✅, TechCrunch'a dayanan madde yok, OpenAI kaynaklı 1). Deep Dive "AI Math Results Push a Faster Move to Post-Quantum Crypto" (957 kelime gövde, 5 kaynak, 4 birincil, motif `lock`). |
| Denetim | bekci (Haiku) | Tur 1 **red**: brief'te 02'de olmayan "Nvidia General Counsel" eşleştirmesi; Mastodon başlığında "blocks major AI crawlers" (robots.txt bir istek). Tur 2 **kabul**. |
| Çeviri | cevirmen | "Günün Özeti — 3 Aralık 2026" (7 madde) + "Yapay Zekâ Matematiği Kuantum Sonrası Kriptoya Geçişi Hızlandırıyor" (67 karakter, ~865 kelime). Linkler iki dilde birebir (9/9, 5/5). |
| Çeviri denetimi | bekci (Haiku) | Translation round 1 **kabul**. |

## Brief maddeleri
1. US agencies and eight tech companies urge a fast move to post-quantum cryptography ✅
2. Perplexity details how it fended off an autonomous AI attacker ✅
3. Jensen Huang's House interview: no recall on Megaspeed details ✅
4. Jeff Dean's Discovery Loop raises a $1.2 billion seed round ✅
5. GitHub Actions now blocks `pull_request_target` by default in affected public repos ✅
6. Mastodon 5.0 turns lists into Custom Feeds and sets a default robots.txt against major AI crawlers ✅
7. OpenAI: business users' frontier-model requests up 3.5x in seven months ✅

## Elenenler / yer bulamayanlar
⛔ (alt iddia): "256-bit eğriler kırıldı" (Valsorda'nın çıkarımı); "Huang yemin altında çiplerin Çin'e saptırıldığını kabul etti" (TechCrunch yorumu, House açıklamasıyla çelişiyor); Huang ve adı geçen bir kişi hakkındaki kişisel / güvenlik izni iddiaları; "JD Vance Nvidia yönetimini aradı" (tek kişinin anlatımı); Trump hisse rakamı (kaynak içinde tutarsız); "rekor seed turu"; Cairn–Artex bağlantısı; LifeStance "2,1 milyon etkilenen" (yalnızca saldırgan iddiası).
Yer bulamayan: WireGuard (ayrı madde olarak; madde 1 ve makalede var), OpenAI–Salesforce, Waymo gençlik hesapları (✅); OpenAI–SpaceX/Cursor, Instagram, LifeStance, Sanders, TerraWave (🟡, TechCrunch'a dayalı).

## Gözlemler (Yayın Yönetmeni)
- **Dikkat (Zehra'ya):** Türkçe makalenin `summary` alanı 226 karakter (İngilizcesi 152). Kurallardaki ≤ 160 karakter sınırı açıkça brief için yazılı; makale için "aynı frontmatter" deniyor. Bekçi bunu yakalamadı. Taslak Bekçi'den sonra değiştirilmedi; istersen kısaltma turu iste.
- Makalede "its page could not be read directly for this article" / "bu yazı için sayfası doğrudan okunamadı" süreç cümlesi var. Kural ihlali değil (Bekçi iki kez not etti), ama okura iç süreç anlatıyor; istersen çıkarılabilir.
- Huang maddesinde dünkü sorun tekrar etmedi: tek link House açıklaması, adresinde elenen iddia geçen link kullanılmadı, unvan yok.
- Brief'te hiç 🟡 madde yok; Yazar TechCrunch'a dayalı adayları bilerek dışarıda bıraktı.
- Doğrulayıcı'nın Huang maddesindeki yakalaması önemli: TechCrunch'ın "admitted" çerçevesi birincil açıklamayla çelişiyordu.
- Süre: ~19 dk (15:23 → 15:42).

## Zehra'ya
Taslaklar: `03-ozet.md`, `04-makale.md`, `03-ozet.tr.md`, `04-makale.tr.md`. "onayla" → Yayıncı iki dili birlikte yayınlar.
"reddet: <gerekçe>" → defter'e ders olur.
