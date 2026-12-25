# Verified — 2026-12-25

Input: `01-haberler.md` as on disk (14 candidates, written 18:09:55). Numbers below are **this file's own order**, not 01's.
Note for the editor: the coordinator's hand-off notes referred to a 15-candidate list (Helium, OpenAI items, different numbering). That version is not on disk; `olaylar.jsonl` holds two `haber-avcisi` `bitti` lines (15 aday / 14 aday). Only the 14-candidate file was checked. Helium and the OpenAI item were **not** verified and must not be used.

Publisher limit: TechCrunch is linked in #2 (not needed; judgment is enough) and #9 → max 2, OK. The Hacker News (thehackernews.com) only as secondary in #4. Single-publisher 🟡 items: #10 (crypto.news), #12 (Semafor), #13 (franceinfo).

## Deep Dive candidate
Dutch court bans Meta's camera glasses (#2) — The full judgment was read in Dutch (dispositive part 5.1–5.11 plus the reasoning on sold glasses, Kenya and Luxottica), so every order, date and penalty can be quoted from the primary text. It also balances a security-heavy day with a privacy/regulation story.
- Sources (3, 2 primary): [1] Judgment PDF, Rechtbank Amsterdam, C/13/795186 / KG ZA 26-899 (primary) · [2] The Firewall article (plaintiff's own account, primary for its side) · [3] TechCrunch (secondary; only for "Meta says it will appeal").
- Dates only (no "weekend/same day"): ruling 24 Dec 2026; hearing 26 Nov 2026; summons 23 Oct 2026; written confirmation due by 17 Jan 2027; penalties from 18 Jan 2027.
- Key terms, sourced: *kort geding* = summary (interim) proceedings, a fast provisional ruling [1]; *uitvoerbaar bij voorraad* = provisionally enforceable, applies even if appealed [1, 5.10]; *dwangsom* = a court-ordered penalty per day of non-compliance [1, 5.3/5.6].
- rechtspraak.nl: no published ECLI/press page for this ruling was found; the "2027" dates are the 17/18 January 2027 deadlines inside the judgment, not the ruling date.
- Second choice: #1 anacron (3 primary sources), but 24 Dec Deep Dive was also security.

## Verified items (by importance)

### 1. Google finds a backdoor in anacron that reached Ubuntu 26.10 and Debian testing ✅
- Claim: Google Security disclosed a backdoor in anacron versions 2.3-46 through 2.3-53. If a 4 KB file named `/tmp/anacron-XXXXXXX` matches one embedded SHA-256 hash, its contents run as root. Ubuntu 26.10 fixed in 2.3-50ubuntu1.1; Debian testing (forky) and unstable (sid) carry 2.3-53.1. Ubuntu LTS releases (14.04–26.04) not affected.
- Checked against: [oss-security — Google Security](https://www.openwall.com/lists/oss-security/2026/12/24/12), [Ubuntu CVE-2026-159651](https://ubuntu.com/security/CVE-2026-159651), [Debian security tracker CVE-2026-159651](https://security-tracker.debian.org/tracker/CVE-2026-159651), [Matthew Garrett](https://codon.org.uk/~mjg59/blog/p/anacron-was-backdoored-what-now/)
- Numbers: CVSS 3.1 7.0, Ubuntu priority High — Ubuntu page; published 25 Dec 2026 — Ubuntu page; affected range 2.3-46 to 2.3-53 — oss-security, Ubuntu, Debian.
- Notes:
  - **There IS a CVE** (CVE-2026-159651), listed by both Ubuntu and Debian's tracker. The oss-security post itself names none. No DSA/DLA listed by Debian.
  - Debian's own record: tracker notes say the backdoored code was introduced in `debian/2.3-46` (commit 2ae4c00) and fixed by commit 1a02eb9. salsa.debian.org returned 503, so **commit date not verified**. "Since Dec 2025" appears only in the email subject; Garrett says "about a year". Write "about a year" or "since version 2.3-46", not a date.
  - Versions are **Debian package versions**, not upstream releases; the Ubuntu text calls 2.3-53.1 "upstream" — do not repeat that.
  - Debian stable: trixie 2.3-43 and bookworm 2.3-36 are below the range; tracker notes say "not affected" (one table oddly says "fixed"). Write "Debian stable is outside the affected range".
  - oss-security message dated 23 Dec 2026 (US time); Google told security@debian.org on 23 Dec 2026.
  - Payload unknown (researchers suspect a stager); no exploitation reported; local privilege escalation, not remote (Ubuntu, Garrett).
  - xz comparison is Garrett's: he says it differs (no social-engineering campaign, code in git itself, no performance impact). Do not write "like xz" without his contrast.
  - Do not name the commit author or maintainer.

### 2. Dutch court bans Meta's camera glasses from sale in the Netherlands ✅
- Claim: In summary proceedings on 24 Dec 2026, the Amsterdam District Court barred Meta Platforms Technologies Ireland Ltd ("MPT Ltd") from offering the Meta glasses to the public in the Netherlands, directly or via third parties, with immediate effect (5.1). It barred Meta Platforms Ireland Ltd from processing footage/audio recorded with the glasses that is traceable to people living in the Netherlands, including for training an AI model, **as long as there is no valid legal basis under GDPR Art. 6 or 9** (5.4).
- Checked against: [Judgment, Rechtbank Amsterdam (PDF, Dutch)](https://www.thefirewall.eu/uploads/files/Vonnis_Meta-bril.pdf), [The Firewall](https://www.thefirewall.eu/artikelen/offlimits-en-the-firewall-winnen-kort-geding-rechter-verbiedt-meta-bril-per-direct), [TechCrunch](https://techcrunch.com/2026/12/24/dutch-court-bans-sale-of-meta-pervert-glasses-citing-public-privacy-risks/)
- Numbers: €100,000 per day (or part of a day) of non-compliance, up to €10,000,000 — **separately for MPT Ltd (5.3) and for Meta Ireland (5.6)**, from 18 Jan 2027 — judgment. Written confirmation of compliance due by 17 Jan 2027 (5.2, 5.5). Case C/13/795186 / KG ZA 26-899.
- Notes:
  - Provisionally enforceable (5.10); Meta says it will appeal — TechCrunch only (🟡 part, "according to TechCrunch").
  - Rejected: ordering changes to already-sold glasses (4.48); the Kenya-transfer claim (vordering IV); all claims against Luxottica (4.72). Plaintiffs pay Luxottica's costs (5.8).
  - The Firewall article says the data-ban penalty has "no maximum" — **wrong**; the judgment caps it at €10 million (5.6). Use the judgment.
  - "The bans apply at once" is right, but penalties only accrue from 18 Jan 2027.
  - De Telegraaf (19 Aug 2026) report of hundreds of women filmed, video shared in a Telegram group of 32,000: cited by the court; attribute to De Telegraaf via the court.
  - Plaintiffs: Stichting Offlimits and Stichting The Firewall. The Consumentenbond's parallel case (C/13/795193 / KG ZA 26-901) was decided the same day; that judgment was not read — do not describe its outcome.
  - The PDF is hosted by a plaintiff; no rechtspraak.nl copy found.

### 3. Follow-up: AirDrop impersonation bug fixed in iOS 27.3.1, but a stolen-key route remains ✅
- Claim: Apple's iOS 27.3.1 security page lists CVE-2026-114015 (boringssl, certificate validation). Calif says this bug let a nearby attacker pose as a trusted account over AirDrop so a PDF was accepted and opened without a tap, even under "Contacts Only" (the default). Calif says a separate attack using AirDrop keys extracted from a compromised device still works after 27.3.1.
- Checked against: [Apple — iOS 27.3.1 security content](https://support.apple.com/en-us/150281), [Calif](https://calif.io/research/airdrop)
- Numbers: chain of 5 links; first 2 published, last 3 (PDF viewer exploit, sandbox escape, kernel exploit) withheld — Calif. Stolen validation record stays valid 30 days — Calif. iOS 27.3.1 released 21 Dec 2026 — Apple.
- Notes:
  - **CVE-2026-114015 is on the Apple page** alongside CVE-2026-145459 (covered 23 Dec) and CVE-2026-145443 (WebKit). Same update, different CVE — do not merge with the 23 Dec item.
  - Apple's wording is generic ("attacker in a privileged network position may be able to intercept network traffic"); it does not mention AirDrop. Apple credits **Substrate and OpenAI Codex Security** (with Anthropic Research names), **not Calif**. So the AirDrop framing and the kernel chain are Calif's own account: write "Calif says".
  - Full kernel compromise rests only on Calif (withheld parts) → treat that part as 🟡 in wording.
  - Prerequisites: physically nearby, plus certificate/validation record of an account the phone trusts. Stolen-key route needs code execution in `sharingd` on one of the victim's devices. Mitigation per Calif: AirDrop "Receiving Off".
  - No in-the-wild use reported.
  - Credits mention Anthropic Research (maker of the model these agents run on) — see 2026-12-23 kural önerisi.

### 4. Microsoft warns of an unpatched flaw in Windows SMB signing ✅
- Claim: Microsoft advisory ADV260003 (23 Dec 2026) covers CVE-2026-126983: nonce reuse in SMB 3.1.1 AES-GMAC signing lets an attacker who can intercept a session forge signed SMB traffic. Microsoft "is developing a security update" and lists three workarounds. Samba fixed it earlier and says the session-bind nonce reuse is in the protocol as specified, so Windows is affected too.
- Checked against: [MSRC ADV260003](https://msrc.microsoft.com/update-guide/vulnerability/ADV260003) (read via api.msrc.microsoft.com), [Samba advisory](https://www.samba.org/samba/security/CVE-2026-126983.html), [The Hacker News](https://thehackernews.com/2026/12/microsoft-warns-of-unpatched-smb-flaw.html)
- Numbers: CVSS 7.4 (Microsoft, Important, Spoofing); CVSS 8.1 (Samba, includes availability) — respective advisories. Samba fixed versions 4.25.3, 4.24.10, 4.23.14; affected since 4.15.0 — Samba.
- Notes:
  - Microsoft: not exploited, publicly disclosed, "Exploitation Less Likely". Attacker must already be in the network path (man-in-the-middle) and the session must have negotiated AES-GMAC; multichannel/session-bind scenario.
  - Workarounds: require SMB encryption; remove AES-GMAC from SigningAlgorithmOrder (reboot); disable SMB Multichannel. SMB over RDMA: encryption option only.
  - **Samba release date 10 Dec 2026 is from The Hacker News only**; the Samba page shows no date. Write "earlier this month" or attribute the date.
  - Affected Windows versions (Win 11 23H2–26H2, Server 2022/2025) — The Hacker News only.

### 5. KFC Japan investigates a breach covering up to 17.45 million app member records ✅
- Claim: KFC Japan said a third party accessed an outside vendor's cloud data-analytics service on 18 Dec 2026 and extracted customer data; it learned of it on 19 Dec. Data of up to about 17.45 million app members is under investigation.
- Checked against: [KFC Japan notice (Japanese)](https://japan.kfc.co.jp/news_release/8208)
- Numbers: "up to about 17.45 million people" (最大約1,745万人分) — **upper bound of the scope under review; the notice says it is not a confirmed number of affected people**. Notice dated 23 Dec 2026.
- Notes:
  - Possibly involved: member number, name (katakana, partly kanji), phone number, date of birth, email (some), KFC Card (prepaid) number and PIN, linked Ponta / V member IDs (some). Employee data may also be involved.
  - Not involved: credit card numbers (not held), login passwords (not stored; email-based login).
  - Some KFC Card functions suspended. The notice only says Christmas orders and pickup continue; "Christmas rush" is background, not from the notice — leave it out or keep it generic.

### 6. PaperCut schedules a 29 December security update, citing attacks on internet-facing servers ✅
- Claim: PaperCut will release NG/MF 26.0.8 and 25.0.15 on Tue 29 Dec 2026 (10:00 AEDT; 23:00 UTC 28 Dec). The notice says it is aware of "targeted exploitation of servers that can be reached from the internet" and tells admins to block inbound internet access until then.
- Checked against: [PaperCut advance notice](https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/)
- Numbers: notice published 24 Dec 2026; versions 26.0.8 / 25.0.15; 26.0.7 and 25.0.14 are not enough — PaperCut.
- Notes:
  - No CVEs yet; details promised with the bulletin.
  - PaperCut says "complex AI generated multi-step attacks" are being developed and used against NG/MF; it credits **Anthropic's** security researchers (with Claude) for finding the activity and reproducing potential exploits. Disclosure note applies (Anthropic = maker of these agents' model).
  - Not affected: PaperCut Hive, Pocket, Mobility Print, Print Deploy.
  - "Schools and offices" is not in the notice — background only; drop or keep generic.

### 7. Ruby 4.1 says its ZJIT compiler is ready for production ✅
- Claim: Ruby 4.1.0 released 25 Dec 2026; release notes say "ZJIT is ready for production use in Ruby 4.1."
- Checked against: [Ruby 4.1.0 release](https://www.ruby-lang.org/en/news/2026/12/25/ruby-4-1-0-released/)
- Numbers: railsbench 96 MB, 16% less memory than Ruby 4.0; ZJIT ahead of YJIT on 30 of 49 rubybench benchmarks (as of 22 Dec, excluding microbenchmarks) but about 3% slower on average on the 16 closest to real applications — Ruby.
- Notes: Post-quantum algorithms via the openssl gem need OpenSSL 3.5+ (or compatible); PQC is optional and **predates 4.1** — 4.1 extends it across standard and bundled libraries. Don't write "adds PQC" as if new. "Cut hosting costs" is background.

### 8. Rust 1.101 stabilizes per-function optimization hints ✅
- Claim: Rust 1.101.0 (24 Dec 2026) stabilizes `#[optimize(size)]`, `#[optimize(speed)]`, `#[optimize(none)]`; Cargo now fetches git dependencies with the installed `git` CLI by default (falls back to built-in), and stabilizes `trim-paths`.
- Checked against: [Rust Blog](https://blog.rust-lang.org/2026/12/24/Rust-1.101.0/)
- Numbers: none.
- Notes: Attributes are hints and only affect optimized builds. **Correction: `trim-paths` is opt-in, not default** — it *can* remove absolute paths that reveal usernames; making it default is only being considered. Could share one item with #7.

### 9. Follow-up: Roblox to pay $75 million to settle Texas child-safety lawsuit 🟡
- Claim: Texas AG Ken Paxton announced on 23 Dec 2026 that Roblox will pay $75 million to settle the state's November 2025 lawsuit, with child-safety commitments (stronger age verification, limits on adult–child communication, more parental controls, cooperation with law enforcement, independent third-party audits/assessments).
- Checked against: [TechCrunch](https://techcrunch.com/2026/12/24/roblox-to-pay-75m-to-settle-texas-child-safety-lawsuit/), [Texas Tribune](https://www.texastribune.org/2026/12/23/texas-attorney-general-ken-paxton-settlements-roblox-gm/)
- Numbers: $75 million — TechCrunch, Texas Tribune; $1.25 million of it for an awareness campaign — Texas Tribune.
- Notes:
  - Texas AG release and the settlement PDF both returned HTTP 402 → no primary read.
  - **Do not write "default screen-time limits for under-13s"** as settled fact: TechCrunch says so, but search summaries of the judgment (not read) say it instead requires parent-set limits for under-16s by 31 Dec 2027. Omit or attribute to TechCrunch.
  - No admission of wrongdoing reported; Roblox did not comment (TechCrunch). FTC/Pennsylvania/Utah suit (covered 22 Dec) mentioned by TechCrunch; no source says this deal resolves it.

### 10. ZeroTier tells users to recreate networks after a security incident 🟡
- Claim: A ZeroTier notice, as quoted on Hacker News, says a threat actor "could have accessed ZeroTier-hosted controller keys" and recommends users create new networks and migrate all devices.
- Checked against: [Hacker News thread quoting the notice](https://news.ycombinator.com/item?id=51045551) (status page https://status.zerotier.com/posts/details/PEAUZTB returned only its title; ZeroTier blog has no post)
- Numbers: none usable.
- Notes: Use only the two quoted sentences, with "according to the notice as quoted by users". **Do not use** the 18–22 December window or the MFA reset (one commenter's paraphrase). No ZeroTier employee in the thread. Lowest-priority 🟡; drop if space is tight.

### 11. Coinbase says a platform bug let people take some of its corporate cash 🟡
- Claim: Coinbase Support said on X (25 Dec 2026) that "A small amount of Coinbase corporate cash was taken through a bug in the platform"; bug patched; no customer funds affected.
- Checked against: [crypto.news](https://crypto.news/coinbase-confirms-corporate-funds-theft/) (X post not readable)
- Numbers: ~$80 million — **unconfirmed outside reports of withdrawals**; Coinbase did not confirm the amount or that all withdrawals relate to the bug.
- Notes: Single secondary source. Search found no other coverage. "reportedly" language for $80M.

### 12. Open-source AI backers organize against the TRACE Act 🟡
- Claim: Semafor reports a loose coalition (Finney Foundation, Hugging Face, Mozilla, DeFi Education Fund, Open Intelligence Foundation) organizing to lobby the incoming Congress for open AI models; one target is the TRACE Act, a bipartisan House bill requiring platforms like Hugging Face and GitHub to verify identity of people uploading/downloading certain models from US adversaries.
- Checked against: [Semafor](https://www.semafor.com/article/12/23/2026/open-source-ai-backers-are-organizing-for-a-washington-fight)
- Numbers: none.
- Notes: congress.gov returned 403. Bill number H.R. 11301, sponsors Gottheimer and Moolenaar, introduced 9 Dec 2026 come only from search summaries — **do not use**. "Less organized lobbying than large labs" is the avcı's reading; Semafor says the coalition wants to counter well-funded frontier labs (names Anthropic and OpenAI — disclosure note).

### 13. France suspends online payment of traffic fines after a claimed data leak 🟡
- Claim: The Interior Ministry suspended online payment of fines "as a precaution" after a hacker claimed on a forum to have stolen data from amendes.gouv.fr; the ministry says available information does not establish unauthorized access to its system and that no personal data is affected; technical investigations launched, complaint to be filed.
- Checked against: [franceinfo](https://www.franceinfo.fr/internet/securite-sur-internet/cyberattaques/suspicion-de-cyberattaque-du-systeme-de-traitement-des-contraventions-le-paiement-en-ligne-des-contraventions-suspendu-a-titre-conservatoire_8343449.html)
- Numbers: 2.7 million distinct fine references, partial card numbers, 21+ years of history — **FrenchBreaches claim via franceinfo**, fine references not people.
- Notes: Only the ministry's own position is usable. ⛔ the claim that ANSSI "confirmed a compromise" / the Paris prosecutor opened an inquiry: HOL cites Le Monde without a link; TF1 unreachable; search found nothing. Do not use HOL.

## Dropped
- Study links bedtimes to lunar gravity ⛔ — not new this week (PNAS paper older; coverage from 7 Dec per search), PNAS page 403, only Sci.News read.
- France item's "ANSSI confirmed compromise / prosecutor inquiry" sub-claim ⛔ — conflicts with ministry statement; no readable primary or reputable secondary.
- Helium "for cyber" and the OpenAI item from the coordinator's notes — not present in `01-haberler.md` on disk; not checked.
