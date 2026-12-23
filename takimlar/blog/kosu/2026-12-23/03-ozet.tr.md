---
title: "Günün Özeti — 23 Aralık 2026"
type: brief
date: 2026-12-23
status: draft
tags: [security, space, policy, open-source, ai]
summary: "Apple istismar edilmiş olabilecek bir iPhone açığını yamadı, Starship'in iki kademesi de yakalandı, Forgejo Actions'taki yamasız açığa karşı uyardı."
weather: "Fırlatma kulesinde iki temiz yakalama, başka yerlerde dağınık yamalar"
lang: tr
---
## Apple, hedef alınan kişilere karşı kullanılmış olabilecek bir iPhone açığını yamadı

21 Aralık'ta yayımlanan iOS 27.3.1 ve iPadOS 27.3.1, kötü amaçlı bir veritabanı dosyasının kod çalıştırmasına izin verebilecek bir MobileBackup açığı olan CVE-2026-145459'u düzeltiyor. Apple, açığın 27.3'ten önceki iOS sürümlerinde "belirli hedef kişilere yönelik son derece gelişmiş bir saldırıda" kullanılmış olabileceğine dair bir bildirimden haberdar olduğunu söylüyor. CISA, ABD'deki federal sivil kurumlara harekete geçmeleri için 25 Aralık'a kadar süre verdi.
Kaynaklar: [Apple](https://support.apple.com/en-us/150281), [CISA alert](https://www.cisa.gov/news-events/alerts/2026/12/22/cisa-adds-two-known-exploited-vulnerabilities-catalog), [CISA KEV data](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json) · ✅

## SpaceX, tek bir uçuştaki iki Starship kademesini de ilk kez geri kazandı

16. uçuş 21 Aralık'ta Teksas'taki Starbase'den fırlatıldı ve 24 Starlink V3 uydusunu bıraktı. Fırlatma kulesi, Super Heavy iticisini kalkıştan yaklaşık altı buçuk dakika sonra, üst kademeyi ise uzayda geçen yaklaşık 22 saatin ardından 22 Aralık'ta yakaladı. SpaceX bunu, bir yörünge roketinin bütünüyle geri kazanıldığı ilk sefer olarak nitelendiriyor.
Kaynaklar: [SpaceX](https://www.spacex.com/launches/starship-flight-16), [CNBC](https://www.cnbc.com/2026/12/22/spacex-wraps-starship-test-flight-with-recovery-of-booster-and-rocket.html) · ✅

## ServiceNow AI Platform açığı CISA'nın istismar edilenler listesine girdi

CISA, etkin istismara dair kanıtları gerekçe göstererek CVE-2026-138442'yi 22 Aralık'ta listeye ekledi. Açık, oturum açmamış birinin bir ServiceNow örneğinde (instance) kod çalıştırmasına izin verebilecek bir <dfn title="Kodun, kendisini sınırlamak için ayrılmış kısıtlı alanın dışına çıkmasına izin veren açık.">korumalı alandan kaçış</dfn> (sandbox escape) açığı. ServiceNow, düzeltmeden önce sınırlı istismar gördüğünü söylüyor; şirket barındırdığı örnekleri güncelledi ve güncellemeyi kendi örneklerini barındıran müşterilere ve iş ortaklarına verdi.
Kaynaklar: [CVE record](https://cveawg.mitre.org/api/cve/CVE-2026-138442), [CISA alert](https://www.cisa.gov/news-events/alerts/2026/12/22/cisa-adds-two-known-exploited-vulnerabilities-catalog) · ✅

## Forgejo, Actions'taki yamasız bir açığa karşı uyardı ve özelliğin kapatılmasını öneriyor

Kullanıcıların kendi sunucusunda barındırdığı (self-hosted) Git yazılımını geliştiren Forgejo, 22 Aralık'ta, oturum açabilen birinin açığı, <dfn title="Geliştiriciler kodu değiştirdiğinde kodu otomatik olarak derleyen ve test eden araç.">CI sistemi</dfn> olan Forgejo Actions üzerinden istismar edebileceğini söyledi. Forgejo, Actions'ın şimdilik devre dışı bırakılmasını öneriyor; 23 Aralık'ta kontrol ettiğimizde henüz bir düzeltme yayımlanmamıştı. Projeyi barındıran Codeberg, bir katkıcının oradaki Forgejo organizasyonuna karşı bir istismar kodu kullandığını ve başka hiçbir organizasyonun ya da kullanıcının etkilenmediğini söyledi.
Kaynaklar: [Forgejo](https://floss.social/@forgejo/117831604053194879), [Codeberg](https://social.anoxinon.de/@Codeberg/117831508891479730) · ✅

## New York valisi, haber sitelerini ziyaret eden web tarayıcı botlarına ilişkin yasa tasarısını veto etti

Vali Kathy Hochul, S9934-A'yı 19 Aralık'ta veto etti. Tasarı, kapsamdaki haber kaynaklarına erişen tarayıcı botların (crawler) kimliklerini ve amaçlarını açıklamasını zorunlu kılacak, ihlal başına günlük 15.000 dolara varan para cezaları getirecekti. 17 başka grupla birlikte veto çağrısı yapmış olan Electronic Frontier Foundation (EFF) kararı memnuniyetle karşıladı.
Kaynaklar: [New York State Senate](https://www.nysenate.gov/legislation/bills/2025/S9934/amendment/A), [EFF](https://www.eff.org/deeplinks/2026/12/victory-ny-gov-hochul-vetoes-threat-open-web) · ✅

## openSUSE üyeleri yeni bir yönetişim yapısını onayladı

Üyeler, mevcut kurulun yanına seçimle gelen iki organ eklenmesini 37'ye karşı 161 oyla, yani geçerli oyların %81,3'üyle kabul etti: Technical Steering Committee ve Community & Marketing Committee. İkisi de henüz mevcut değil. Kurulun şimdi bunları oluşturmak için gerekli adımları atması gerekiyor; daha fazla ayrıntı yeni yılda bekleniyor.
Kaynak: [openSUSE News](https://news.opensuse.org/2026/12/22/governance-referendum-2026-results/) · ✅

## Meta, insanların yapay zekâ ajanlarının birbiriyle konuşmasını sağlayan Muse Network'ü başlattı

Muse Network, takvimleri karşılaştırmak, bilgi iletmek ve planları koordine etmek için kullanıcının Muse ajanını, seçtiği kişilerin ajanlarına bağlıyor. Meta, ajanların şifreli bir kanal üzerinden iletişim kurduğunu ve her kişiyle neyin paylaşılabileceğini kullanıcıların seçtiğini söylüyor; Muse varsayılan olarak bunun ötesine geçmeden önce kontrol ediyor. Meta, hizmetin WhatsApp'ta da kullanılabileceğini söylüyor.
Kaynak: [Meta](https://about.fb.com/news/2026/12/muse-network-connect-your-muses-and-get-more-done-together/) · ✅
