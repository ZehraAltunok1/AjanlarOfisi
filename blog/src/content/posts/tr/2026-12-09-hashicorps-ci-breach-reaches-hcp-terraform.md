---
title: "HashiCorp'un CI İhlali HCP Terraform'a Uzandı"
type: article
date: 2026-12-09
status: published
publishedAt: 2026-12-09T12:00:00+03:00
lang: tr
tags: [security, cloud, supply-chain, developer-tools]
summary: "HashiCorp, yetkisiz erişim bulunca HCP Terraform'u askıya aldı. Şirketin doğruladıkları, araştırmacıların iddiaları ve kullanıcıların şimdi yapabilecekleri."
deck: "HashiCorp'un doğruladıkları, dışarıdaki araştırmacıların iddiaları ve soruşturma sürerken Terraform ve Vault kullanıcılarının yapabilecekleri"
readingMinutes: 5
motif: lock
---
HashiCorp, HCP Terraform'u askıya aldı. Şirket, HCSEC-2026-64 numaralı güvenlik bültenine 9 Aralık 16.13 UTC'de eklediği güncellemede, <dfn title="HashiCorp'un barındırılan Terraform hizmeti; eski adı Terraform Cloud.">HCP Terraform</dfn>'un arkasındaki ortamda yetkisiz erişim tespit ettiğini ve bunu sınırlamak için hizmeti askıya aldığını açıkladı [1]. HashiCorp, hizmetin yeniden açılmasıyla ilgili güncellemeler paylaşacağını söyledi [1].

Askıya alma, HashiCorp'un yazılım derleme hattında başlayan bir olayın son adımı ve tablo hâlâ değişiyor: bülten, 7 Aralık'taki ilk yayından bu yana iki kez güncellendi. Aşağıdaki her şey, 9 Aralık 16.13 UTC itibarıyla durumu anlatıyor.

## Nasıl başladı

HashiCorp, yazılımının derlenmesinde, imzalanmasında ve dağıtılmasında rol oynayan <dfn title="Sürekli entegrasyon: kodu derleyen ve test eden otomatik sistemler.">CI</dfn> sistemlerinde 5 Aralık'ta şüpheli etkinlik tespit ettiğini söylüyor [1]. Bülten ilk olarak 7 Aralık 18.51 UTC'de yayımlandı. Şirket o sırada önlem olarak yeni sürümleri kısıtladığını ve etkilenmiş olabilecek imzalama kimlik bilgilerini yenilemeyi planladığını söylemişti [1].

Aynı gün iki dış rapor, saldırının iddiaya göre nasıl işlediğini anlattı. Orca Security ile güvenlik şirketi Aikido'yu kaynak gösteren The Register, 5 Aralık'ta iki HashiCorp bot hesabının yaklaşık bir düzine depoya GitHub Actions iş akışları içeren kötü amaçlı dallar göndermek için kullanıldığını söyledi; Orca bu sayının en az 12 olduğunu belirtti [2][3]. Her iki rapora göre iş akışları gizli bilgileri herkese açık iş günlüklerine yazdırmadan önce kodluyordu; bildirildiğine göre bu sayede GitHub'ın <dfn title="GitHub'ın iş günlüklerindeki gizli bilgileri otomatik olarak gizlemesi.">gizli bilgi maskeleme (secret masking)</dfn> özelliğinden kaçabildiler [2][3].

Aikido'yu kaynak gösteren The Register, Vault, Packer, geliştirici portalı ve AWS, Google Cloud ve Azure sağlayıcıları dahil en az altı depodan kimlik bilgilerinin alındığını bildirdi [3]. Araştırmacıların çalındığını söylediği öğeler arasında sürüm imzalama anahtarları, Signore kimlik bilgileri, bir Artifactory token'ı, bir Terraform Registry token'ı, GitHub token'ları ve bir Vercel API token'ı var [2][3]. Her iki rapor ayrıca varsayılan ya da sürüm dallarında kötü amaçlı kod bulunmadığını ve HashiCorp'un dahili CI Vault'una ulaşma girişimlerinin başarısız olduğunu söylüyor [2][3]. İkisi de yayımlandığında HashiCorp'tan bir yorum almış değildi ve HashiCorp, araştırmacıların çalınan kimlik bilgileri listesini doğrulamadı.

## HashiCorp'un doğruladıkları

HashiCorp'un 8 Aralık 21.49 UTC'deki ikinci güncellemesi imzalamaya odaklandı. Şirket, "Signore1" imzalama anahtarına ilişkin incelemesinin tamamlandığını ve anahtarın ele geçirildiğine ya da dışarı sızdırıldığına dair bir kanıt bulunmadığını söyledi [1]. Ayrıca 4 Aralık ile 8 Aralık arasında yetkisiz başarılı bir sürüm imzalaması olmadığını ve Vault ikili dosyalarının bütünlük kontrollerinden geçtiğini belirtti [1]. Şirket, bu kontrollerin tamamlanmasının genel soruşturmanın bittiği "anlamına gelmediğini" eklemeye özen gösterdi [1].

