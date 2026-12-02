---
title: "Anthropic ve OpenAI, Öncü Yapay Zekâyı Yavaşlatmayı Öneriyor"
type: article
date: 2026-12-01
status: published
tags: [ai, policy, safety]
summary: "30 Kasım'da Anthropic ve OpenAI, gelişmiş yapay zekânın hızını ayarlamak için birer plan yayımladı; biri bağlayıcı yasa istiyor, öbürü yetenek eşikleri öneriyor."
deck: "Anthropic'ten Dario Amodei bağlayıcı yasa istiyor ve bir eğitim sürecini erteliyor, OpenAI ise yetenek eşikleri öneriyor ve hükümete özel bir rol vermiyor"
readingMinutes: 5
publishedAt: 2026-12-01T12:00:00+03:00
lang: tr
---
30 Kasım'da iki yapay zekâ geliştiricisi yavaşlamaya dair öneriler yayımladı. Anthropic'ten Dario Amodei, "We Must Pace the Frontier" başlıklı denemenin ikinci bölümünü yayımladı [1]. OpenAI ise Sam Altman, Greg Brockman ve şirketin imzasını taşıyan bir yazıda insanların geleceğin kontrolünde kalması gerektiğini savundu [2]. Buradaki "öncü sınır" (the frontier), en yetenekli yapay zekâ modelleri demek. İki metin de geliştirme hızını yönetilmesi gereken bir şey olarak ele alıyor. Yönetimi kimin yapması gerektiği konusunda ayrışıyorlar.

Bu yazı, her öneriyi birincil metinlerden yola çıkarak ortaya koyuyor, ardından ikisi arasındaki karşıtlığa dair okumamızı sunuyor.

## Arka plan

İki belge de 30 Kasım tarihli [1][2][3]. Ortak noktaları bir öncül: giderek daha yetenekli sistemlerin inşa edilme hızı, bilinçli olarak değiştirilebilecek bir değişken. Her şirket ayrıca kendi duraklamasını anlatıyor; bu da önerilere sözün ötesinde bir ağırlık veriyor.

## Anthropic ne öneriyor

Amodei'nin denemesi iki şey yapıyor. Yasal ilkeler öneriyor ve kendi şirketinin somut bir ertelemesini anlatıyor [1].

Yasal tarafta, her yeni öncü modelin eğitiminin ya da şirket içi kullanıma alınmasının başında risk değerlendirmeleri ve ciddi olayların kamuya açıklanmasını istiyor. Biyoloji, siber, kontrol kaybı ve ulusal güvenliği kapsayan, hükümet kurumları ya da lisanslı üçüncü tarafların yapacağı, sürümleri engelleme yetkisi olan zorunlu testler talep ediyor. "Kabaca çalışan benzeri erişime" sahip yerleşik değerlendiriciler öneriyor [1].

En ayırt edici fikir bir bekleme dönemi. Çok daha yetenekli bir modelin gelecekteki öncü modelleri geliştirmek için kullanılabilmesinden önce, deneme bir kurumun uzatabileceği, "başlangıçta belki 60 ila 90 gün"lük bir duraklama istiyor [1]. Bir başka ilke, güvenlik ve emniyette buna denk kazanımlar olmadan yetenek eşiklerini aşan modelleri engelleyecek [1].

Anthropic argümanını eylemle destekliyor. Bir sonraki modelinin ön eğitimini Kasım'dan Ocak'a, en az altı hafta ertelemiş ve ertelemenin bir olaydan kaynaklanmadığını, önleyici olduğunu söylüyor [1]. Ayrıca gönüllü bir 14 günlük deney yürütüyor: yeni eğitilmiş, öncü sınırı ilerleten bir modelle ilk 14 günde yetenek araştırması yok, ancak güvenlik çalışmasına izin var [1]. Amodei, son aylarda düzinelerce çalışanın yer değiştirdiğini ve şimdi 100'den fazlasının yer değiştirdiğini ekliyor [1].

## OpenAI ne öneriyor

OpenAI'ın yazısı farklı bir biçim alıyor [2]. Süper zekânın insanları ne kadar aşabileceğine dair sınırlar öneriyor ve bu sınırlar güvenlik ve hizalama konusundaki güven arttıkça gevşeyecek. Dünya her yetenek eşiğini aşmadan önce, yazı güvenlik önlemlerine dair kanıt istiyor. İlk eşik izlenebilirliğe odaklanacak [2].

