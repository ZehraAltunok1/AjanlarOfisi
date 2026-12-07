---
title: "Anthropic: Öncü Yapay Zekânın Hızına Tek Başına Ön Eğitim Kaybı Yetmez"
type: article
date: 2026-12-07
status: published
publishedAt: 2026-12-07T12:00:00+03:00
tags: [ai, ai-safety, anthropic, openai, metr]
summary: "Anthropic, OpenAI'ın perpleksite ve diğer ölçümlere dayalı sınır çağrısını yanıtlıyor: Kayıp sonraki eğitim kazanımlarını kaçırıyor, ek ölçüt ve denetim gerek."
deck: "OpenAI laboratuvarların modelleri perpleksiteyle karşılaştırmasını istiyor; Anthropic'e göre bu sayı tek başına çok şeyi kaçırıyor"
readingMinutes: 5
motif: press
lang: tr
---
4 Aralık'ta Anthropic'in kurucu ortağı ve Baş Bilim Sorumlusu (Chief Science Officer) Jared Kaplan, OpenAI'dan gelen bir öneriye yanıt yayımladı [1]. OpenAI'ın Baş Bilim İnsanı (Chief Scientist) Jakub Pachocki 22 Kasım'da, yapay zekâ geliştiricilerinin modellerini karşılaştırmak ve ortak güvenlik standartlarına yön vermek için perpleksiteyi (perplexity) diğer ölçümlerle birlikte kullanmasını önermişti [2]. Kaplan fikri memnuniyetle karşılıyor ve Anthropic'in kendi ön eğitim kaybı (pretraining loss) eğrisini yayımlıyor. Ancak kaybın tek başına sınırlar için zayıf bir temel olduğunu savunuyor ve daha geniş bir ölçüt karışımı öneriyor.

Bu, iki laboratuvar arasında pratik bir soru üzerine açık bir görüş ayrılığı: Geliştiriciler bir noktada yavaşlamayı kabul ederse, o noktaya vardıklarını onlara hangi sayı söylemeli?

## Arka plan: OpenAI'ın önerisi

Perpleksite, bir modelin sıradaki token'ı ortalamada ne kadar iyi tahmin ettiğini anlatır; ne kadar düşükse o kadar iyidir. OpenAI genellikle bunun logaritmasını, yani çapraz entropi kaybını (cross-entropy loss) ya da log-perpleksiteyi (log-perplexity) izler [2].

"Perplexity and Intelligence" başlıklı bu yazısında Pachocki, bu sayının geliştiricileri karşılaştırmak için kullanılması gerektiğini savunuyor. OpenAI ilk adım olarak kendi iç ön eğitim perpleksite rakamlarını yayımladı. Şirketin ana iç veri kümesinde GPT-3.5'in değeri yaklaşık 0.99, GPT-4'ünki yaklaşık 0.91'di. Son modeller 0.8'in altında; OpenAI bu aralığı ortaya çıkmakta olan siber güvenlik ve matematik yetenekleriyle ilişkilendiriyor. Dikkat çekici matematik sonuçları üretmeye başlayan model yaklaşık 0.76'daydı. Yazıya göre geliştiriciler, modeller kabaca 0.68 ile 0.7 arasındaki bir aralığa girdikçe başka dönüştürücü yeteneklerin de ortaya çıkmasını beklemeli. Bu, önerilen bir sınır değil, öngörülen bir yetenek aralığıdır [2].

Önerinin kendisi şu: Geliştiriciler, yapay zekâ davranışını anlama ve izleme becerisi somut bir kilometre taşına ulaşana kadar, perpleksiteye ve diğer ölçümlere dayalı ortak sınırları aşmamayı taahhüt etmeli. Pachocki'nin verdiği örneklerden biri, düşünce zinciri (chain-of-thought, CoT) izleyicilerinin bir ardılı [2].

