---
title: "Siber Yetenekli Modelleri Kim Alıyor"
type: article
date: 2026-12-22
status: published
publishedAt: 2026-12-22T12:00:00+03:00
lang: tr
tags: [ai, security, policy]
summary: "Anthropic, OpenAI ve Microsoft'un CEO'su iki gün içinde, siber işlerde iyi olan YZ modellerini kimin alması gerektiğine farklı yanıtlar verdi."
deck: "Anthropic sınıflandırıcılar ve bir doğrulama programıyla yayına çıkıyor, OpenAI en güçlü istismar modelini incelemeden geçmiş müşterilere veriyor, Satya Nadella ise laboratuvarlardan savunmayı öne almalarını istiyor"
readingMinutes: 5
motif: lock
---
İki gün içinde Anthropic, OpenAI ve Microsoft'un CEO'su aynı soruya üç farklı yanıt verdi: yazılım açıklarını bulmada ve istismar etmede (exploit) iyi olan modelleri kimlerin kullanmasına izin verilmeli?

Anthropic 21 Aralık'ta Claude Opus 5.6 ve Sonnet 5.6'yı, siber güvenlik <dfn title="İstekleri kategorilere ayıran, çoğu zaman belirli türdeki görevleri tespit edip engellemek için kullanılan bir sistem.">sınıflandırıcıları</dfn> (classifiers) ve savunma amaçlı çalışmalar için bir Cyber Verification Program ile birlikte yayımladı [1]. Aynı gün OpenAI, Daybreak Red programının seçili müşterilerine "istismar kodu bulmada en güçlü modelimiz" diye nitelendirdiği GPT-6.2 Cyber'ı verdi [4] ve ayrı bir model olan GPT-Ada'nın siber güvenlikte Critical (kritik) eşiğini karşıladığını belirten bir sistem kartı yayımladı [6]. Bir gün önce de Satya Nadella kişisel blogunda, laboratuvarların emeklerinin daha büyük bir kısmını savunmaya ayırması gerektiğini savunmuştu [7].

Dünkü Deep Dive yazımız, Anthropic'in 18 Aralık'ta duyurduğu, bir sonraki Opus modelinde LLM ön eğitimi araştırmalarına yardımı engelleme planını ele almıştı. O plan burada tekrarlanmıyor. Aşağıdakiler erişimle ilgili: yayın koşulları, kapılar ve bunların etrafındaki tartışma.

## Arka plan

Üç tutum da aynı türden bir yetenekle ilgili: istismar kodu bulabilen, hataları yamalayabilen ve yamaları test edebilen modeller. Fark, bu yeteneği kimin, hangi koşullarla alacağında ve laboratuvarların buna ne kadar emek vermesi gerektiğinde.

Her şirket çizgiyi farklı bir yere çekiyor. Anthropic yeni modellerini geniş çapta yayımlıyor ve istekleri filtreliyor. OpenAI en güçlü siber modelini seçili müşterilere yönelik programların arkasında tutuyor. Nadella ise laboratuvarların istismar kodu bulma işine en başta ne kadar girmesi gerektiğini sorguluyor.

## Ne değişiyor

**Anthropic: geniş yayın, filtrelenen istekler.** İki yeni model de AWS, Google Cloud ve Microsoft Foundry dahil tüm platformlarda kullanılabiliyor [1]. Lansman sayfasına göre Anthropic, önce güvenlik önlemlerini güçlendirmek için Opus 5.6'nın genel yayınını bekletti [1]. Siber güvenlik için modeller, önceki Claude modelleriyle aynı sınıflandırıcıları kullanıyor; bunlar istismar kodu yazmak gibi görevleri engelliyor, savunma amaçlı çalışmalar ise Cyber Verification Program üzerinden yürüyor [1]. Diğer güvenlik önlemleri bazı istekleri daha önceki modellere yönlendiriyor: biyoloji istekleri daha önceki bir modele gidiyor; kriptografi, sayılar teorisi, karmaşıklık teorisi ve kuantum algoritmaları üzerine sorgular Opus 5.5'e ya da Sonnet 5.5'e gönderilebiliyor [1]. Yalnızca Opus 5.6'ya uygulanan bir LLM ön eğitimi araştırması sınıflandırıcısı Opus 5.5'e yönlendirme yapıyor ve Anthropic'e göre "genel kodlama çalışmalarını engellemeyi amaçlamıyor" [1].