Yazı ölçüm konusunda somutlaşıyor. OpenAI, perplexity'yi "model IQ'su" için en yakın göstergesi olarak tanımlıyor ve perplexity ilerlemesini zaman içinde yayımlayacağını söylüyor [2]. Yazı ayrıca OpenAI'ın en yetenekli modellerinin eğitimini ve değerlendirmesini Eylül'de güvenlik çalışması yapmak için durdurduğunu söylüyor [2]. Süper zekâyı, insanlığın kendi geleceği üzerindeki kontrolünü bırakacak biçimde inşa etmektense hiç inşa etmemeyi tercih ettiğini belirtiyor [2].

Uygulama konusunda yazı daha ince. Hükümete özel bir rol vermiyor. Standartları geliştiricilerin işi ve toplumun yanıtlaması gereken bir soru olarak çerçeveliyor [2].

## Nerede ayrışıyorlar

Aşağıdaki liste yalnızca iki birincil belgeyi yansıtıyor.

- **Bağlayıcı yasa.** Anthropic: evet, yasal ilkeler aracılığıyla [1]. OpenAI: hükümete özel bir rol verilmiyor [2].
- **Kim test ediyor.** Anthropic: hükümet kurumları ya da lisanslı üçüncü taraflar, ayrıca yerleşik değerlendiriciler [1]. OpenAI: yazıda belirtilmiyor [2].
- **Temkin tetikleyicisi.** Anthropic: yetenek eşikleri ve 60 ila 90 günlük bekleme dönemi [1]. OpenAI: yetenek eşikleri, ilerleme ölçüsü olarak perplexity [2].
- **Kendi eylemi.** Anthropic: en az altı haftalık erteleme ve 14 günlük deney [1]. OpenAI: en yetenekli modellerinin eğitimi ve değerlendirmesinde Eylül'de yapılan duraklama [2].

## Bizim yorumumuz

Bu bölüm görüş, haber değil.

Belgeler, çerçevelemenin düşündürdüğünden daha az karşıt. İkisi de eşikleri kabul ediyor, ikisi de şirketin zaten attığı bir duraklamayı anlatıyor ve ikisi de güvenlik kanıtının daha fazla yetenekten önce gelmesi gerektiğini söylüyor. Asıl fark kurumsal. Amodei şirketin dışında mekanizmalar adlandırıyor: kurumlar, lisanslı test edenler ve engelleme yetkisi. OpenAI'ın yazısı sınırları kimin uygulayacağı sorusunu açık bırakıyor.

Bu fark önemli, çünkü bir eşik ancak birinin bir modelin onu aştığını söylemeye yetkili olmasıyla işler. Geliştiricinin yayımladığı, perplexity ilerlemesi gibi bir ölçü geliştiricinin kendi raporuna dayanır. Yasal bir test rejimi dayanmazdı. Bunun güç mü zayıflık mı olduğu, yasaya ve kurumlara teknolojiye ayak uydurabilecekleri konusunda ne kadar güvenildiğine bağlı; iki metin de bunu çözmüyor.

## Açık sorular

- Herhangi bir yasama organı Amodei'nin ilkeleri üzerinde harekete geçecek mi ve 60 ila 90 günlük bir bekleme dönemi yasaya yazıldığında ayakta kalabilir mi?
- OpenAI'ın yazısı bunu topluma bırakıyorsa, bir modelin yetenek eşiğini aştığına kim karar verecek?
- OpenAI perplexity'yi doğrudan bir ölçü değil, bir gösterge olarak tanımlıyorsa, perplexity kamusal bir ölçüt olarak kullanılabilir mi?
- Diğer geliştiriciler benzer ertelemeler ya da deneyler duyuracak mı?
- Anthropic'in 14 günlük deneyi ne gösterecek ve şirket sonuçları yayımlayacak mı?

## Kaynaklar

1. [Dario Amodei — We Must Pace the Frontier, Part 2](https://darioamodei.com/post/we-must-pace-the-frontier-part-2) (birincil)
2. [OpenAI — People must remain in control of the future](https://openai.com/index/people-must-remain-in-control-of-the-future/) (birincil)
3. [TechCrunch — Anthropic delays its next AI model as Amodei calls for laws to slow the frontier](https://techcrunch.com/2026/11/30/anthropic-delays-its-next-ai-model-as-amodei-calls-for-laws-to-slow-the-frontier/) (ikincil)
