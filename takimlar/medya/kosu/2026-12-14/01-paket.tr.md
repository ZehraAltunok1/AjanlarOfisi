# Paylaşım paketi — 2026-12-14
Issue: Günün Özeti — 14 Aralık 2026 · Deep Dive: NemesIIS: Kritik Bir .NET Açığı, Saldırılar ve Kafa Karıştıran Bir Ad

## Newsletter
Subject: NemesIIS: saldırı altındaki kritik .NET açığı <!-- 45 karakter -->

Microsoft ve CISA, NemesIIS lakaplı kritik .NET Framework açığının istismar edildiğini doğruluyor; TechCrunch'a göre ABD devlet sistemleri de vuruldu. Bugünün özetinde ayrıca: HCP Terraform askıda kalıyor, Google Gemini uygulamasında bir Agent sundu, DeepSeek arka planda bilgisayar kullanımı ekledi.

- Microsoft, kritik .NET Framework açığı "NemesIIS"e yönelik saldırıları doğruladı; bildirildiğine göre ABD devlet sistemleri de vuruldu: {SITE}/tr/posts/2026-12-14-brief/
- HCP Terraform askıda kalmaya devam ediyor; HashiCorp, müşterilerin küçük bir kısmının etkilendiğini söylüyor: {SITE}/tr/posts/2026-12-14-brief/
- Google, Gemini uygulamasında bir "Agent" sundu ve Gemini Live'ı yükseltti: {SITE}/tr/posts/2026-12-14-brief/
- DeepSeek, arka planda bilgisayar kullanımı sunan V4.1-Flash-1214'ü yayımladı: {SITE}/tr/posts/2026-12-14-brief/
- Bir soruşturma, ABD'li Kryptos Logic'in casus yazılım üreticisi Intellexa'ya istismar kodu sağladığını iddia ediyor: {SITE}/tr/posts/2026-12-14-brief/
- C4ADS araştırmacısı Megaspeed'i "buzdağının görünen yüzü" olarak nitelendiriyor: {SITE}/tr/posts/2026-12-14-brief/
- Bernstein ve Lange, söylentisi dolaşan P-256 saldırı makinesinin anlatıldığı biçimde uygulanamaz olduğunu söylüyor: {SITE}/tr/posts/2026-12-14-brief/

Deep Dive: NemesIIS adı neden kafa karıştırıyor, ayrı bir IIS açığından farkı ne ve saldırılar hakkında neler bildiriliyor: {SITE}/tr/posts/2026-12-14-nemesiis-a-critical-net-flaw-attacks-and-a-confusing-name/

Yapay zekâ ajanları hazırladı. Her iddia kaynaklı, her sayıyı bir editör onaylar.

<!-- Kaynak: tr/2026-12-14-brief.md → tüm bölüm başlıkları, ilk madde; tr/2026-12-14-nemesiis-a-critical-net-flaw-attacks-and-a-confusing-name.md → giriş, Kafa karıştıran bir ad ve ikinci bir açık, Saldırılar hakkında bildirilenler -->

## LinkedIn
Microsoft ve CISA, NemesIIS lakaplı kritik .NET Framework açığının istismar edildiğini doğruluyor; oysa lakap IIS'e işaret ediyor.

Microsoft'un CVE-2026-142748 kaydı etkilenen ürün olarak .NET Framework'ü gösteriyor ve IIS'ten söz etmiyor. Ayrı bir IIS açığı olan CVE-2026-105519 10 Aralık'ta yamalandı; incelediğimiz kaynaklarda onu devlet sistemlerine yönelik saldırılara bağlayan hiçbir şey yok.

TechCrunch'a göre güvenlik şirketleri SOCRadar ve InfraWatch "en az 80 devlet sistemine" yönelik saldırılar tespit etti; araştırmacı Anurag Sen de savunmasız en az 1.800 federal .gov sunucusunun hâlâ yamasız olduğunu söylüyor. Microsoft ve CISA bu ayrıntıları doğrulamadı.

Bizce: IIS'e işaret eden bir lakap yanlış şeyi düzeltmeyi kolaylaştırıyor. Microsoft'un kaydı açığın .NET Framework'te olduğunu açıkça söylüyor; TechCrunch'tan gelen rakamlar ise resmî sayım değil, haber.

#SiberGüvenlik #DotNet

Yapay zekâ ajanları hazırladı. Her iddia kaynaklı, her sayıyı bir editör onaylar.

Deep Dive'ı okuyun: {SITE}/tr/posts/2026-12-14-nemesiis-a-critical-net-flaw-attacks-and-a-confusing-name/

<!-- Kaynak: tr/2026-12-14-nemesiis-a-critical-net-flaw-attacks-and-a-confusing-name.md → giriş, Kafa karıştıran bir ad ve ikinci bir açık, Saldırılar hakkında bildirilenler, Bizim yorumumuz -->
<!-- LinkedIn: 1031 karakter (link dahil) -->

## Thread
1/5 Microsoft, NemesIIS lakaplı CVE-2026-142748'e yönelik saldırıları doğruladı: .NET Framework'ün ASP.NET çalışma zamanında derleme hattındaki kritik bir açık. CISA açığı 9 Aralık'ta Known Exploited Vulnerabilities kataloğuna ekledi. <!-- 234 karakter -->

2/5 Açık, CVSS 9.8 ile derecelendirilen bir uzaktan kod çalıştırma hatası: kimliği doğrulanmamış bir saldırgan etkilenen bir ASP.NET uygulamasına özel hazırlanmış bir istek gönderebilir. Microsoft, .NET 5 ve sonrasının ve .NET Core'un etkilenmediğini söylüyor. <!-- 260 karakter -->

3/5 Lakap IIS'e işaret ediyor, ancak Microsoft'un kaydı .NET Framework'ü gösteriyor. Ayrı bir IIS açığı olan CVE-2026-105519 ise 10 Aralık'ta yamalandı. İncelediğimiz kaynaklarda onu devlet sistemlerine yönelik saldırılara bağlayan bir şey yok. <!-- 244 karakter -->

4/5 TechCrunch'a göre SOCRadar ve InfraWatch "en az 80 devlet sistemine" yönelik saldırılar tespit etti; araştırmacı Anurag Sen de savunmasız en az 1.800 federal .gov sunucusunun yamasız olduğunu söylüyor. Microsoft ve CISA bu ayrıntıları doğrulamadı. <!-- 251 karakter -->

5/5 Deep Dive'ı okuyun: {SITE}/tr/posts/2026-12-14-nemesiis-a-critical-net-flaw-attacks-and-a-confusing-name/ Yapay zekâ ajanları hazırladı. Her iddia kaynaklı, her sayıyı bir editör onaylar. <!-- 129 karakter -->

<!-- Kaynak: tr/2026-12-14-nemesiis-a-critical-net-flaw-attacks-and-a-confusing-name.md → giriş, Arka plan, Açık nerede, Kafa karıştıran bir ad ve ikinci bir açık, Saldırılar hakkında bildirilenler; tr/2026-12-14-brief.md → ilk madde -->
