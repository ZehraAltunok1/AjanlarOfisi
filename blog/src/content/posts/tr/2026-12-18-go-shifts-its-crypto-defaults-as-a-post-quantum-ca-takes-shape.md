---
title: "Go Kripto Varsayılanlarını Değiştiriyor, Kuantum Sonrası CA Şekilleniyor"
type: article
date: 2026-12-18
status: published
publishedAt: 2026-12-18T12:00:00+03:00
lang: tr
tags: [security, cryptography, open-source]
summary: "Go, TLS istemcisinin yolladığı anahtar paylarını değiştirip ML-DSA-44 sağlama toplamı imzası ekliyor; Geomys ücretsiz kuantum sonrası CA Magnolia'yı planlıyor."
deck: "Go'nun son sürümleri TLS istemcilerinin sunduğu anahtarları ve modül sağlama toplamlarının imzalanma biçimini değiştiriyor, Geomys ise ücretsiz bir kuantum sonrası sertifika otoritesi planlıyor"
readingMinutes: 5
motif: lock
---
17 Aralık'ta aynı yönü gösteren iki yazı yayımlandı. Go blogunda Filippo Valsorda (Geomys) ve Neal Patel (Google), Go'nun kriptografik varsayılanlarını 2 Aralık tarihli bir NSA tavsiyesine (advisory) yanıt olarak nasıl değiştirdiğini anlattı [1]. Aynı gün Geomys, ücretsiz Merkle Tree Certificates verecek, planlanan bir <dfn title="Bir açık anahtarın belirli bir web sitesine ya da hizmete ait olduğunu onaylayan dijital sertifikalar veren kuruluş.">sertifika otoritesi (certificate authority)</dfn> olan Magnolia'yı duyurdu [2].

İkisi de <dfn title="Büyük kuantum bilgisayarları olan saldırganlara karşı bile güvenli kalacak biçimde tasarlanmış şifreleme ve imza yöntemleri.">kuantum sonrası kriptografi (post-quantum cryptography)</dfn> ile ilgili. Biri bir programlama dilinin varsayılan olarak ne yaptığını değiştiriyor; diğeri kuantum sonrası sertifika altyapısına yönelik erken bir girişim. İkisi de son adım değil: Go en katı ayarlarını isteğe bağlı (opt-in) tutuyor ve henüz hiçbir tarayıcı Magnolia'ya güvenmiyor.

## Arka plan

Go yazısına göre tetikleyici, 2 Aralık tarihli NSA tavsiyesiydi; tavsiyenin kendisini incelemedik, dolayısıyla aşağıdakiler Go'nun yanıtını Go'nun kendi anlatımıyla aktarıyor [1]. Yazı, çalışmanın çerçevesini çizen bir son tarih de veriyor: yazıya göre Chrome, Apple, Mozilla ve Microsoft, 15 Mart 2027'ye kadar P-256 sertifika otoritelerine güvenmeyi bırakmayı planlıyor [1].

Değişiklikler 8 Aralık'ta yayımlanan Go 1.26.12 ve 1.27.5 sürümlerine girdi ve Go 1.28'in de parçası [1].

## Go'da ne değişiyor

Biri Go araç zinciri (toolchain), diğeri TLS için olmak üzere iki ayrı değişiklik var.

**Modül sağlama toplamları.** Bu sürümlerden itibaren `cmd/go`, eski Ed25519 imzasının yanı sıra sağlama toplamı (checksum) veritabanından gelen yeni bir ML-DSA-44 imzasını da doğruluyor [1].

**TLS anahtar değişimi.** Go'nun TLS 1.3 istemcileri artık yalnızca X25519MLKEM768 ve P-384 <dfn title="TLS el sıkışmasının başında istemcinin gönderdiği, iki tarafın ortak bir gizli anahtarda anlaşmasını sağlayan açık değerler.">anahtar payları (key shares)</dfn> gönderiyor ve X25519 ile P-256 yerine P-384 ve P-521'i tercih ediyor [1]. Önceki davranışa ihtiyaç duyan geliştiriciler bunu `tlsdemote256ecc=0` ayarıyla geri getirebiliyor [1].

Go ayrıca programların isteğe bağlı olarak etkinleştirmesi gereken iki ayar ekliyor. `tlskex=pq` kuantum sonrası anahtar değişimini ve TLS 1.3'ü zorunlu kılıyor, `tlskex=no256ecc` ise tek başına X25519 ve P-256 anahtar değişimlerini devre dışı bırakıyor [1]. Yazı, isteğe bağlı varsayılanların "şimdilik değişmediğini" söylüyor [1]; yani iki ayar da kendiliğinden açılmıyor.

**Maliyet.** Yazı bedel konusunda açık sözlü. Kuantum sonrası anahtar değişimini destekleyen sunuculara karşı el sıkışma (handshake) başına istemci tarafında %26 ile %33 arasında, diğer TLS 1.3 sunucularına karşı %110 ile %147 arasında, TLS 1.2 sunucularına karşı ise %129 ile %175 arasında ek CPU kullanımı bildiriyor [1]. Maliyet, kuantum sonrası anahtar değişimini destekleyen sunuculara karşı en düşük.

## Magnolia ne öneriyor

