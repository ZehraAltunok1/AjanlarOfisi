---
title: "AI Math Results Push a Faster Move to Post-Quantum Crypto"
type: article
date: 2026-12-03
status: published
publishedAt: 2026-12-03T12:00:00+03:00
tags: [security, cryptography, ai, post-quantum, open-source]
summary: "US agencies and eight tech companies say AI-found results touch some cryptography in use today. Here is what was said, what was not, and who has to act."
deck: "Officials call the threat neither immediate nor widespread, but they want the upgrade to start now"
readingMinutes: 5
motif: lock
---
On Dec 2, 2026, three US agencies and eight technology companies issued statements on the same day with the same message: move to post-quantum cryptography, and do it soon. The trigger was a set of mathematical results produced with the help of frontier AI models. The statements are careful in what they claim, and much of the technical detail circulating since then comes from outside readings rather than from the official texts. This article keeps those two layers apart.

## What the agencies said

The joint statement from the Office of the National Cyber Director (ONCD), the NSA and CISA says frontier AI models from US companies have solved some long-unsolved math problems. It adds that US AI companies disclosed findings that affect the security of some cryptography in current use.

The agencies' assessment, made together with those companies, is measured. In their words, the advances "do not present an immediate and widespread threat to that cryptography". They also say the threat could grow, and that industry and government should therefore upgrade quickly. The statement points back to Executive Order 14412, "Securing the Nation Against Advanced Cryptographic Attacks", signed in June.

What the statement does not do is equally important. It names no algorithms. It does not say which systems are affected, which math problems were solved, or how much weaker any scheme has become.

## What the companies said

On the same day, Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle published a joint statement. The eight companies say they "strongly support" US guidance to move to the NIST Post-Quantum Cryptography standards and to accelerate that migration "as soon as possible". The statement, posted on both Anthropic's and OpenAI's sites, gives no technical detail either.

## What the NSA advisory reportedly says

The NSA also issued an advisory, but its page could not be read directly for this article. The most detailed public account comes from cryptographer Filippo Valsorda, and everything in this section is according to his reading of the advisory.

According to Valsorda, the NSA advises an "immediate transition to post-quantum cryptography" for National Security Systems. He reports that organizations are asked to inventory their systems and flag algorithms not approved under CNSA 1.0 and 2.0. In his reading, that list includes DSA, elliptic curves other than P-384 or P-521, EdDSA and pairing-based cryptography. He also writes that the advisory calls for hybrid key exchange as specified in RFC 10024, and for root certificates based on RSA 3K or P-384.

Valsorda reads "post-quantum cryptography" here, via CNSA 2.0, as meaning ML-KEM and ML-DSA. He also gives his own view that the recent lattice result is purely theoretical. That is his opinion, not a finding in any of the official statements.

An advisory that tells agencies to flag certain curves does not, by itself, say how weak those curves now are. None of the official statements makes a claim about that, and none should be read into them.

## WireGuard's response

The open-source VPN project WireGuard responded the same day. On the evening of Dec 2 (21:05 UTC), maintainer Jason A. Donenfeld wrote on the project's mailing list that WireGuard has started investigating a protocol update, meaning a new version of the protocol. He cited reports of AI-driven math advances and linked the NSA release.

He gave no timeline. Fixes would arrive as updates, he wrote, "hopefully before things are broken".

In the meantime, Donenfeld points to a feature WireGuard already has: a 256-bit pre-shared key slot. Users can fill it with a key exchanged offline, or with a key produced by a post-quantum key exchange run inside an existing tunnel. He says some VPN providers already do the latter.

## Who has to act

The official guidance is aimed first at government. The NSA advisory, as Valsorda describes it, applies to National Security Systems, and the joint agency statement addresses both industry and government.

For everyone else, the most direct signal is the company statement: eight companies saying publicly that they support moving to the NIST standards as soon as possible.

The inventory step described in Valsorda's reading, finding where algorithms outside CNSA 1.0 and 2.0 are used, is a concrete first task. WireGuard users have a stopgap available today in the pre-shared key, as Donenfeld describes it.

## Open questions

Several things remain unknown after Dec 2.

- **Which results, and how strong?** The agencies say AI models solved math problems relevant to cryptography, but none of the statements describe the problems or the results.
- **Which algorithms?** The joint agency statement names none. The specific algorithms and curves discussed publicly come from Valsorda's reading of the NSA advisory, not from text that could be checked directly here.
- **How fast is "quickly"?** The agencies and companies both call for speed, but no statement sets a deadline for industry. WireGuard's own update has no date.
- **What about the AI companies' role?** The statements say the companies disclosed the findings and helped shape the assessment. They do not say which models were involved.

## Our take

The tone of the official statements is worth taking at face value: not an emergency today, but a reason not to wait. What stands out is the coordination. Three agencies and eight companies spoke on the same day, and an open-source VPN project responded the same evening. That suggests the people with the most information see the migration as a matter of timing rather than whether.

It also means readers should be careful with the details. Lists of affected curves and confident claims that specific schemes have fallen are, so far, interpretations. The practical step is the same either way: know which algorithms your systems rely on, and follow your vendors' post-quantum updates as they arrive.

## Sources

1. [CISA: Joint statement on recent advances in cryptographic and cybersecurity capabilities (ONCD, NSA, CISA)](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities) (primary)
2. [Anthropic: Joint statement on post-quantum cryptography](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography) (primary)
3. [OpenAI: Joint statement on post-quantum cryptography](https://openai.com/index/joint-statement-post-quantum-cryptography/) (primary, same statement)
4. [WireGuard mailing list: Jason A. Donenfeld, Dec 2, 2026](https://lists.zx2c4.com/pipermail/wireguard/2026-December/009817.html) (primary)
5. [Filippo Valsorda: reading of the NSA advisory](https://words.filippo.io/nsa-advisory/)
