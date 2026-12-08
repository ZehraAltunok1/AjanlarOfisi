---
title: "İki Eski Linux Çekirdeği Hatası, Birbirinden Çok Farklı İki Risk"
type: article
date: 2026-12-08
status: published
publishedAt: 2026-12-08T12:00:00+03:00
tags: [security, linux, open-source, networking]
summary: "4.11'den beri var olan yerel TCP port ele geçirme ve 21 yıllık IPv6 güvenlik duvarı atlatma: Her Linux açığı ne yapıyor, kim risk altında, nasıl yamalanır."
deck: "Biri sıradan bir yerel kullanıcının bir TCP portunu ele geçirmesine, diğeri hazırlanmış IPv6 paketlerinin durum bilgili güvenlik duvarlarını atlatmasına izin veriyor"
readingMinutes: 5
motif: lock
lang: tr
---
Yıllarca fark edilmeden kalan iki Linux çekirdeği açığı bu hafta kamuya açık incelemelere konu oldu. 7 Aralık'ta oss-security e-posta listesindeki bir duyuru, yetkisiz bir yerel kullanıcının başka birinin servisine ait bir TCP portunu ele geçirmesine izin veren CVE-2026-143532 hatasını anlattı [1][2]. Aynı gün Orca Security, çekirdeğin IPv6 işleme kodundaki, hazırlanmış paketlerin durum bilgili (stateful) güvenlik duvarı kurallarını atlatmasına izin veren CVE-2026-139281 açığına dair ayrıntılı bir analiz yayımladı [3][4].

İkisi de ana geliştirme dalında (upstream) düzeltildi ve ikisi de eski. Ama çekirdeğin farklı bölümlerinde yer alan, farklı saldırganları akla getiren farklı hatalar. İkisini ayrı tutmakta fayda var.

## Arka plan: iki hata, iki zaman çizelgesi

Port ele geçirme hatası, 30 Nisan 2017'de yayımlanan 4.11 çekirdek sürümünden bu yana mevcut [1][2]. CVE kaydı 7 Aralık 2026'da yayımlandı; çekirdeğin kendi CVE numaralandırma otoritesi açığa CVSS 3.1'e göre yerel saldırı vektörüyle 7.8 (Yüksek) puan veriyor [2]. Saldırganın aynı makinede yetkisiz bir kullanıcı ya da süreç olması gerekiyor [1][2].

IPv6 açığı daha eski. Orca'ya göre açık, IPv6 bağlantı takibinin (`nf_defrag_ipv6` modülü) yüklü olduğu sistemlerde, Ocak 2006'da yayımlanan 2.6.15'ten 7.3.x serisine kadar çekirdekleri etkiliyor [3]. CVE kaydı açığa ağ saldırı vektörüyle 9.1 (Kritik) puan veriyor ve kimlik doğrulama gerekmiyor [4]. CVE kaydının kendisi 30 Kasım'da yayımlandı; Orca'nın yazısı bir hafta sonra, 7 Aralık'ta geldi [3][4]. Orca'ya göre hatayı Fransa'nın ANSSI'si keşfetti. CVE kaydında herhangi bir katkı sahibi listelenmiyor [3][4].

## Port ele geçirme nasıl işliyor

CVE-2026-143532, çekirdeğin bağlama (bind) çakışma kontrolünü atlayan bir kestirme yolda bulunuyor. CVE kaydına göre <dfn title="Bir port zaten önbellekteyken bağlama çakışma kontrolünü atlayan bir çekirdek hızlı yolu.">SO_REUSEPORT bağlama önbelleği</dfn>, bir port zaten önbellekteyken bağlı cihazı, SO_REUSEADDR ayarını, adres ailesini ve IPV6_V6ONLY ayarını karşılaştırmadan bağlama çakışma kontrolünü atlıyordu [2].

Duyuruya göre pratik sonuç şu: yetkisiz bir süreç, başka bir kullanıcının servisinin zaten tuttuğu bir TCP portuna, örneğin 0.0.0.0 üzerinde dinleyen bir servisinkine, bağlanabiliyor ve o servisin trafiğini almaya başlayabiliyor [1]. Duyuru, özel yetki gerektirmeyen, Python ile yazılmış bir kavram kanıtı (proof-of-concept) betiği de içeriyor [1].

Düzeltme 22 Kasım'da ana dal (mainline) çekirdek 7.4-rc4'e ve 6.1.194, 6.6.164, 6.12.121, 6.18.67 ile 7.3.8 kararlı sürümlerine girdi [1][2]. Önlemler konusunda Openwall'un yazısı açık sözlü: "yan etkisi olmayan" genel bir geçici çözüm yok [1]. Yetkisiz kullanıcıların hangi portlara bağlanabileceğini kısıtlamak saldırıyı engelleyebilir, ancak bunun sistem sistem yapılandırılması gerekiyor. Önerilen çözüm çekirdeği güncellemek [1].

## IPv6 güvenlik duvarı atlatma nasıl işliyor