OpenAI kendi ölçütünün zayıflıklarını sıralıyor. Laboratuvarlar farklı veri kümeleri kullandığı için rakamları karşılaştırılamıyor. Perpleksite hiçbir görevi doğrudan ölçmüyor. Düşünce zinciriyle akıl yürütme, perpleksiteyi düşürmeden yeteneği artırıyor. Kaybın ise bilinmeyen bir alt sınırı var; hiçbir zaman sıfıra inemez [2].

## METR'in rakamlarda gördüğü

METR, OpenAI'ın yayımladığı rakamların bağımsız bir analizini yayımladı [3]. Rakamlar, GPT-3.5'ten bu yana eğitilen 13 modelin temel model (base model) log-perpleksitesini kapsıyor ve OpenAI'ın kendi kod tabanından alınmış, sabit bir dışarıda tutulan veri kümesi (held-out dataset) üzerinde ölçülmüş. Dışarıda tutulan veri kümesi, modelin üzerinde eğitilmediği ve kaybı ölçmek için kullanılan metindir; METR, metin hiçbir zaman kusursuz biçimde tahmin edilemediği için kaybın belli bir alt sınırın altına düşemeyeceğini belirtiyor.

METR'in bulgusu şu: 2026'nın başından bu yana bu kayıp, 2022–2025 dönemine göre "birkaç kat daha hızlı" düşüyor. METR, eğilimin nasıl modellendiğine bağlı olarak hızlanmayı kabaca 4 ila 10 kat olarak tahmin ediyor; yazının önceki bir sürümünde yaklaşık yedi kat deniyordu. Bu hız sürerse, GPT-3.5'ten GPT-4.1'e kadar üç yıl süren düşüş kadar büyük bir düşüş bir yıldan epey kısa sürer [3].

METR bazı çekinceler ekliyor. Hızlanma, örneğin dışarıda tutulan kümeye aşırı uyum (overfitting) yüzünden olduğundan büyük görünüyor olabilir. Kıyaslama (benchmark) puanlarında buna denk bir hızlanma görülmüyor. METR ayrıca verinin ne anlama geldiği konusunda üzerinde uzlaşılmış bir görüşü olmadığını söylüyor. 4 Aralık tarihli güncellemede, Anthropic'in kayıp verisinin de 2026'da daha hızlı düştüğünü, ancak OpenAI'ınki kadar keskin olmadığını ekledi. İki seri farklı dışarıda tutulan veri kümeleri kullanıyor ve doğrudan karşılaştırılamaz [3].

## Anthropic'in argümanı nasıl işliyor

Kaplan'ın savı, ön eğitim kaybının neyi yakalayıp neyi yakalamadığına dayanıyor. Anthropic'in tanımına göre bu kayıp, ham ön eğitimli bir modelin metindeki bilgiyi ne kadar iyi sıkıştırdığını ölçer ve pekiştirmeli öğrenme (reinforcement learning, RL) aşamasına bağlı değildir [1]. Anthropic RL'yi eğitimin ikinci aşaması olarak tanımlıyor: modellere bilim problemleri çözmeyi, kod yazmayı ve yardımsever, dürüst ve zararsız olmayı öğreten aşama.

Kaybın kaçırdığı yeteneği göstermek için yazı, birçok yetenek kıyaslamasını tek bir ölçekte birleştiren Epoch Yetenek Endeksi'nin (Epoch Capabilities Index, ECI) Anthropic'e ait iç sürümü AECI'yı kullanıyor. AECI, ön eğitimden, RL'den ve sonraki yöntemlerden gelen ilerlemeyi yakalamak üzere tasarlanmış. Yazı bir formül vermiyor ve birçok temel kıyaslamanın doygunluğa ulaşmakta olduğunu belirtiyor [1].

İlk örnek: Claude 3.5, 3.6 ve 3.7 Sonnet'in ön eğitim kayıpları neredeyse aynıydı, ama AECI puanları 130, 133 ve 140'tı. Yazı bu modellerin sayısal kayıp değerlerini vermiyor.

