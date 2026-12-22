---
title: "Günün Özeti — 22 Aralık 2026"
type: brief
date: 2026-12-22
status: draft
tags: [ai, security, policy, open-source]
summary: "Anthropic ve OpenAI siber yetenekli modellere yeni koşullar koydu, W3C sızmayı açıkladı, OpenWrt kritik açığı yamadı, FTC Roblox'a dava açtı."
weather: "Laboratuvar kapılarında davetli listeleri, web genelinde yer yer yamalar"
lang: tr
---
## Anthropic, Claude Opus 5.6 ve Sonnet 5.6'yı yayımladı; Opus 5.6 varsayılan olarak veri saklama gerektiriyor

Anthropic iki modeli 21 Aralık'ta AWS, Google Cloud ve Microsoft Foundry dahil tüm platformlarda kullanılabilir olarak duyurdu; fiyat milyon token başına Opus 5.6 için girdi 4 dolar / çıktı 20 dolar, Free planında varsayılan model hâline gelen Sonnet 5.6 için 2 / 10 dolar. Opus 5.6, doğrudan ya da bir bulut sağlayıcı üzerinden kullanımda varsayılan olarak veri saklama gerektiriyor: uygun kurumsal müşteriler onu hâlâ <dfn title="Bir hizmetin, müşterinin istemlerini ve çıktılarını işledikten sonra saklamadığı düzenleme.">sıfır veri saklama</dfn> (zero data retention, ZDR) ile kullanabiliyor, Claude API'deki diğer ZDR müşterileri ise saklamayı açana kadar hata alıyor. GitHub Copilot'ta Opus 5.6, uygun ve ZDR'ye kayıtlı kurumlar dışındaki her kuruluş için varsayılan olarak kapalı; diğer kuruluşların yöneticileri modeli etkinleştirmeden önce bir veri saklama bildirimini incelemek zorunda.
Kaynaklar: [Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6), [Claude changelog](https://claude.com/changelog/claude-opus-5-6-data-retention), [GitHub Changelog](https://blog.github.com/changelog/2026-12-21-claude-opus-5-6-and-claude-sonnet-5-6-in-github-copilot/) · ✅

## OpenAI, seçili Daybreak Red müşterilerine GPT-6.2 Cyber'ı veriyor

OpenAI 21 Aralık'ta, "istismar kodu bulmada en güçlü modelimiz" diye nitelendirdiği GPT-6.2 Cyber'ı tanıttı ve modelin ilgili hataları yamamak ve kendi yamalarının ne kadar sağlam olduğunu test etmek için de tasarlandığını söylüyor; model, Amazon Bedrock üzerinden de dahil olmak üzere seçili Daybreak Red müşterilerine veriliyor. OpenAI'nin, bilinen bir açığı Chrome'un renderer bileşeninde keyfi kod çalıştırmaya dönüştürme üzerine kendi benchmark'ı olan ExploitBench Plus'ta şirket, GPT-6.2 Cyber için %82,7, Gemini Titanium için %63,5 ve Mythos 5.2 için %36,5 sonuç bildiriyor. Tüm Daybreak Red müşterileri ayrıca daha az ret veren GPT-6.3 Astra'yı alıyor; daha geniş bir grup da GPT-6 Astra ve GPT-6.1 Sol'u daha az siber güvenlik reddiyle test etmek üzere Daybreak Blue'ya davet ediliyor, yeni yılda erişimin genişletilmesi planlanıyor.
Kaynak: [OpenAI](https://openai.com/index/introducing-gpt-6-2-cyber/) · ✅

## W3C, HTML doğrulayıcı hizmeti üzerinden yapılan bir sızmayı açıkladı ve tüm hesap parolalarını sıfırladı

W3C'nin açıklamasına göre bir saldırgan, HTML doğrulayıcısının arkasındaki hizmet olan Nu HTML Checker'daki bir açığı istismar ederek 19 Aralık'ta sunucularında komut çalıştırdı, ardından sonraki 32 saat boyunca yol üzerinde bulduğu SSH anahtarları ve sistem parolalarıyla diğer iç sistemlere geçti. W3C sızmayı, kendisinin oluşturmadığı bir erişim token'ı hakkındaki bir uyarının ardından 20 Aralık'ta fark etti ve erişimi aynı gün kesti. Kurum; hash'lenmiş hesap parolalarını, üye ve katılımcı kayıtları dahil iç veritabanlarını, personel ve yönetim kurulu e-posta kutularını, kaynak kodunu ve kimlik bilgilerini açığa çıkmış sayıyor; önlem olarak tüm hesap parolalarını sıfırladı, verilerin kötüye kullanıldığına dair şimdiye kadar bir kanıt bulunmadığını söylüyor ve spesifikasyonların ve yayımlanmış belgelerin değiştirilmediğini tespit etti.
Kaynak: [W3C](https://www.w3.org/blog/2026/security-incident-of-19-20-december-2026/) · ✅

## OpenWrt 25.12.7, kimlik doğrulaması olmadan root komutları çalıştırmaya izin veren kritik bir açığı kapatıyor

Yeni OpenWrt servis sürümü üç uHTTPd güvenlik bildirimini (advisory) düzeltiyor; kritik olanı (CVSS 9.8), LuCI web arayüzünün kullandığı `/ubus` JSON-RPC uç noktasının `list` yöntemindeki bir heap bozulması ve açığı bildiren kişi, 25.12.6 üzerinde kimlik doğrulaması olmadan root olarak komut çalıştırmayı gösterdi. uhttpd, LuCI ile birlikte varsayılan olarak etkin, ancak varsayılan güvenlik duvarı WAN'dan erişimi engelliyor; bu yüzden saldırganın LAN erişimine ya da web arayüzüne ulaşmasına izin verilen başka bir ağdan erişime ihtiyacı var. Diğer düzeltmeler LuCI/CGI işleyicilerindeki bir hizmet reddi (denial of service) açığını ve düşük önem derecesindeki bir heap aşırı okumasını (over-read) kapsıyor; henüz CVE atanmadı, OpenWrt CVE talep etti.
Kaynaklar: [OpenWrt announce list](https://lists.openwrt.org/pipermail/openwrt-announce/2026-December/000092.html), [LWN](https://lwn.net/Articles/1115634/) · ✅

## FTC, Pennsylvania ve Utah, çocuk güvenliği gerekçesiyle Roblox'a ve CEO'suna dava açtı

FTC, Pennsylvania başsavcısı ve Utah Tüketiciyi Koruma Dairesi (Division of Consumer Protection), Komisyon'daki 2-0'lık oylamanın ardından Roblox Corporation'a ve kurucu ortağı ve CEO'su David Baszucki'ye Utah'taki federal mahkemede dava açtı. Davacılar, Roblox'un etkileşimi öncelikleyerek çocukları çevrim içi cinsel istismar riskiyle karşı karşıya bıraktığını, pek çok yerde yapmadığı hâlde tüm metin sohbetlerini filtrelediğini iddia ettiğini, ebeveyn denetimlerini kullanımı zor hâle getirdiğini ve 13 yaşından küçük çocukların kişisel bilgilerini ebeveynlere bildirmeden ya da doğrulanabilir ebeveyn onayı almadan topladığını ileri sürüyor; bunun COPPA'yı ihlal ettiğini söylüyorlar. FTC'ye göre Kasım 2024'e kadar her yaştan kullanıcı, varsayılan olarak başka herhangi bir kullanıcıyla sohbet edebiliyordu.
Kaynak: [FTC](https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-states-sue-roblox-putting-children-risk-online-sexual-predation-deceiving-users-about-safety) · ✅

## OpenAI, ilk modeli GPT-Ada olan seçici erken erişim programı Voyager'ı açtı

Voyager, küçük bir şirket ve araştırma kuruluşu grubuna, gelişmekte olan yeteneklere kullanım amacına göre verilen erken erişim sağlıyor; programın ilk modeli GPT-Ada, Codex'te, API'de ve iş ortağı platformlarında kullanılabiliyor. OpenAI'nin 21 Aralık tarihli sistem kartına göre GPT-Ada, siber güvenlikte Critical (kritik) eşiğini, biyolojik ve kimyasal risk ile yapay zekânın kendini geliştirmesi alanlarında High (yüksek) eşiğini karşılıyor. OpenAI'nin anlattığı bir iç testte, tek bir mühendisin yönettiği yaklaşık 70 GPT-Ada ajanı, 3.000'den fazla ajan-saat harcayarak iki gün boyunca bir JavaScript motoru geliştirdi.
Kaynaklar: [OpenAI Voyager](https://openai.com/index/voyager/), [GPT-Ada system card](https://deploymentsafety.openai.com/gpt-ada) · ✅

## Satya Nadella: Yapay zekâ siber savunmanın maliyetini herkes için artırıyor

Nadella, kişisel blogunda yayımladığı 20 Aralık tarihli bir denemede, yapay zekânın açıkları düzeltilebileceklerinden daha hızlı bulduğunu ve öncü (frontier) düzeydeki ilerlemelerin herkes için savunma maliyetlerini artırdığını savunuyor. Laboratuvarların ikili dosyalarda (binary) istismar kodu aramak yerine tasarımdan doğrulama (verification by design) gibi savunma yaklaşımlarına daha fazla emek vermesini diliyor ve savunmacılar için bilgi işlem maliyetine fiyatlandırılmış bir siber model sistemi hayal ediyor. Ayrıca, öncü laboratuvarlara siber savunma için para ödemeyi "kundakçılardan yangın söndürücü satın almaya" benzeten Jamie Dimon'dan alıntı yapıyor.
Kaynak: [Satya Nadella — Scratchpad](https://snscratchpad.com/posts/the-asymmetry-of-fire/) · ✅