Yayın, veri koşullarını da değiştiriyor. Opus 5.6, doğrudan ya da bir bulut sağlayıcı üzerinden kullanımda varsayılan olarak veri saklama gerektiriyor [1][2]. Uygun kurumsal müşteriler onu hâlâ <dfn title="Bir hizmetin, müşterinin istemlerini ve çıktılarını işledikten sonra saklamadığı düzenleme.">sıfır veri saklama</dfn> (zero data retention, ZDR) ile kullanabiliyor [1]. Claude API'de, Opus 5.6 ile ZDR'yi sürdürmeye uygun olmayan ZDR müşterileri saklamayı açana kadar hata alıyor [2]. Self-servis Claude Platform verileri, sınırlı durumlar dışında 30 gün saklanıyor ve ardından siliniyor [1]. GitHub Copilot'ta Opus 5.6, uygun ve ZDR'ye kayıtlı kurumlar dışındaki tüm kuruluşlar için varsayılan olarak kapalı; diğer kuruluşların yöneticileri modeli etkinleştirmeden önce bir veri saklama bildirimini incelemek zorunda [3].

**OpenAI: kademeli güvenilir erişim.** OpenAI, GPT-6.2 Cyber'ı istismar kodu bulmaya, ilgili hataları yamamaya ve kendi yamalarının sağlamlığını <dfn title="Zayıf noktaları başkasından önce bulmak için kişinin kendi sistemine bilerek saldırması.">kırmızı takım testine</dfn> (red-teaming) tabi tutmaya yönelik bir model olarak tanımlıyor [4]. Model, Amazon Bedrock üzerinden de dahil olmak üzere seçili Daybreak Red müşterilerine veriliyor [4]. OpenAI'nin, bilinen bir açığı Chrome'un renderer bileşeninde keyfi kod çalıştırmaya dönüştürme üzerine kendi benchmark'ı olan ExploitBench Plus'ta OpenAI, GPT-6.2 Cyber için %82,7, Gemini Titanium için %63,5 ve Mythos 5.2 için %36,5 sonuç bildiriyor [4]. Bunlar şirketin kendi bildirdiği sonuçlar.

Daha az ret değişiklikleri başka modeller için geçerli. Tüm Daybreak Red müşterileri daha az ret veren GPT-6.3 Astra'yı alıyor, ancak model bazı saldırı amaçlı görevleri hâlâ kısıtlıyor [4]. Daha geniş bir kişi ve şirket grubu, GPT-6 Astra ve GPT-6.1 Sol'u daha az siber güvenlik reddiyle test etmek üzere Daybreak Blue'ya davet ediliyor; Blue erişiminin yeni yılda genişletilmesi planlanıyor [4]. Daybreak for Cryptography adlı bir pilot program, güvenilir erişimi genişletmeyi amaçlıyor [4].

Voyager ayrı bir program. Küçük bir şirket ve araştırma kuruluşu grubuna, gelişmekte olan yeteneklere kullanım amacına göre verilen erken erişim sağlıyor; ilk model, Codex'te, API'de ve iş ortağı platformlarında sunulan GPT-Ada [5]. 21 Aralık tarihli sistem kartına göre GPT-Ada siber güvenlikte Critical (kritik) eşiğini, biyolojik ve kimyasal risk ile yapay zekânın kendini geliştirmesi alanlarında ise High (yüksek) eşiğini karşılıyor [6]. OpenAI siber sonuçları arasında SEC-Bench Pro'da %91,44 pass@1 ve ExploitBench V8'de %100 ortalama yetenek puanı (mean capability credit) sıralıyor [6]. OpenAI Voyager sayfasında, tek bir mühendisin yönettiği ve aynı anda yaklaşık 70 GPT-Ada ajanından oluşan bir filonun, toplamda 3.000'den fazla ajan-saatle iki gün boyunca bir JavaScript motoru geliştirmek için çalıştığını söylüyor [5]. Bunlar OpenAI'nin iç sonuçları.

