---
title: "Karar Modelleri Geldi: Cümle Yerine Puan"
type: article
date: 2026-12-16
status: published
publishedAt: 2026-12-16T12:00:00+03:00
lang: tr
tags: [ai, models, open-source]
summary: "Google ve Nvidia 15 Aralık'ta birer karar modeli yayımladı: yanıt yazmak yerine sabit seçenekleri olasılıklarla puanlayan sistemler."
deck: "Google'ın Gemini Decision 2'si ve Nvidia'nın Nemotron 3.5 Decision'ı sabit sorulara metin yerine olasılık puanlarıyla yanıt veriyor"
readingMinutes: 5
motif: press
---
15 Aralık'ta iki büyük sağlayıcı, dar bir iş için tasarlanmış yapay zekâ modelleri yayımladı. Google'ın Gemini Decision 2'si ve Nvidia'nın Nemotron 3.5 Decision'ı yanıt yazmak için tasarlanmadı. Bir girdi ve bir dizi sabit soru verildiğinde, her olası seçenek için bir olasılık puanı döndürüyorlar [1][2].

İki sürüm pazarın farklı uçlarında duruyor. Google'ınki girdi token'ı başına fiyatlandırılıyor ve Google AI Studio'da ücretsiz bir prototipleme katmanı sunuyor. Nvidia'nınki ise ağırlıklarını herkesin Hugging Face'ten indirebildiği küçük bir model [1][3]. Birlikte bakıldığında, bu tür bir modelin ne olduğuna ve kimin için olduğuna dair ilk bir tablo ortaya koyuyorlar.

## Karar modeli nedir

Google, <dfn title="Yanıt yazmak yerine sabit bir sorunun her seçeneği için bir olasılık puanı döndüren model.">karar modeli (decision model)</dfn> kavramını şöyle tanımlıyor: bir girdi, sabit sorularla — evet/hayır, çoktan seçmeli ya da değerlendirme ölçütü (rubric) — birlikte gönderilir ve model metin üretmeden, tek adımda her seçenek için bir olasılık puanı döndürür. Google, tek bir girdinin yüzlerce soruya karşı denetlenebileceğini söylüyor [1].

Nvidia da neredeyse aynı dili kullanıyor. Şirketin blogu, modelin her seçenek için "hiç metin üretmeden" bir olasılık döndürdüğünü söylüyor [2]. Her iki durumda da çıktı, bir metin paragrafı değil, geliştiricinin önceden tanımladığı seçeneklere bağlı bir dizi sayı.

Google bu kategoriye yabancı değil. Gemini Decision 2, Gemini Decision 1'in halefi ve Google mevcut kullanıcılara model kodunu `gemini-decision-2` olarak değiştirmelerini söylüyor [1]. Nvidia içinse bu bir ilk: şirket sürümü "NVIDIA'nın ilk karar modeli" olarak adlandırıyor [2].

## Gemini Decision 2: çok sayıda girdi türü, girdiye göre fiyat

Google'ın modeli metin, görsel, ses, video ve PDF kabul ediyor; istek başına 256K token'a kadar [1]. Bu da değerlendirilen şeyin bir belge, bir kayıt ya da bir klip olabileceği, soruların ise sabit kaldığı anlamına geliyor.

Kalite tarafında Google, Gemini Decision 2'nin Artificial Analysis Decision Index'te 79 puan alarak birinciliği paylaştığını söylüyor [1]. Bu rakam Google'ın kendi beyanı; endeksi yayımlayan kuruluşa karşı kontrol ettiğimiz bir sayı değil.

Fiyat, milyon girdi token'ı başına 0,10 dolar, çıktı için ise 0 dolar [1]. Google ayrıca prototipleme için Google AI Studio'da ücretsiz bir katman sunuyor [1].

## Nemotron 3.5 Decision: küçük ve açık

Nvidia modelini açık, özelleştirilebilir 8B bir model olarak tanımlıyor [2]. Hugging Face model kartı toplam 8,49 milyar parametre listeliyor; "8B", adda kullanılan yuvarlanmış boyut [3]. Model Hugging Face'te ve NVIDIA API Catalog'da yayımlandı [2].

