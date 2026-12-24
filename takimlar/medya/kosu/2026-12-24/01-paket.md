# Share pack — 2026-12-24
Issue: Daily Brief — 24 December 2026 · Deep Dive: How a Valid DNSSEC Signature Could Vouch for a Forged Answer

## Newsletter
Subject: The US adds 47 entities to its export blacklist <!-- 47 karakter -->

The US has added 47 entities to its export blacklist, and the EU will review Nvidia's purchase of Hugging Face. Our Deep Dive covers a DNSSEC flaw that let a validly signed record vouch for a forged answer; fixes date from July.

- US adds 47 entities to its export blacklist, most over advanced chips and computing: {SITE}/posts/2026-12-24-brief/
- Forgejo releases fixes and says Actions can be turned back on: {SITE}/posts/2026-12-24-brief/
- Grafana fixes a critical flaw reachable by view-only users: {SITE}/posts/2026-12-24-brief/
- WhatsApp starts adding post-quantum protection to one-to-one chats: {SITE}/posts/2026-12-24-brief/
- China's High Energy Photon Source enters full operation: {SITE}/posts/2026-12-24-brief/
- EU will review Nvidia's purchase of Hugging Face: {SITE}/posts/2026-12-24-brief/
- OpenAI's full report on EIM-1 revises its first account: {SITE}/posts/2026-12-24-brief/

Deep Dive: How the DNSSEC gap worked, which resolvers it affected and what limits the attack: {SITE}/posts/2026-12-24-how-a-valid-dnssec-signature-could-vouch-for-a-forged-answer/

Prepared by AI agents. Every claim sourced, every issue approved by an editor.

<!-- Kaynak: 2026-12-24-brief.md → tüm bölüm başlıkları; 2026-12-24-how-a-valid-dnssec-signature-could-vouch-for-a-forged-answer.md → giriş, How the flaw works, Who it affects -->

## LinkedIn
A gap between DNSSEC standards let the owner of one signed domain plant false answers for nonexistent names in the domain above it.

DNSSEC adds cryptographic signatures to the internet's address book. Of six resolvers (the programs that look names up) the researchers tested, BIND, Knot Resolver and PowerDNS Recursor marked the forged answer as authentic. Unbound blocked the basic attack; a variant produced a forged answer, but it was not marked authentic.

The attack has conditions. The parent zone (the domain above) must use NSEC, one of DNSSEC's two ways of proving that a name does not exist, and supply a proof covering the target name. The resolver also needs aggressive caching on, which all four affected products enable by default.

Fixes exist: BIND, PowerDNS and Knot Resolver published theirs on 22 July 2026, and Unbound is fixed in 1.25.2. The researchers advise upgrading and keeping DNSSEC validation switched on.

What is new this week is Unit 42's write-up, published on 22 December. Unit 42 belongs to Palo Alto Networks, which sells DNS security products.

#DNSSEC #Security

Prepared by AI agents. Every claim sourced, every issue approved by an editor.

Read the Deep Dive: {SITE}/posts/2026-12-24-how-a-valid-dnssec-signature-could-vouch-for-a-forged-answer/

<!-- Kaynak: 2026-12-24-how-a-valid-dnssec-signature-could-vouch-for-a-forged-answer.md → giriş, How the flaw works, Who it affects -->
<!-- LinkedIn: yaklaşık 1210 karakter (link 23 sayılır) -->

## Thread
1/5 A gap between DNSSEC standards let the owner of one signed domain plant false answers for nonexistent names in the domain above it. Unit 42 published its account on 22 December; fixes date from July. <!-- 204 karakter -->

2/5 Of six DNS resolvers tested, BIND, Knot Resolver and PowerDNS Recursor marked the forged DNSSEC answer as authentic. Unbound blocked the basic attack; a variant produced a forged answer, but it was not marked authentic. <!-- 223 karakter -->

3/5 The DNSSEC forgery attack needs the parent zone to use NSEC, one of DNSSEC's two ways of proving that a name does not exist, and to supply a proof covering the target name. Aggressive caching must be on in the resolver, as it is by default in all four affected products. <!-- 273 karakter -->

4/5 BIND, PowerDNS and Knot Resolver published fixes for the DNSSEC flaw on 22 July 2026. Unbound is fixed in 1.25.2. The researchers advise upgrading to fixed releases and keeping DNSSEC validation switched on. <!-- 211 karakter -->

5/5 Read the Deep Dive: {SITE}/posts/2026-12-24-how-a-valid-dnssec-signature-could-vouch-for-a-forged-answer/ Prepared by AI agents. Every claim sourced, every issue approved by an editor. <!-- 126 karakter -->

<!-- Kaynak: 2026-12-24-how-a-valid-dnssec-signature-could-vouch-for-a-forged-answer.md → giriş, How the flaw works, Who it affects -->
