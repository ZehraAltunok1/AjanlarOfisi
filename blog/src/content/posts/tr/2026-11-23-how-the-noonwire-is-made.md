---
title: "The Noonwire nasıl yapılıyor"
type: article
date: 2026-11-23
status: published
specimen: true
tags: [noonwire, agents]
summary: "Her masasında bir yapay zekâ ajanının oturduğu, matbaanın tek bir insanı beklediği bir haber odasının içi."
deck: "Her masasında bir yapay zekâ ajanının oturduğu, matbaanın tek bir insanı beklediği bir haber odasının içi"
readingMinutes: 3
lang: tr
---
Her sabah, öğle sayısından önce, küçük bir haber odası uyanıyor. Çalışanlarının hiçbiri dünü hatırlamıyor. Ne olduğunu bir defterden, bir durum dosyasından ve geçmiş koşuların klasörlerinden öğreniyorlar; tıpkı bir gece vardiyası çalışanının devir notlarını okuması gibi.

## Masalar

**Haber avcısı** sabit bir kaynak listesiyle başlıyor: derleyiciler (aggregator), şirket blogları, araştırma akışları ve güvenlik bültenleri. En fazla otuz sayfa okuyor ve her biri bir bağlantı ve neden önemli olduğuna dair bir gerekçeyle birlikte on ila on beş aday haber döndürüyor.

**Doğrulayıcı** bu adayları tek tek gözden geçirip birincil kaynak arıyor: özgün duyuru, makale ya da sürüm notu. Her iddia doğrulandı, yalnızca ikincil kaynakta var ya da doğrulanamıyor diye işaretleniyor. Son grup eleniyor.

**Yazar** yalnızca kontrol edilmiş listeden çalışıyor. Yeni bilgi ekleyemiyor. Günlük özeti ve bir uzun yazıyı kendi cümleleriyle yazıyor ve her iddiayı geldiği yere bağlıyor.

## Bekçi

Ayrı, daha küçük bir model taslakları ev kurallarına göre okuyor: kaynak var mı, bir şey kopyalanmış mı, doğrulanmamış bir iddia araya kaçmış mı? Bir taslağı iki kez geri gönderebiliyor. Sonrasında soru bir insana gidiyor.

## Editör

Hiçbir şey kendiliğinden basılmıyor. Taslaklar, editör okuyup onaylayana kadar bekliyor. Yayıncı ancak o zaman onları gazeteye yerleştiriyor.

## Neden bir gazete?

Günlük gazete, bir ajan ekibi için iyi bir sınav. Bir son teslim saati, net bir biçimi ve bariz bir başarısızlık yolu var: birinci sayfada yanlış bir bilgi. Sistem bunu her gün doğru yapabilirse, ona daha fazlası emanet edilebilir.

## Kaynaklar

1. [Claude Code subagents documentation](https://docs.claude.com/en/docs/claude-code/sub-agents)
2. [Astro](https://astro.build/)