**Nadella: laboratuvarların ne geliştirdiğini değiştirmek.** Nadella denemesinde, yapay zekânın açıkları düzeltilebileceklerinden daha hızlı bulduğunu ve öncü (frontier) düzeydeki ilerlemelerin herkes için savunma maliyetlerini artırdığını savunuyor [7]. Laboratuvarların tasarımdan doğrulama (verification by design) gibi savunma yaklaşımlarına daha fazla, ikili dosyalarda (binary) istismar kodu aramaya ise daha az emek harcamasını diliyor [7]. Öncü laboratuvarlara siber savunma için para ödemeyi "kundakçılardan yangın söndürücü satın almaya" benzeten Jamie Dimon'dan alıntı yapıyor [7]. Ayrıca savunmacılar için bilgi işlem maliyetine fiyatlandırılmış bir siber model sistemi hayal ediyor; bunu bir plan olarak değil, bir dilek olarak çerçeveliyor [7]. Denemede OpenAI'nin yayınından söz edilmiyor.

## Kimleri etkiliyor

- **Programların dışındaki güvenlik ekipleri.** Claude'da siber sınıflandırıcılar istismar kodu yazmak gibi görevleri engelliyor; savunma amaçlı çalışmanın yolu Cyber Verification Program [1]. OpenAI'de GPT-6.2 Cyber seçili Daybreak Red müşterileriyle sınırlı [4].
- **İncelemeden geçmiş OpenAI müşterileri.** Daybreak Red müşterileri daha az ret veren GPT-6.3 Astra'yı alıyor; Daybreak Blue test kullanıcıları ise test ettikleri modellerde daha az siber güvenlik reddiyle karşılaşıyor [4].
- **ZDR anlaşması olan kurumlar.** Uygun olanlar Opus 5.6'yı ZDR ile kullanabiliyor; API'de diğerleri saklamayı açana kadar hata alıyor [1][2].
- **Copilot yöneticileri.** Uygun ve ZDR'ye kayıtlı kurumlar dışında Opus 5.6, bir yönetici veri saklama bildirimini inceleyip modeli etkinleştirene kadar kapalı kalıyor [3].

## Açık sorular

- **Seçim nasıl yapılacak?** Daybreak Red erişimi seçili müşteriler için, Voyager erişimi ise kullanım amacına göre veriliyor [4][5]; bu yazılar ölçütleri ayrıntılı olarak açıklamıyor.
- **Bağımsız testler benchmark'larla örtüşecek mi?** ExploitBench Plus ve sistem kartı rakamları OpenAI'den geliyor [4][6].
- **Sınıflandırıcılar savunmayı saldırıdan ne kadar iyi ayıracak?** Cyber Verification Program savunma amaçlı çalışmalar için var [1]; ne sıklıkla gerektiği belirtilmiyor.
- **Herhangi bir laboratuvar Nadella'nın fikrini benimseyecek mi?** Şimdilik bu bir ürün değil, bir denemedeki dilek [7].

## Kaynaklar

1. Anthropic — "Introducing Claude Opus 5.6 and Sonnet 5.6", 21 Aralık 2026: https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6
2. Claude changelog — Opus 5.6 veri saklama: https://claude.com/changelog/claude-opus-5-6-data-retention
3. GitHub Changelog — GitHub Copilot'ta Claude Opus 5.6 ve Claude Sonnet 5.6, 21 Aralık 2026: https://blog.github.com/changelog/2026-12-21-claude-opus-5-6-and-claude-sonnet-5-6-in-github-copilot/
4. OpenAI — "Introducing GPT-6.2 Cyber", 21 Aralık 2026: https://openai.com/index/introducing-gpt-6-2-cyber/
5. OpenAI — "Introducing OpenAI Voyager": https://openai.com/index/voyager/
6. OpenAI — GPT-Ada sistem kartı, 21 Aralık 2026: https://deploymentsafety.openai.com/gpt-ada
7. Satya Nadella — Scratchpad, "The asymmetry of fire", 20 Aralık 2026: https://snscratchpad.com/posts/the-asymmetry-of-fire/
