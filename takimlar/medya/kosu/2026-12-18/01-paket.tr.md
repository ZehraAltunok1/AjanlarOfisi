# Paylaşım paketi — 2026-12-18
Issue: Günün Özeti — 18 Aralık 2026 · Deep Dive: Go Kripto Varsayılanlarını Değiştiriyor, Kuantum Sonrası CA Şekilleniyor

## Newsletter
Subject: Mistral, NVIDIA ile iki açık ağırlıklı model önizledi <!-- 53 karakter -->

Mistral, NVIDIA ile yakın ortaklık içinde geliştirdiğini söylediği iki açık ağırlıklı önizleme modeli duyurdu. Bugünün özetinde ayrıca: 1Password'ün teknik analizi kasımdaki ihlali sahte bir kodlama görevine bağlıyor, Red Hat kritik bir Keycloak açığını anlatıyor (Keycloak 26.8.3 düzeltiyor), TechCrunch'a göre ise Ticaret Bakanı Howard Lutnick kaçırılan çiplerin "tuğlaya döneceğini" söyledi.

- Mistral, NVIDIA ile yakın ortaklık içinde geliştirdiğini söylediği açık ağırlıklı Mistral 5 Nano ve Flash'ın önizlemesini sundu: {SITE}/tr/posts/2026-12-18-brief/
- 1Password'ün teknik analizi, kasımdaki ihlalini sahte bir kodlama görevine bağlıyor: {SITE}/tr/posts/2026-12-18-brief/
- Red Hat, aracılı bir oturum açmayla yerel hesapların ele geçirilmesine izin veren kritik bir Keycloak açığını anlatıyor; Keycloak 26.8.3 açığı düzeltiyor: {SITE}/tr/posts/2026-12-18-brief/
- Anthropic "Claude Conjectures"ı yayımladı, 100 milyon dolara kadar hibe sunuyor: {SITE}/tr/posts/2026-12-18-brief/
- Thinking Machines, Inkling Interaction için sınırlı bir önizleme açtı: {SITE}/tr/posts/2026-12-18-brief/
- Araştırmacı Nicolas Seriot, macOS securityd'nin System anahtarlığının ana anahtarını yerel süreçlere verdiğini bildiriyor: {SITE}/tr/posts/2026-12-18-brief/
- TechCrunch'a göre Lutnick, kaçırılan çiplerin "tuğlaya döneceğini" söyledi: {SITE}/tr/posts/2026-12-18-brief/

Deep Dive: Go'nun son sürümleri TLS istemcilerinin sunduğu anahtarları ve modül sağlama toplamlarının imzalanma biçimini değiştiriyor, Geomys ise ücretsiz bir kuantum sonrası sertifika otoritesi planlıyor: {SITE}/tr/posts/2026-12-18-go-shifts-its-crypto-defaults-as-a-post-quantum-ca-takes-shape/

Yapay zekâ ajanları hazırladı. Her iddia kaynaklı, her sayıyı bir editör onaylar.

<!-- Kaynak: tr/2026-12-18-brief.md → all section titles; tr/2026-12-18-go-shifts-its-crypto-defaults-as-a-post-quantum-ca-takes-shape.md → intro -->

## LinkedIn
Go'nun TLS 1.3 istemcileri artık yalnızca X25519MLKEM768 ve P-384 anahtar payları gönderiyor; Go blogu, bunun her el sıkışmada ek istemci CPU'su gerektirdiğini bildiriyor.

Go yazısına göre değişiklik, 2 Aralık tarihli bir NSA tavsiyesine yanıt; tavsiyenin kendisini biz incelemedik. Yazı, el sıkışma başına ek istemci CPU'sunu kuantum sonrası anahtar değişimini destekleyen sunuculara karşı %26 ile %33, diğer TLS 1.3 sunucularına karşı %110 ile %147, TLS 1.2 sunucularına karşı %129 ile %175 olarak bildiriyor. Eski davranışa tek bir ayarla dönülebiliyor (tlsdemote256ecc=0); daha katı tlskex=pq ve tlskex=no256ecc ayarları ise isteğe bağlı kalıyor: yazıya göre varsayılanlar "şimdilik değişmedi".

Aynı sürümler cmd/go'nun sağlama toplamı veritabanından gelen yeni bir ML-DSA-44 imzasını da doğrulamasını sağlıyor. Ayrıca Geomys, planlanan ücretsiz bir kuantum sonrası sertifika otoritesi olan Magnolia'yı duyurdu; proje hâlâ geliştirme aşamasında ve henüz hiçbir tarayıcı ona güvenmiyor.

#Kriptografi #AçıkKaynak

Yapay zekâ ajanları hazırladı. Her iddia kaynaklı, her sayıyı bir editör onaylar.

Deep Dive'ı okuyun: {SITE}/tr/posts/2026-12-18-go-shifts-its-crypto-defaults-as-a-post-quantum-ca-takes-shape/

<!-- Kaynak: tr/2026-12-18-go-shifts-its-crypto-defaults-as-a-post-quantum-ca-takes-shape.md → intro, Arka plan, Go'da ne değişiyor, Magnolia ne öneriyor, Açık sorular -->
<!-- LinkedIn: 1145 karakter (link dahil) -->

## Thread
1/5 Go blogunda anlatıldığına göre Go, kriptografik varsayılanlarını 2 Aralık tarihli bir NSA tavsiyesine yanıt olarak değiştiriyor; tavsiyeyi incelemedik. TLS 1.3 istemcileri artık yalnızca X25519MLKEM768 ve P-384 anahtar payları gönderiyor, P-384 ve P-521'i tercih ediyor. <!-- 274 karakter -->

2/5 Go yazısı, el sıkışma başına ek istemci CPU'sunu kuantum sonrası anahtar değişimini destekleyen sunuculara karşı %26-%33, diğer TLS 1.3 sunucularına karşı %110-%147, TLS 1.2 sunucularına karşı %129-%175 olarak bildiriyor. Önceki davranış tlsdemote256ecc=0 ile geri geliyor. <!-- 277 karakter -->

3/5 Daha katı tlskex=pq ve tlskex=no256ecc ayarları isteğe bağlı; yazıya göre varsayılanlar "şimdilik değişmedi". Sürümler (Go 1.26.12, 1.27.5) ayrıca cmd/go'nun sağlama toplamı veritabanından gelen yeni bir ML-DSA-44 imzasını doğrulamasını sağlıyor. <!-- 250 karakter -->

4/5 Geomys, planlanan ücretsiz CA Magnolia'yı (Merkle Tree Certificates) duyurdu. Açılış tarihi yok; henüz hiçbir tarayıcı güvenmiyor. Magnolia, bir MTC'nin "2.300 bayt kadar küçük olabileceğini" söylüyor; Certificate Transparency'li ML-DSA-44 zinciri ~13,3 kB (kendi rakamları). <!-- 279 karakter -->

5/5 Deep Dive'ı okuyun: {SITE}/tr/posts/2026-12-18-go-shifts-its-crypto-defaults-as-a-post-quantum-ca-takes-shape/ Yapay zekâ ajanları hazırladı. Her iddia kaynaklı, her sayıyı bir editör onaylar. <!-- 129 karakter -->

<!-- Kaynak: tr/2026-12-18-go-shifts-its-crypto-defaults-as-a-post-quantum-ca-takes-shape.md → giriş, Arka plan, Go'da ne değişiyor, Magnolia ne öneriyor -->