İkinci örnek iki OpenAI modelini karşılaştırıyor. GPT-4.5'in kaybı yaklaşık 0.876, AECI puanı 137; o3'ün kaybı yaklaşık 0.902, AECI puanı 149. Kaybı daha yüksek olan modelin AECI puanı da daha yüksek. Kaplan'ın yazdığına göre kayba dayalı bir sınır "GPT-4.5'i o3'ten önce engellerdi" [1].

## Anthropic'in önerdiği alternatif

Kaplan tek bir sayı yerine birkaç ölçüt öneriyor [1]:

- ECI ya da AECI tarzı endekslerle ölçülen, eğitim sonrası (post-training) genel yetenek;
- modellerin izleyicilerden ne kadar iyi kaçabildiğine dair iç değerlendirmeler;
- yapay zekânın yapay zekâ araştırma ve geliştirmesini ne kadar hızlandırdığı ve insanların sürecin ne kadar içinde kaldığı. Yazı bunu ölçülmesi daha zor ama sınırlanması belki de en önemli şey olarak nitelendiriyor;
- geliştiricilerin ölçütlerini ve taahhütlerini denetleyebilecek, çalışan benzeri erişime sahip dış değerlendiriciler; Kaplan bunu en kritik adımlar arasında sayıyor.

Ona göre kayıp, yine de birkaç kontrol aracından biri olarak kullanılabilir.

## Kimleri etkiliyor

Öneriler, öncü (frontier) geliştiricileri ve Pachocki'nin perpleksitenin yön vermesini istediği ortak güvenlik standartlarını hedefliyor. OpenAI ilk adım olarak kendi iç perpleksite rakamlarını yayımladı ve geliştiricilerin perpleksiteye ve diğer ölçümlere dayalı ortak sınırları aşmamayı taahhüt etmesini öneriyor. Anthropic'in yaklaşımı buna eğitim sonrası yetenek, izleyicilerden kaçma ve yapay zekâ araştırmasının hızlanmasına dair ölçütler eklerdi ve dış değerlendiricilere, geliştiricilerin ölçütlerini ve taahhütlerini denetlemeleri için çalışan benzeri erişim verirdi. METR'in analizi işe bir zamanlama boyutu katıyor: METR, OpenAI'ın kaybının 2026'nın başından bu yana kabaca 4 ila 10 kat daha hızlı düştüğünü tahmin ediyor, ama bunun olduğundan büyük görünüyor olabileceği uyarısını da yapıyor.

## Açık sorular

- **Hangi rakamlar paylaşılabilir?** Hem OpenAI hem METR, farklı laboratuvarların kayıp rakamlarının farklı veri kümeleri kullandığını ve doğrudan karşılaştırılamayacağını vurguluyor. Herhangi bir ortak sınır için önce ortak bir ölçü birimi gerekir.
- **Yetenek endeksleri bu yükü taşıyabilir mi?** AECI şirket içi bir endeks, formülü yayımlanmadı ve Anthropic'in kendisi de birçok temel kıyaslamanın doygunluğa ulaşmakta olduğunu belirtiyor.
- **Hızlanma gerçek mi?** METR, hızlanmanın olduğundan büyük görünüyor olabileceğini ve kıyaslama puanlarının aynı sıçramayı göstermediğini söylüyor.
- **Kilometre taşı ne sayılacak?** OpenAI sınırlarını yapay zekâ davranışını anlama ve izlemedeki ilerlemeye bağlıyor, ancak bu kilometre taşının ne olabileceğine dair yalnızca bir örnek veriyor.

## Kaynaklar

1. [Anthropic: Measuring model capabilities for pacing the frontier](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier) — Jared Kaplan, 4 Aralık 2026
2. [OpenAI: Perplexity and Intelligence](https://openai.com/index/perplexity-and-intelligence/) — Jakub Pachocki, 22 Kasım 2026
3. [METR: Interpreting a recent acceleration in pretraining loss](https://metr.org/blog/2026-11-24-interpreting-a-recent-acceleration-in-pretraining-loss/) — Ajeya Cotra, Jean-Stanislas Denain, Tom Cunningham; 24 Kasım 2026, güncelleme: 4 Aralık 2026
