---
title: "Daily Brief — 25 December 2026"
type: brief
date: 2026-12-25
status: approved
tags: [security, open-source, developer-tools, policy, ai]
summary: "A backdoor in anacron reached Ubuntu 26.10, PaperCut cites attacks on internet-facing servers, and Microsoft warns of an unpatched SMB flaw."
weather: "Heavy patch showers, with a draft through an unexpected back door"
---
## Google finds a backdoor in anacron that reached Ubuntu 26.10 and Debian testing

Google Security disclosed a backdoor, tracked as CVE-2026-159651, in the Debian packages of <dfn title="A tool that runs scheduled jobs on computers that are not always switched on.">anacron</dfn> from version 2.3-46 through 2.3-53: if a 4 KB file named `/tmp/anacron-XXXXXXX` matches a hash embedded in the code, its contents run as root. Ubuntu 26.10 is fixed in 2.3-50ubuntu1.1 and Debian testing and unstable now carry 2.3-53.1, while Ubuntu's LTS releases are not affected and Debian stable is outside the affected range; Ubuntu gives it a CVSS score of 7.0 and High priority and describes it as a local privilege escalation, not a remote one. No exploitation has been reported, and one analysis notes that the code had been in the package for about a year and that, unlike the xz backdoor, it sat in the git repository itself, with no social-engineering campaign and no performance impact.
Source: [oss-security](https://www.openwall.com/lists/oss-security/2026/12/24/12), [Ubuntu](https://ubuntu.com/security/CVE-2026-159651), [Debian security tracker](https://security-tracker.debian.org/tracker/CVE-2026-159651), [Analysis on codon.org.uk](https://codon.org.uk/~mjg59/blog/p/anacron-was-backdoored-what-now/) · ✅

## PaperCut schedules a 29 December security update, citing attacks on internet-facing servers

PaperCut says it will release NG/MF 26.0.8 and 25.0.15 on 29 December at 10:00 AEDT (23:00 UTC on 28 December) and that it is aware of targeted exploitation of servers that can be reached from the internet; until then, it tells admins to block inbound internet access, as versions 26.0.7 and 25.0.14 are not enough. The notice says "complex AI generated multi-step attacks" are being developed and used against NG/MF, and credits Anthropic's security researchers, working with Claude, with finding the activity and reproducing potential exploits. No CVEs have been published yet, and PaperCut Hive, Pocket, Mobility Print and Print Deploy are not affected.
Source: [PaperCut](https://www.papercut.com/kb/Main/advance-notice-papercut-ng-mf-security-update-scheduled-for-tuesday-29-december-2026/) · ✅

## Microsoft warns of an unpatched flaw in Windows SMB signing

Microsoft's advisory ADV260003, published on 23 December, covers CVE-2026-126983: <dfn title="A number meant to be used only once in a cryptographic operation.">nonce</dfn> reuse in SMB 3.1.1's AES-GMAC signing can let an attacker who is already in the network path and can intercept a session forge signed SMB traffic. Microsoft says it is developing a security update, rates the flaw 7.4 (Important), reports no exploitation, and lists workarounds: require SMB encryption, remove AES-GMAC from the signing algorithm order, or disable SMB Multichannel. Samba, which has already fixed the bug in versions 4.25.3, 4.24.10 and 4.23.14, says the nonce reuse is in the protocol as specified, so Windows is affected too.
Source: [Microsoft](https://msrc.microsoft.com/update-guide/vulnerability/ADV260003), [Samba](https://www.samba.org/samba/security/CVE-2026-126983.html) · ✅

## Follow-up: Calif says iOS 27.3.1 closed one AirDrop attack route, but not another

Apple's security notes for iOS 27.3.1, released on 21 December, list CVE-2026-114015, a certificate-validation flaw in boringssl, describing it in general terms without mentioning AirDrop; it is a different CVE from the one we covered on 23 December. Calif says this bug let a nearby attacker pose as a trusted account over AirDrop so that a PDF was accepted and opened without a tap, even under the default "Contacts Only" setting; it has published the first two links of a five-link chain and withheld the last three, which it says include a sandbox escape and a kernel exploit. Calif also says a separate route, using AirDrop keys taken from one of the victim's devices after it is compromised, still works after the update, and suggests setting AirDrop to "Receiving Off".
Source: [Apple](https://support.apple.com/en-us/150281), [Calif](https://calif.io/research/airdrop) · ✅

## KFC Japan investigates a breach covering up to 17.45 million app member records

KFC Japan says a third party accessed an outside vendor's cloud data-analytics service on 18 December and extracted customer data, and that it learned of this on 19 December. Its 23 December notice puts the data under investigation at up to about 17.45 million app members, an upper bound rather than a confirmed number of affected people; it may include names, phone numbers, dates of birth, some email addresses, and KFC Card prepaid numbers and PINs. Credit card numbers are not involved because the company does not hold them, and login passwords are not involved because they are not stored; some KFC Card functions are suspended.
Source: [KFC Japan](https://japan.kfc.co.jp/news_release/8208) · ✅

## Ruby 4.1 calls its ZJIT compiler ready for production; Rust 1.101 adds per-function optimization hints

Ruby 4.1.0, released on 25 December, states that "ZJIT is ready for production use in Ruby 4.1." Its figures put ZJIT ahead of YJIT on 30 of 49 rubybench benchmarks (as of 22 December, excluding microbenchmarks) but about 3% slower on average on the 16 closest to real applications, show railsbench using 16% less memory than on Ruby 4.0, and note that optional post-quantum algorithms now extend across the standard and bundled libraries. Rust 1.101.0, out on 24 December, stabilizes the `#[optimize(size)]`, `#[optimize(speed)]` and `#[optimize(none)]` hints, makes Cargo fetch git dependencies with the installed `git` tool by default, and stabilizes the opt-in `trim-paths` setting, which can remove absolute paths that reveal usernames.
Source: [Ruby](https://www.ruby-lang.org/en/news/2026/12/25/ruby-4-1-0-released/), [Rust Blog](https://blog.rust-lang.org/2026/12/24/Rust-1.101.0/) · ✅

## Open-source AI backers reportedly organize against the TRACE Act

According to Semafor, a loose coalition including the Finney Foundation, Hugging Face, Mozilla, the DeFi Education Fund and the Open Intelligence Foundation is organizing to lobby the incoming Congress in favor of open AI models and to counter well-funded frontier labs. One target, Semafor reports, is the TRACE Act, a bipartisan House bill that would require platforms such as Hugging Face and GitHub to verify the identity of people uploading or downloading certain models from US adversaries.
Source: [Semafor](https://www.semafor.com/article/12/23/2026/open-source-ai-backers-are-organizing-for-a-washington-fight) · 🟡
