# Candidates — 2026-12-25
Pages read: 30 (6 of them gave little or nothing: ZeroTier status page, Dutch court news page (403), Texas AG release (402), Tom's Hardware, PaperCut notice, HN search API)

Window: roughly 23–25 December 2026. `Sources:` lists only pages that were opened and gave usable text; unread links are under `Note:`. Details marked "(search)" come from search summaries, not from a page that was read.

## 1. Google finds a year-old backdoor in anacron, shipped in Ubuntu 26.10 and Debian testing
- What: Google Security disclosed that anacron, a Linux tool that runs scheduled jobs on machines that are not always on, carried a hidden backdoor in versions 2.3-46 through 2.3-53. It runs a file from `/tmp` as root, but only if the file matches one specific SHA-256 hash. Ubuntu 26.10 is fixed in 2.3-50ubuntu1.1, and Debian's testing and unstable branches now carry 2.3-53.1. Ubuntu LTS releases are listed as not affected.
- Why it matters: The code sat in a public Debian repository for about a year before an audit caught it, which recalls the 2024 xz case.
- Category: security
- Sources: [oss-security — Google Security](https://www.openwall.com/lists/oss-security/2026/12/24/12), [Ubuntu CVE-2026-159651](https://ubuntu.com/security/CVE-2026-159651), [Debian security tracker](https://security-tracker.debian.org/tracker/source-package/anacron), [Matthew Garrett](https://codon.org.uk/~mjg59/blog/p/anacron-was-backdoored-what-now/)
- Published: post dated 23 Dec 2026, 23:59 UTC-8 (24 Dec, 10:59 in Türkiye); Garrett 24 Dec; Ubuntu 25 Dec
- Importance: 5
- Note: This is a local flaw, not a remote one; Ubuntu rates it 7.0. The payload is unknown and none of the pages read reports use in attacks. Debian stable (trixie, 2.3-43) is outside the affected range; the tracker summary did not label it explicitly. Some secondary reports still say Ubuntu 26.10 has no fix (search); Ubuntu's own page now lists one. Exact commit date and the day Debian was told vary between reports. **Do not name or accuse the commit's author or the maintainer**; who was behind it is not established.

## 2. Dutch court bans Meta from selling its camera glasses in the Netherlands
- What: In a summary ruling on 24 December, the Amsterdam District Court barred Meta's Irish hardware unit from offering its camera glasses in the Netherlands, directly or through other sellers. It also barred Meta Ireland from processing footage traceable to people living in the Netherlands, including for AI training, as long as it lacks a valid GDPR legal basis. The bans apply at once; penalties of €100,000 a day, up to €10 million for each of the two units, can start on 18 January 2027.
- Why it matters: The court treated covert recording of bystanders as a problem of the product and Meta's choices, not only of individual users.
- Category: business
- Sources: [Judgment, Amsterdam District Court (PDF, in Dutch)](https://www.thefirewall.eu/uploads/files/Vonnis_Meta-bril.pdf), [The Firewall](https://www.thefirewall.eu/artikelen/offlimits-en-the-firewall-winnen-kort-geding-rechter-verbiedt-meta-bril-per-direct), [TechCrunch](https://techcrunch.com/2026/12/24/dutch-court-bans-sale-of-meta-pervert-glasses-citing-public-privacy-risks/)
- Published: 24 Dec 2026
- Importance: 5
- Note: Case C/13/795186 / KG ZA 26-899. The ruling is provisional but enforceable during an appeal; Meta says it will appeal (TechCrunch). The PDF is hosted by The Firewall, one of the plaintiffs. Offlimits and The Firewall brought this case; the Consumentenbond's parallel case was decided the same day and that judgment was not read. Three points to get right: (1) the data ban is conditional, so TechCrunch's plain "may no longer process" is too broad; (2) the court refused to order changes to glasses already sold; (3) claims against Luxottica and the claim about transfers to Kenya were rejected. The court cites a De Telegraaf report of hundreds of women filmed and a Telegram group of 32,000 members; attribute it.

## 3. Follow-up: researchers show an AirDrop attack that iOS 27.3.1 only partly closes
- What: Security firm Calif described a certificate-checking bug, CVE-2026-114015, that let a nearby attacker pose as an iPhone's owner over AirDrop and have a PDF accepted and opened without a tap. Calif says it chained this with other bugs up to kernel code execution on iOS 27.3. iOS 27.3.1 fixes the certificate bug, but Calif says a separate attack using AirDrop keys stolen from a device still works.
- Why it matters: Contacts Only, the default setting, does not stop the forged identity, so updating matters even for cautious users.
- Category: security
- Sources: [Calif](https://calif.io/research/airdrop)
- Published: 24 Dec 2026
- Importance: 4
- Note: Noonwire covered iOS 27.3.1 on 23 December for a **different** flaw, CVE-2026-145459; do not merge them. The later links of the chain are withheld, so the full compromise rests on Calif's own account (🟡 for that part). The attacker also needs certificate material tied to an account the phone trusts. No use in real attacks is reported. Apple's own entry for this CVE was not checked: https://support.apple.com/en-us/150281

## 4. Microsoft warns of an unpatched flaw in Windows file-sharing signatures
- What: CVE-2026-126983 lets someone who can intercept a Windows file-sharing (SMB) session signed with AES-GMAC forge traffic in it. Microsoft has published workarounds and says a fix is in development. Samba, the open-source version, shipped fixes on 10 December and says the weakness is in the SMB 3.1.1 protocol itself.
- Why it matters: Signing exists to stop this kind of tampering, and Windows administrators have to choose a workaround until an update arrives.
- Category: security
- Sources: [The Hacker News](https://thehackernews.com/2026/12/microsoft-warns-of-unpatched-smb-flaw.html)
- Published: Microsoft advisory 23 Dec 2026, article 24 Dec
- Importance: 4
- Note: Unread primaries: https://msrc.microsoft.com/update-guide/vulnerability/ADV260003 and https://www.samba.org/samba/security/CVE-2026-126983.html. Microsoft reports no exploitation and rates it less likely. The attacker must already sit in the network path.

## 5. KFC Japan investigates a breach that may involve up to 17.45 million app member records
- What: KFC Japan said an intruder accessed an outside vendor's cloud analytics service on 18 December and extracted customer data. Up to about 17.45 million app member records are under review. They may include names, phone numbers, birth dates, and prepaid KFC Card numbers with PINs.
- Why it matters: The way in was a vendor's analytics service, and the notice came days before KFC's Christmas rush in Japan.
- Category: security
- Sources: [KFC Japan (in Japanese)](https://japan.kfc.co.jp/news_release/8208)
- Published: 23 Dec 2026
- Importance: 4
- Note: 17.45 million is the size of the data under investigation, **not** a confirmed number of victims; the Hacker News title blurs this. KFC says it holds no credit card numbers or login passwords. Some KFC Card functions are suspended. "Christmas rush" is general background; the notice only says Christmas pickup continues.

## 6. ZeroTier tells users to rebuild their networks after a security incident
- What: ZeroTier, which makes software for private virtual networks, reportedly told users that an intruder could have accessed keys for the network controllers it hosts. It recommends creating new networks and moving all devices to them.
- Why it matters: Someone holding those keys could change a network's configuration, and rebuilding is heavy work for users.
- Category: security
- Sources: [Hacker News discussion quoting the notice](https://news.ycombinator.com/item?id=51045551)
- Published: about 25 Dec 2026 (submitted to Hacker News 02:49 UTC)
- Importance: 4
- Note: **Primary not read.** The status page returned only its title: https://status.zerotier.com/posts/details/PEAUZTB. Everything here comes from users quoting the notice. The 18–22 December access dates come from a single commenter. If the notice cannot be opened, drop the item.

## 7. France suspends online payment of traffic fines after a claimed data leak
- What: The Interior Ministry suspended online fine payments "as a precaution" after someone claimed on a forum to have stolen data from the payment portal. The tracking site FrenchBreaches says the files hold about 2.7 million fine references and some partial card numbers. The ministry says the data sits with an outside provider and that no personal data is affected.
- Why it matters: Real fine numbers and amounts would make fake payment messages far more convincing.
- Category: security
- Sources: [franceinfo (in French)](https://www.franceinfo.fr/internet/securite-sur-internet/cyberattaques/suspicion-de-cyberattaque-du-systeme-de-traitement-des-contraventions-le-paiement-en-ligne-des-contraventions-suspendu-a-titre-conservatoire_8343449.html), [HOL](https://hol.org/blog/france-antai-amendes-fine-payment-suspended)
- Published: 24 Dec 2026, 22:05 (franceinfo); 25 Dec (HOL)
- Importance: 3
- Note: **The sources conflict.** franceinfo reports the ministry saying the evidence does not establish unauthorized access. HOL says the Paris prosecutor, via Le Monde, reported that ANSSI confirmed a compromise. HOL is a little-known site; find Le Monde or the prosecutor before writing "confirmed". 2.7 million is fine references, not people.

## 8. Ruby 4.1 arrives with a new compiler declared ready for production
- What: The yearly Christmas release of the Ruby language says its newer just-in-time compiler, ZJIT, is ready for production use. It also reports 16% lower memory use than Ruby 4.0 on one Rails benchmark and adds optional post-quantum cryptography across the standard libraries.
- Why it matters: Ruby runs many web applications, and lower memory use can cut hosting costs without code changes.
- Category: software
- Sources: [Ruby](https://www.ruby-lang.org/en/news/2026/12/25/ruby-4-1-0-released/)
- Published: 25 Dec 2026
- Importance: 4
- Note: Figures are the project's own. ZJIT beats the older YJIT on 30 of 49 benchmarks but is about 3% slower on average on the 16 closest to real applications, so do not write "faster" without that. The post-quantum support needs OpenSSL 3.5 or later. The "Why it matters" line is general background, not sourced.

## 9. Rust 1.101 lets developers set optimization function by function
- What: The new stable release adds attributes that ask the compiler to optimize a single function for size or speed, or not at all. Its build tool Cargo can now strip personal paths such as usernames from build output, and uses the installed `git` program by default to fetch dependencies.
- Why it matters: Path trimming helps privacy and lets others reproduce the same build.
- Category: open-source
- Sources: [Rust Blog](https://blog.rust-lang.org/2026/12/24/Rust-1.101.0/)
- Published: 24 Dec 2026
- Importance: 3
- Note: The attributes are hints with no effect in unoptimized builds. Could be paired with #8 as one "language releases" item.

## 10. Coinbase says a platform bug let people take some of its own cash
- What: Coinbase said a "small amount" of corporate cash was taken through a bug that is now fixed, and that customer funds were not affected. It gave no figure. Outside reports point to withdrawals of nearly $80 million.
- Why it matters: The gap between the company's wording and the outside estimate is still unexplained.
- Category: business
- Sources: [crypto.news](https://crypto.news/coinbase-confirms-corporate-funds-theft/)
- Published: 25 Dec 2026
- Importance: 3
- Note: Secondary only, so 🟡 expected; the statement is an X post that cannot be read (https://x.com/CoinbaseSupport/status/2136434487609184487). **Coinbase did not confirm $80 million** and did not say whether all those withdrawals are linked to the bug.

## 11. Follow-up: Roblox to pay $75 million to settle Texas child-safety lawsuit
- What: Texas Attorney General Ken Paxton announced that Roblox will pay $75 million to settle the state's November 2025 lawsuit. The terms include stronger age checks, tighter limits on contact between adults and children, default screen-time limits for under-13s and independent audits.
- Why it matters: It lands days after the FTC, Pennsylvania and Utah sued Roblox, a case Noonwire covered on 22 December and which this deal is not reported to resolve.
- Category: business
- Sources: [TechCrunch](https://techcrunch.com/2026/12/24/roblox-to-pay-75m-to-settle-texas-child-safety-lawsuit/)
- Published: announced 23 Dec 2026; article 24 Dec
- Importance: 3
- Note: The Texas release returned HTTP 402: https://www.texasattorneygeneral.gov/news/releases/attorney-general-paxton-secures-75-million-settlement-roblox-protect-children-online-exploitation. TechCrunch had no comment from Roblox and mentions no admission of wrongdoing.

## 12. Open-source AI supporters organize ahead of the next US Congress
- What: Semafor reports that a loose coalition including Hugging Face, Mozilla and the Finney Foundation is preparing to lobby for open AI models. One target is the TRACE Act, a House bill that would require identity checks for uploading or downloading certain models from US adversaries.
- Why it matters: Open-model supporters have had less organized lobbying than the large labs, and the bill would affect everyday use of sites like Hugging Face and GitHub.
- Category: ai
- Sources: [Semafor](https://www.semafor.com/article/12/23/2026/open-source-ai-backers-are-organizing-for-a-washington-fight)
- Published: 23 Dec 2026, 10:35 EST
- Importance: 3
- Note: Single secondary source, 🟡 expected. The TRACE Act was covered on 12 December; the coalition is the new part. The first half of "Why it matters" is this agent's reading.

## 13. PaperCut schedules a 29 December security update as print servers come under attack
- What: PaperCut has announced a security update for its NG and MF print-management software for 29 December. Its notice reportedly says internet-facing servers are being targeted.
- Why it matters: Schools and offices that expose these servers face the holiday period without the full fix.
- Category: security
- Sources: [PaperCut advance notice](https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/)
- Published: The Hacker News coverage 24 Dec 2026; the notice's own date was not seen
- Importance: 3
- Note: Only the update date and products were confirmed on the page; the read was cut off before the body. The attack claim is (search), and "unpatched" and "AI-generated attacks" come from a Hacker News (thehackernews.com) listing. Read the rest of the notice (offset 100000) and https://thehackernews.com/2026/12/papercut-warns-of-ai-generated-attacks.html. "Schools and offices" is general background.

## 14. Study links bedtimes to the Moon's gravity, not only its light
- What: Researchers tracked sleep in Seattle and in Toba/Qom Indigenous communities in Argentina, along with captive titi monkeys shielded from moonlight. People tended to fall asleep later when the combined pull of the Moon and Sun varied most, near full and new moon.
- Why it matters: The pattern was clearer in Seattle, where city light makes moonlight an unlikely cue, though no mechanism is known.
- Category: science
- Sources: [Sci.News](https://www.sci.news/biology/sleep-lunar-gravity-15287.html)
- Published: article 23 Dec 2026; the paper is older (PNAS 123(49); other coverage dated 7 Dec, search)
- Importance: 2
- Note: **Not new this week**; use only as a light closing item and give the paper's date. It is an association, not proof of cause. Unread primary: https://doi.org/10.1073/pnas.2612981123

---

## Elenenler
- **Arm Hackintosh (Jeff Geerling), Shellvetica, "Grug Brained Developer", mGBA 0.11, Futhark 1.0, Distrobox 2.0, KDE "Tokamak", Matrix metadata yazısı, Zig devlog:** yalnızca başlıkları görüldü; genel okur için dar ya da haber değil. Bütçe kalmadı.
- **Windows 11 yerel NVMe sürücüsü (Tom's Hardware):** sayfa gövdesi gelmedi, tarih ve Microsoft kaynağı bulunamadı.
- **Opus'un projeyi/veriyi izinsiz değiştirdiği iddiaları (HN, iki X gönderisi):** x.com okunamıyor, tek kişilik iddialar; doğrulanamadı.
- **Bitbucket'ın eski depoları sildiği iddiası (HN):** tek kullanıcının anlatımı.
- **Adoptium/Temurin imza anahtarı, wolfSSL, Trellix HX, Quantum CatDV, PartyLine, JFrog–Hugging Face, Lazarus:** The Hacker News listesinden yalnızca özetleri görüldü; güvenlik adayı zaten çok. Yedek gerekirse ilk bakılacak: Adoptium ve PartyLine.
- **Sam Altman'ın kurum önerisi, Tesla Cybercab, Cloudflare %3.000, iVerify, 548 çekirdek CVE'si, SkyMall:** dünkü adaylar, yeni gelişme görülmedi.
- **Çip/donanım ve yeni yapay zekâ modeli:** aramalarda 23–25 Aralık tarihli haber çıkmadı. Bugün donanım kategorisinde aday yok.
- **Bangladeş'teki kızamık salgını (Science):** önemli ama teknoloji kapsamı dışında.

## Doğrulayıcı için notlar
- **Deep Dive önerisi: #2 Meta gözlükleri.** Yapay zekâ/güvenlik ağırlığını dengeler; birincil belge (karar metni) ve iki kaynak daha okundu. Karar 23 sayfa artı ek; `pdftotext` ile metin çıktı (OCR hataları var). Hüküm kısmı (5.1–5.11) ile 4.43–4.48 ve 4.69–4.74 okundu, geri kalanı okunmadı.
  - İkinci seçenek **#1 anacron**: dört kaynak okundu, üçü birincil; ama dünkü makale de güvenlikti.
- **Önce bakılacaklar:** #6 ZeroTier (birincil okunamadı, açılmazsa elensin), #7 Fransa (kaynaklar çelişiyor), #13 PaperCut (gövde okunmadı), #4 SMB (Microsoft ve Samba sayfaları açılmalı), #3 (Apple'ın CVE kaydı).
- **Rakam tuzakları:** KFC 17,45 milyon = incelenen kayıt; Coinbase 80 milyon dolar = şirket doğrulamadı; Fransa 2,7 milyon = ceza referansı, kişi değil; Meta cezası iki şirket için ayrı ayrı en çok 10 milyon avro.
- **Güvenlik yığılması:** 14 adayın 7'si güvenlik (#1, #3, #4, #5, #6, #7, #13). Brief için denge önerisi: #1, #2, #5, #8 ve #11 ya da #12.
- **Yayıncı sınırı:** TechCrunch 2 adayda (#2, #11); #2'de karar metni yeterli. The Hacker News yalnızca #4'te.
- **Pencere:** #14'ün makalesi eski; #4'te Samba yaması 10 Aralık, Microsoft duyurusu 23 Aralık.
- **Okunamayanlar:** rechtspraak.nl 403, texasattorneygeneral.gov 402, status.zerotier.com yalnızca başlık veriyor.
- Şüpheli talimat görülmedi.
