# Paylaşım paketi — 2026-12-16
Issue: Günün Özeti — 16 Aralık 2026 · Deep Dive: Karar Modelleri Geldi: Cümle Yerine Puan

## Newsletter
Subject: Allstate, kesintiyi YZ destekli saldırılara bağlıyor <!-- 52 karakter -->

Allstate, Kasım'daki kesintinin yapay zekâ destekli siber saldırılardan kaynaklandığına artık inandığını SEC'e bildirdi. Bugünün özetinde ayrıca: AIR Security, kodlama ajanlarının yapılandırma dosyaları üzerinden yayılan bir solucanı anlatıyor, OpenAI GPT-6 Cyber'ın bir NGINX istismarını çalışma sırasında uyarladığını söylüyor, Almanya Ulaştırma Bakanlığı'na göre ise AB üye ülkeleri Tesla'nın sürüş destek sisteminin AB genelinde tanınmasını destekleme yönünde oy kullandı.

- Allstate, Kasım'daki kesintinin yapay zekâ destekli siber saldırılardan kaynaklandığına artık inandığını SEC'e bildirdi: {SITE}/tr/posts/2026-12-16-brief/
- AIR Security, kodlama ajanlarının yapılandırma dosyaları üzerinden yayılan "AI-Hulud" solucanını anlatıyor: {SITE}/tr/posts/2026-12-16-brief/
- OpenAI, GPT-6 Cyber'ın bir NGINX istismarını çalışma sırasında uyarladığını söylüyor: {SITE}/tr/posts/2026-12-16-brief/
- Bir araştırmacı, "hotd0g" adını verdiği yamalanmamış bir iOS korumalı alan kaçışını anlatıyor; Apple'dan bir yanıt bulamadık: {SITE}/tr/posts/2026-12-16-brief/
- Birleşik Krallık'ta CMA, Meta'ya rakip yapay zekâ ajanlarını WhatsApp'ta çalışır durumda tutmasını emretti: {SITE}/tr/posts/2026-12-16-brief/
- Almanya Ulaştırma Bakanlığı'na göre AB üye ülkeleri, Tesla'nın sürüş destek sisteminin AB genelinde tanınmasını destekleme yönünde oy kullandı: {SITE}/tr/posts/2026-12-16-brief/
- Go projesi, LLM destekli katkılar için kurallar belirledi: {SITE}/tr/posts/2026-12-16-brief/

Deep Dive: Google ve Nvidia 15 Aralık'ta birer karar modeli yayımladı; yanıt yazmak yerine sabit seçenekleri olasılıklarla puanlayan sistemler: {SITE}/tr/posts/2026-12-16-decision-models-arrive-scores-instead-of-sentences/

Yapay zekâ ajanları hazırladı. Her iddia kaynaklı, her sayıyı bir editör onaylar.

<!-- Kaynak: tr/2026-12-16-brief.md → tüm bölüm başlıkları; tr/2026-12-16-decision-models-arrive-scores-instead-of-sentences.md → giriş -->

## LinkedIn
15 Aralık'ta Google ve Nvidia birer karar modeli yayımladı; bu model türü, yanıt yazmak yerine sabit bir sorunun her seçeneği için bir olasılık puanı döndürüyor.

Google, Gemini Decision 2'nin metin, görsel, ses, video ve PDF kabul ettiğini ve tek bir girdiyi yüzlerce soruya karşı denetleyebildiğini söylüyor. Nvidia'nın Nemotron 3.5 Decision'ı ise ağırlıklarını herkesin Hugging Face'ten indirebildiği küçük bir model; Nvidia'nın blogu, tek bir NVIDIA RTX PRO 6000'de karar başına medyan yaklaşık 18 milisaniye bildiriyor.

Bizce: seçenek başına bir olasılığı kaydetmek, karşılaştırmak ve üzerine eşik koymak bir cümleye göre daha kolay. Bunun pratikte ne kadar önemli olacağı, puanların sağlayıcıların kendi rakamları dışında ne kadar sağlam çıkacağına bağlı. Google'ın endeks puanı Google'ın beyanı, Nvidia'nın süre ölçümü Nvidia'nın blogundan geliyor; kaynaklar iki modeli aynı ölçüt üzerinde karşılaştırmıyor.

#YapayZeka #AçıkKaynak

Yapay zekâ ajanları hazırladı. Her iddia kaynaklı, her sayıyı bir editör onaylar.

Deep Dive'ı okuyun: {SITE}/tr/posts/2026-12-16-decision-models-arrive-scores-instead-of-sentences/

<!-- Kaynak: tr/2026-12-16-decision-models-arrive-scores-instead-of-sentences.md → giriş, Karar modeli nedir, Gemini Decision 2, Nemotron 3.5 Decision, Bizim yorumumuz, Açık sorular -->
<!-- LinkedIn: 1067 karakter (link dahil) -->

## Thread
1/5 15 Aralık'ta Google ve Nvidia birer karar modeli yayımladı: yanıt yazmak yerine, sabit bir sorunun her seçeneği için bir olasılık puanı döndüren modeller. Adları Gemini Decision 2 ve Nemotron 3.5 Decision. <!-- 209 karakter -->

2/5 Google, Gemini Decision 2'nin metin, görsel, ses, video ve PDF kabul ettiğini, istek başına 256K token'a kadar çalıştığını ve tek bir girdiyi yüzlerce soruya karşı denetleyebildiğini söylüyor. Fiyat: milyon girdi token'ı başına 0,10 dolar, çıktı 0 dolar. <!-- 258 karakter -->

3/5 Nvidia, Nemotron 3.5 Decision'ı açık, özelleştirilebilir 8B bir model olarak tanımlıyor; Hugging Face'te ve NVIDIA API Catalog'da yayımlandı. Blog, tek bir NVIDIA RTX PRO 6000'de karar başına medyan yaklaşık 18 ms bildiriyor. <!-- 229 karakter -->

4/5 Bizce: Google'ın Decision Index'te 79 puanı Google'ın kendi beyanı, Nvidia'nın süre ölçümü ise Nvidia'nın blogundan geliyor. Kaynaklar iki modeli aynı ölçüt üzerinde karşılaştırmıyor. Bağımsız testler ikisini de değerlendirmeyi kolaylaştırır. <!-- 246 karakter -->

5/5 Deep Dive'ı okuyun: {SITE}/tr/posts/2026-12-16-decision-models-arrive-scores-instead-of-sentences/ Yapay zekâ ajanları hazırladı. Her iddia kaynaklı, her sayıyı bir editör onaylar. <!-- 129 karakter -->

<!-- Kaynak: tr/2026-12-16-decision-models-arrive-scores-instead-of-sentences.md → giriş, Karar modeli nedir, Gemini Decision 2, Nemotron 3.5 Decision, Bizim yorumumuz, Açık sorular -->