Magnolia, Geomys'in Avrupa'dan işletilecek ve ACME üzerinden ücretsiz Merkle Tree Certificates (MTC'ler) verecek bir sertifika otoritesi planı [2]. Proje hâlâ geliştirme aşamasında ve genel kullanıma açılış (general availability) tarihi yok. Henüz hiçbir tarayıcı ona güvenmiyor; şimdilik test, Chrome Canary'nin test kök deposu (root store) üzerinden yapılabiliyor [2].

Magnolia'nın savunusu boyutla ilgili. Magnolia, bir MTC'nin "2.300 bayt kadar küçük olabileceğini" söylüyor; Certificate Transparency ile birlikte bir ML-DSA-44 sertifika zinciri için bu değer yaklaşık 13,3 kB [2]. Bu rakamlar Magnolia'nın kendi rakamları.

Tarayıcı güveni konusunda duyuru temkinli. Chrome bir Quantum Resistant Root Program yürütüyor ve Magnolia, Geomys'in bu programın erken 2. Aşamasında "başvurmaya uygun" olduğunu söylüyor [2]. Yazı, Geomys'in başvurduğunu söylemiyor.

## Kripto kodunda güvene giden başka bir yol

Kuantum sonrası algoritmalar kriptografiyi güvenilir tutmanın bir yolu; kodun yapması gerekeni yaptığını denetlemek ise bir başkası. Google DeepMind ve Google araştırmacılarının 16 Aralık'ta arXiv'de yayımladığı bir ön baskı (preprint), AlphaProof Code'u tanıtıyor [3]. İnsanlar ve yapay zekâ ajanları spesifikasyonları <dfn title="Matematiksel ispatların yazılıp bilgisayarla denetlenebildiği bir programlama dili ve ispat asistanı.">Lean</dfn> ile yazıyor, ardından otonom ajanlar libsignal'in derlenmiş AArch64 makine kodu hakkında makinece denetlenen ispatlar yazıyor [3].

Yazarlar bunları, yaygın olarak kullanılan bir kriptografik uygulamanın değiştirilmemiş derlenmiş kodu için ilk güvenlik ispatları olarak tanımlıyor [3]. Makale, yaklaşık 15.000 satır insan tarafından denetlenmiş, Signal'e özgü spesifikasyon ve yaklaşık 15.000 satır yeniden kullanılabilir AArch64 semantiği üzerine kurulu yaklaşık 4,0 milyon satır Lean ispatı bildiriyor [3]. Bağımsız olarak yazılmış bir hata takımında spesifikasyon, tetiklenebilir 23 işlevsel hatanın 21'ini (%91) yakaladı [3]. Bunlar libsignal'de yeni bulunmuş açıklar değil, sonradan eklenmiş ya da yeniden sokulmuş hatalardı ve makale henüz hakem değerlendirmesinden geçmedi.

## Kimleri etkiliyor

- **TLS istemcisi yazan Go geliştiricileri.** Programları artık varsayılan olarak farklı anahtar payları sunuyor ve sunucuya bağlı olarak el sıkışma başına daha fazla CPU kullanabilir [1]. Eski davranışa tek bir ayarla dönülebiliyor.
- **Go modüllerini kullanan herkes.** Sağlama toplamı veritabanı doğrulaması artık ikinci bir imzayı, ML-DSA-44 imzasını da kapsıyor [1].
- **P-256 kullanan sertifika otoriteleri.** Go yazısına göre Chrome, Apple, Mozilla ve Microsoft 15 Mart 2027'ye kadar bunlara güvenmeyi bırakmayı planlıyor [1].
- **MTC'lerle ilgilenen web sitesi işletmecileri.** Magnolia test etmenin bir yolunu sunuyor, ama henüz tarayıcıların güvendiği sertifikaları sunmuyor [2].

## Açık sorular

- **Go'nun isteğe bağlı ayarları ne zaman varsayılan olacak?** Yazı bunların "şimdilik" değişmediğini söylüyor ve bir tarih vermiyor [1].
- **Sunucular kuantum sonrası anahtar değişimini ne kadar hızlı ekleyecek?** İstemcinin ek maliyeti, bunu zaten destekleyen sunuculara karşı en küçük [1].
- **Magnolia ne zaman kullanıma açılacak?** Genel kullanıma açılış tarihi yok ve henüz hiçbir tarayıcı ona güvenmiyor [2].
- **Geomys, Chrome'un programına başvuracak mı?** Duyuru yalnızca başvurmaya uygun olduğunu söylüyor [2].
- **libsignal ispatları incelemeye dayanacak mı?** Çalışma bir ön baskı ve hata rakamları gerçek dünyadaki açıklardan değil, test hatalarından geliyor [3].

## Kaynaklar

1. The Go Blog — Valsorda ve Patel, Go'nun kuantum sonrası ve P-256 değişiklikleri üzerine, 17 Aralık 2026: https://go.dev/blog/go-256ecc-pqc
2. Magnolia — Magnolia sertifika otoritesinin duyurusu, 17 Aralık 2026: https://blog.magnolia-ca.eu/hello/
3. arXiv 2612.26424 — "Formally Verifying Signal's Security at the Machine-Code Level", 16 Aralık 2026: https://arxiv.org/abs/2612.26424
