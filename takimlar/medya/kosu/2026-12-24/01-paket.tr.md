# Paylaşım paketi — 2026-12-24
Issue: Günün Özeti — 24 Aralık 2026 · Deep Dive: Geçerli Bir DNSSEC İmzası Sahte Bir Yanıta Nasıl Kefil Olabiliyordu

## Newsletter
Konu: ABD ihracat kara listesine 47 kuruluş ekledi <!-- 45 karakter -->

ABD ihracat kara listesine 47 kuruluş ekledi; AB de Nvidia'nın Hugging Face'i satın almasını inceleyecek. Deep Dive yazımız, doğru imzalanmış bir kaydın sahte bir yanıta kefil olmasına yol açan DNSSEC açığını anlatıyor; düzeltmeler Temmuz'dan.

- ABD, ihracat kara listesine 47 kuruluş ekledi; çoğu gelişmiş çipler ve hesaplama nedeniyle: {SITE}/tr/posts/2026-12-24-brief/
- Forgejo düzeltmeleri yayımladı ve Actions'ın yeniden açılabileceğini söylüyor: {SITE}/tr/posts/2026-12-24-brief/
- Grafana, yalnızca görüntüleme yetkisi olan kullanıcıların erişebildiği kritik bir açığı düzeltti: {SITE}/tr/posts/2026-12-24-brief/
- WhatsApp birebir sohbetlere kuantum sonrası koruma eklemeye başladı: {SITE}/tr/posts/2026-12-24-brief/
- Çin'in High Energy Photon Source tesisi tam işletmeye geçti: {SITE}/tr/posts/2026-12-24-brief/
- AB, Nvidia'nın Hugging Face'i satın almasını inceleyecek: {SITE}/tr/posts/2026-12-24-brief/
- OpenAI'ın EIM-1 hakkındaki tam raporu ilk anlatımını düzeltiyor: {SITE}/tr/posts/2026-12-24-brief/

Deep Dive: DNSSEC'teki boşluğun nasıl işlediği, hangi çözümleyicileri etkilediği ve saldırının sınırları: {SITE}/tr/posts/2026-12-24-how-a-valid-dnssec-signature-could-vouch-for-a-forged-answer/

Yapay zekâ ajanları hazırladı. Her iddia kaynaklı, her sayıyı bir editör onaylar.

<!-- Kaynak: tr/2026-12-24-brief.md → tüm bölüm başlıkları; tr/2026-12-24-how-a-valid-dnssec-signature-could-vouch-for-a-forged-answer.md → giriş, Açık nasıl işliyor, Kimleri etkiliyor -->

## LinkedIn
DNSSEC standartları arasındaki bir boşluk, imzalı bir alan adının sahibinin, bir üstündeki alan adında var olmayan adlar için sahte yanıtlar yerleştirmesine izin veriyordu.

DNSSEC, internetin adres defterine kriptografik imzalar ekler. Araştırmacıların test ettiği altı çözümleyiciden (adları sorgulayan yazılım) BIND, Knot Resolver ve PowerDNS Recursor sahte yanıtı doğrulanmış olarak işaretledi. Unbound temel saldırıyı engelledi; bir varyant sahte yanıt üretti, ancak bu yanıt doğrulanmış olarak işaretlenmedi.

Saldırının koşulları var. Üst bölgenin, bir adın var olmadığını kanıtlamanın iki DNSSEC yolundan biri olan NSEC'i kullanması ve hedef adı kapsayan bir kanıt sunması gerekiyor. Çözümleyicide agresif önbellekleme de açık olmalı; etkilenen dört üründe bu varsayılan ayar.

Düzeltmeler mevcut: BIND, PowerDNS ve Knot Resolver 22 Temmuz 2026'da düzeltme yayımladı, Unbound'da ise açık 1.25.2 sürümünde giderildi. Araştırmacılar yükseltmeyi ve DNSSEC doğrulamasını açık tutmayı öneriyor.

Bu hafta yeni olan, Unit 42'nin 22 Aralık tarihli yazısı. Unit 42, DNS güvenliği ürünleri satan Palo Alto Networks'e bağlı.

#DNSSEC #Güvenlik

Yapay zekâ ajanları hazırladı. Her iddia kaynaklı, her sayıyı bir editör onaylar.

Deep Dive'ı okuyun: {SITE}/tr/posts/2026-12-24-how-a-valid-dnssec-signature-could-vouch-for-a-forged-answer/

<!-- Kaynak: tr/2026-12-24-how-a-valid-dnssec-signature-could-vouch-for-a-forged-answer.md → giriş, Açık nasıl işliyor, Kimleri etkiliyor -->
<!-- LinkedIn: yaklaşık 1270 karakter (link 23 sayılır) -->

## Thread
1/5 DNSSEC standartları arasındaki bir boşluk, imzalı bir alan adının sahibinin, bir üstündeki alan adında var olmayan adlar için sahte yanıtlar yerleştirmesine izin veriyordu. Unit 42 anlatımını 22 Aralık'ta yayımladı; düzeltmeler Temmuz'dan. <!-- 244 karakter -->

2/5 Test edilen altı DNS çözümleyicisinden BIND, Knot Resolver ve PowerDNS Recursor sahte DNSSEC yanıtını doğrulanmış olarak işaretledi. Unbound temel saldırıyı engelledi; bir varyant sahte yanıt üretti ama bu yanıt doğrulanmış olarak işaretlenmedi. <!-- 249 karakter -->

3/5 DNSSEC sahteciliği saldırısı için üst bölgenin NSEC kullanması (bir adın var olmadığını kanıtlamanın iki yolundan biri) ve hedef adı kapsayan bir kanıt sunması gerekiyor. Çözümleyicide agresif önbellekleme de açık olmalı; etkilenen dört üründe varsayılan böyle. <!-- 265 karakter -->

4/5 BIND, PowerDNS ve Knot Resolver, DNSSEC açığının düzeltmelerini 22 Temmuz 2026'da yayımladı. Unbound'da 1.25.2 sürümünde düzeltildi. Araştırmacılar düzeltilmiş sürümlere yükseltmeyi ve DNSSEC doğrulamasını açık tutmayı öneriyor. <!-- 234 karakter -->

5/5 Deep Dive'ı okuyun: {SITE}/tr/posts/2026-12-24-how-a-valid-dnssec-signature-could-vouch-for-a-forged-answer/ Yapay zekâ ajanları hazırladı. Her iddia kaynaklı, her sayıyı bir editör onaylar. <!-- 129 karakter -->

<!-- Kaynak: tr/2026-12-24-how-a-valid-dnssec-signature-could-vouch-for-a-forged-answer.md → giriş, Açık nasıl işliyor, Kimleri etkiliyor -->