Burada iki anlatım farklı yönlere gidiyor. Araştırmacılar, sürüm imzalama anahtarlarının çalınan öğeler arasında olduğunu bildiriyor [2][3]. HashiCorp ise Signore1 anahtarının ele geçirildiğine dair bir kanıt bulmadığını söylüyor [1]. Kamuya açık kaynaklar bu ifadeleri bağdaştırmıyor, biz de burada bunu denemiyoruz; ikisi de kaynaklarıyla birlikte veriliyor.

Ürünlerin kendisine gelince, HashiCorp'un bülteni kendi sunucularında çalıştırılan (self-managed) Vault, Terraform, Packer, Boundary, Consul ve Nomad'ın etkilenmediğini söylüyor [1]. Bültene göre releases.hashicorp.com ve IBM Passport Advantage'daki sürümlerin orijinal olduğu doğrulandı; AWS, Azure ve GCP sağlayıcıları dahil HashiCorp'un bakımını yaptığı sağlayıcılar ile Vault eklentileri de doğrulandı [1]. Üçüncü tarafların yaptığı sağlayıcılar bu incelemenin kapsamı dışında [1].

9 Aralık'taki üçüncü güncelleme, HCP Terraform ortamında yetkisiz erişimin keşfedilmesi ve ardından gelen askıya almayla odağı imzalamadan barındırılan hizmete kaydırdı [1].

## Kimleri etkiliyor

En doğrudan etki, HashiCorp hizmeti yeniden açana kadar hizmeti askıda kalan HCP Terraform müşterilerine düşüyor [1]. HashiCorp, müşterilerin ya da verilerinin etkilendiğini belirlerse onları bilgilendireceğini söylüyor; şimdiye kadar böyle bir etki bildirmedi ve soruşturma sürüyor [1].

Bültene göre HashiCorp'un kendi sunucularında çalıştırılan ürünlerini kullanan ekipler etkilenmiyor [1]. Yine de bülten müşterilerden birkaç adım atmalarını istiyor [1]:

- Günlüklerini gözden geçirmeleri.
- Bağımlılıkları Terraform'un <dfn title="Terraform'un sağlayıcı sürümlerini sabitleyen ve bunlar için sağlama toplamlarını kaydeden kilit dosyası.">bağımlılık kilit dosyası (dependency lock file)</dfn> ile sabitlemeleri; Orca bu dosyanın adını `.terraform.lock.hcl` olarak veriyor ve sağlama toplamlarını (checksum) kaydettiğini belirtiyor [2].
- Sağlayıcıları yalnızca Terraform Registry gibi resmî kanallardan almaları.
- Otomatik yükseltmelerden geçici olarak kaçınmaları.

HashiCorp yalnızca kendi sağlayıcılarını doğruladığı için üçüncü taraf sağlayıcıların kullanıcıları bu incelemeye güvenemez [1].

## Bizim yorumumuz

Şimdiye kadar kamuoyunun bildiklerinin çoğu, tam olarak örtüşmeyen iki yerden geliyor: HashiCorp'un kendi bülteni ve dışarıdaki araştırmacılar. Bülten, HashiCorp'un neleri kontrol ettiğine dair yetkili kayıt; ancak soruşturma ilerledikçe revize edildi ve 9 Aralık güncellemesi kapsamın hâlâ genişleyebileceğini gösteriyor. HCP Terraform'a ya da HashiCorp sağlayıcılarına dayanan okurlar her güncellemeyi kesin bir hüküm değil, anlık bir görüntü olarak ele almalı.

## Açık sorular

- **Saldırganlar HCP Terraform'a nasıl ulaştı?** 9 Aralık güncellemesi bu ortamda yetkisiz erişim olduğunu bildiriyor, ancak burada atıf yapılan metinde bunun nasıl olduğunu açıklamıyor [1].
- **HCP Terraform ne zaman geri dönecek?** HashiCorp, hizmetin yeniden açılmasıyla ilgili güncellemeler paylaşacağını söyledi [1].
- **Gerçekte hangi kimlik bilgileri alındı?** Araştırmacıların listesi HashiCorp tarafından doğrulanmadı ve sürüm imzalama anahtarlarına ilişkin iddiaları HashiCorp'un Signore1 bulgusuyla pek bağdaşmıyor [1][2][3].
- **Müşteri verileri etkilendi mi?** HashiCorp şimdiye kadar bir etki bildirmedi ve herhangi bir etki bulursa müşterileri bilgilendireceğini söylüyor [1].

## Kaynaklar

1. HashiCorp, güvenlik bülteni HCSEC-2026-64 (9 Aralık 2026'da güncellendi) — https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-9-2026/78844
2. Orca Security, HashiCorp GitHub ihlali üzerine blog yazısı (7 Aralık 2026) — https://orca.security/resources/blog/hashicorp-github-breach-reportedly-exposes-production-signing-keys-threatening-terraform-and-vault-supply-chain/
3. The Register, Aikido'yu kaynak gösteren HashiCorp CI ihlali haberi (7 Aralık 2026) — https://www.theregister.com/a/5314969