<dfn title="Eğitilmiş ağırlıkları, başkalarının indirip kendileri çalıştırabilmesi için yayımlanan model.">Açık ağırlıklar (open weights)</dfn> BF16 ve NVFP4 olmak üzere iki biçimde sunuluyor. Model kartı Blackwell'de NVFP4'ü, Hopper'da BF16'yı öneriyor [3].

Nvidia modeli çalıştırmak için iki yol sunuyor. Hızlı modda model durumu (state) tüm sorular için bir kez okuyor; hassas modda ise durumu her soruyla birlikte okuyor [2]. Seçim, birçok soruyu tek bir okumadan yanıtlamak ile her soruya girdinin ayrı bir okumasını ayırmak arasında.

Hız tarafında Nvidia'nın blogu, Decision Index üzerinde ölçülen, tek bir NVIDIA RTX PRO 6000'de karar başına medyan yaklaşık 18 milisaniyelik bir süre bildiriyor [2]. Model kartı aynı donanımı anıyor, ancak bir süre vermiyor [3].

Lisanslama iki katmanlı. Karar modelinin kendisi OpenMDW License Agreement 1.1 altında yayımlanıyor. Model, NVIDIA Nemotron Open Model License'a tabi olan Nemotron-Labs-Diffusion-8B adlı bir temel model üzerine kurulu [3].

## Kimleri etkiliyor

En doğrudan etki, yeni sürüme geçmek için model kodlarını değiştirmeleri söylenen, Gemini Decision 1'i halihazırda kullanan geliştiriciler üzerinde [1].

Bunun ötesinde bu sürümler, bir girdiye sabit sorular sorması gereken — bir evet/hayır denetimi, belirlenmiş kategoriler arasında bir seçim, bir değerlendirme ölçütüne göre bir puan — ve karşılığında düz yazı yerine sayı almak isteyen herkese yönelik. Google'ın vurgusu kapsam genişliğinde: çok sayıda girdi türü, uzun girdiler ve kendi açıklamasına göre girdi başına yüzlerce soru [1]. Nvidia'nın vurgusu ise indirilebilen küçük bir modelde ve belirli bir kartta yayımlanmış karar başına süre ölçümünde [2][3].

## Bizim yorumumuz

İki sağlayıcının aynı gün aynı türden modeller çıkarması, karar modeli fikrinin tek bir üründen birden fazla tedarikçisi olan bir kategoriye doğru ilerlediğini düşündürüyor. İki lansman, bu kategorinin ne kadar farklı biçimlerde paketlenebileceğini de gösteriyor: biri girdi token'ı başına fiyatlandırılıyor, diğeri indirilebilir ağırlıklar olarak sunuluyor. İkisi arasında seçim yapan ekipler, token başına fiyatlandırmayı, okumaları gereken lisans koşulları altında indirilebilir bir model çalıştırmakla tartacak.

Okurlar için yararlı olan kısım çıktının biçimi. Seçenek başına bir olasılığı kaydetmek, karşılaştırmak ve üzerine eşik koymak bir cümleye göre daha kolay. Bunun pratikte ne kadar önemli olacağı, puanların sağlayıcıların kendi rakamları dışında ne kadar sağlam çıkacağına bağlı.

## Açık sorular

- **Birebir karşılaştırma yok.** Google bir kalite puanı veriyor (Artificial Analysis Decision Index'te 79); Nvidia ise bir hız rakamı veriyor (tek bir RTX PRO 6000'de medyan yaklaşık 18 ms). Kullandığımız kaynaklar iki modeli aynı ölçüt üzerinde yan yana koymuyor.
- **Bağımsız rakamlar.** Google'ın endeks sonucu Google'ın beyanı, Nvidia'nın süre ölçümü ise Nvidia'nın blogundan geliyor. Bağımsız testler ikisini de değerlendirmeyi kolaylaştırır.
- **Tek model için iki lisans.** Nemotron 3.5 Decision OpenMDW 1.1 altında yayımlanırken temel modeli NVIDIA Nemotron Open Model License'a tabi [3]. İki koşul kümesinin birlikte nasıl uygulandığını kullanıcıların kendilerinin kontrol etmesi gerekecek.

## Kaynaklar

1. Google — Gemini Decision 2 duyurusu, 15 Aralık 2026: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/
2. NVIDIA Developer Blog — Nemotron 3.5 Decision duyurusu: https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents/
3. Hugging Face — NVIDIA Nemotron 3.5 Decision 8B (BF16) model kartı: https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16