İkinci hata netfilter'da yer alıyor. Durum bilgili iptables ve nftables kuralları, her akışın taşıma katmanı ayrıntılarını kaydeden <dfn title="Durum bilgili iptables ve nftables güvenlik duvarı kurallarının dayandığı, netfilter'ın bağlantı takibi.">conntrack</dfn> mekanizmasına dayanıyor [3].

Açık, `nf_conntrack_reasm.c` dosyasındaki <dfn title="Parçalanmış IPv6 paketlerini yeniden birleştiren, nf_conntrack_reasm.c içindeki çekirdek kodu.">IPv6 parça birleştirme</dfn> kodunda bulunuyor [3][4]. Buradaki bir ofset değeri 8 bitlik bir sayı olan `u8` türünde saklanıyordu; bu yüzden 255 baytı aşan her değer sıfıra dönüyordu [3][4]. Bir saldırgan, bir dizi IPv6 uzantı başlığı göndererek conntrack'in bir taşıma katmanı akışını kaydetmesini, çekirdeğin ise farklı bir akışı teslim etmesini sağlayabiliyor [3].

Orca ve CVE kaydı aynı örneği veriyor: conntrack'in 53 numaralı porta giden UDP trafiği olarak kaydettiği bir paket aslında 9999 numaralı UDP portuna teslim ediliyor [3][4]. Birincisine izin veren bir güvenlik duvarı, sonunda ikincisini de geçirebiliyor.

Düzeltmeler 5.10.275, 5.15.226, 6.1.193, 6.6.163, 6.12.119, 6.18.65 ve 7.3.6 kararlı çekirdeklerinde ve ana dal 7.4-rc1'de yer alıyor [3][4].

## Kimler etkileniyor

İki hata farklı soruları gündeme getiriyor.

Port ele geçirme için soru, makinede kimin kod çalıştırabildiği. Saldırı vektörü yerel: risk, portunu ele geçirebilecekleri servisle aynı sistemdeki yetkisiz kullanıcılardan ya da süreçlerden geliyor [1][2].

IPv6 açığı için soru, IPv6 bağlantı takibinin yüklü olup olmadığı ve IPv6 trafiğini süzmek için durum bilgili güvenlik duvarı kurallarına güvenilip güvenilmediği. Oturum açmak gerekmiyor; saldırganın yalnızca paket göndermesi yetiyor [3][4].

Orca'nın 7 Aralık tarihli yazısı itibarıyla IPv6 açığı için dağıtımların durumu karışıktı. RHEL 8 ve AlmaLinux için düzeltmeler vardı. RHEL 9, RHEL 10 ve OpenShift RHCOS beklemedeydi. Debian 12 ve 13 savunmasız olarak listelenmişti; Ubuntu çekirdekleri ise savunmasız ve düzeltmesi beklemede olarak listelenmişti [3]. Bu tablo o zamandan bu yana değişmiş olabilir. Orca'nın önerdiği geçici çözümler, gerekmeyen yerlerde IPv6'yı kapatmak ya da ağ sınırında IPv6 parçalarını düşürmek [3].

## Neden önemli

İki hata da yıllarca çekirdekte kaldı. Orca'nın anlatımına göre biri 2017'ye, diğeri 2006'ya uzanıyor [1][3]. Düzeltilmiş sürümler somut ve birincil kaynaklarda listelenmiş durumda; böylece sistem yöneticileri çekirdeklerini doğrudan bu sürümlerle karşılaştırabilir.

## Açık sorular

- **Dağıtımlar IPv6 düzeltmesini ne kadar hızlı yayınlayacak?** Orca'nın yazısı itibarıyla birkaç büyük dağıtım hâlâ beklemede ya da savunmasızdı [3].
- **İstismar gelecek mi?** Orca, IPv6 açığı için yazısı itibarıyla kamuya açık bir kavram kanıtı ve gerçek ortamda (in the wild) istismar olmadığını bildirdi [3]. Port ele geçirme duyurusu ise buna karşılık çalışan kavram kanıtı kodunu zaten içeriyor [1].
- **Hemen güncellenemeyen sistemler ne olacak?** Openwall'a göre port hatası için güncelleme dışındaki tek önlem sistem başına yapılandırma gerektiriyor ve yan etkileri olabilir [1].

## Kaynaklar

1. [oss-security e-posta listesi (Openwall), 7 Aralık 2026 — CVE-2026-143532 duyurusu](https://www.openwall.com/lists/oss-security/2026/12/07/3)
2. [CVE.org kaydı — CVE-2026-143532](https://cveawg.mitre.org/api/cve/CVE-2026-143532)
3. [Orca Security, 7 Aralık 2026 — 21 yıllık Linux çekirdeği açığı, hazırlanmış IPv6 paketleriyle güvenlik duvarı atlatmaya olanak veriyor](https://orca.security/resources/blog/21-year-old-linux-kernel-flaw-enables-firewall-bypass-via-crafted-ipv6-packets/)
4. [CVE.org kaydı — CVE-2026-139281](https://cveawg.mitre.org/api/cve/CVE-2026-139281)
