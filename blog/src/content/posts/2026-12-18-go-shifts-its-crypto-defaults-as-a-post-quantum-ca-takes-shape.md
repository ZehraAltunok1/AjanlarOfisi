---
title: "Go Shifts Its Crypto Defaults as a Post-Quantum CA Takes Shape"
type: article
date: 2026-12-18
status: published
publishedAt: 2026-12-18T12:00:00+03:00
tags: [security, cryptography, open-source]
summary: "Go changes which TLS key shares its clients send and adds an ML-DSA-44 checksum signature, as Geomys plans Magnolia, a free post-quantum CA."
deck: "Go's latest releases change which keys TLS clients offer and how module checksums are signed, while Geomys plans a free post-quantum certificate authority"
readingMinutes: 5
motif: lock
---
On 17 December two posts appeared that point in the same direction. On the Go blog, Filippo Valsorda (Geomys) and Neal Patel (Google) explained how Go is changing its cryptographic defaults in response to a 2 December NSA advisory [1]. On the same day, Geomys announced Magnolia, a planned <dfn title="An organization that issues digital certificates confirming that a public key belongs to a particular website or service.">certificate authority</dfn> that will issue free Merkle Tree Certificates [2].

Both are about <dfn title="Encryption and signature methods designed to stay secure even against attackers with large quantum computers.">post-quantum cryptography</dfn>. One changes what a programming language does by default; the other is an early attempt at post-quantum certificate infrastructure. Neither is the final step: Go keeps its strictest settings opt-in, and no browser trusts Magnolia yet.

## Background

According to the Go post, the trigger was the NSA advisory of 2 December; we have not reviewed the advisory itself, so what follows is Go's account of its response [1]. The post also gives a deadline that frames the work: Chrome, Apple, Mozilla and Microsoft plan to stop trusting P-256 certificate authorities by 15 March 2027, according to the post [1].

The changes landed in Go 1.26.12 and 1.27.5, released on 8 December, and are part of Go 1.28 [1].

## What changes in Go

There are two separate changes, one for the Go toolchain and one for TLS.

**Module checksums.** From these releases on, `cmd/go` verifies a new ML-DSA-44 signature from the checksum database as well as the legacy Ed25519 signature [1].

**TLS key exchange.** Go's TLS 1.3 clients now send only X25519MLKEM768 and P-384 <dfn title="The public values a client sends at the start of a TLS handshake so both sides can agree on a shared secret key.">key shares</dfn>, and they prefer P-384 and P-521 over X25519 and P-256 [1]. Developers who need the previous behaviour can restore it with the `tlsdemote256ecc=0` setting [1].

Go also adds two settings that programs must opt into. `tlskex=pq` requires post-quantum key exchange and TLS 1.3, and `tlskex=no256ecc` disables standalone X25519 and P-256 key exchanges [1]. The post says the opt-in defaults are "unchanged for now" [1], so neither setting is switched on automatically.

**The cost.** The post is direct about the price. It reports extra client CPU per handshake of 26% to 33% against servers that support post-quantum key exchange, 110% to 147% against other TLS 1.3 servers, and 129% to 175% against TLS 1.2 servers [1]. The cost is lowest against servers that support post-quantum key exchange.

## What Magnolia proposes

Magnolia is Geomys's plan for a certificate authority operated from Europe that will issue free Merkle Tree Certificates (MTCs) through ACME [2]. The project is still in development and has no general-availability date. No browser trusts it yet; for now, testing is possible through Chrome Canary's testing root store [2].

The case Magnolia makes is about size. It says an MTC "can be as small as 2,300 bytes", compared with about 13.3 kB for an ML-DSA-44 certificate chain with Certificate Transparency [2]. Those are Magnolia's own figures.

On browser trust, the announcement is careful. Chrome runs a Quantum Resistant Root Program, and Magnolia says Geomys is "eligible to apply" in its early Phase 2 [2]. The post does not say that Geomys has applied.

## A different route to trust in crypto code

Post-quantum algorithms are one way to keep cryptography trustworthy; checking that the code does what it should is another. A preprint posted on arXiv on 16 December by researchers at Google DeepMind and Google introduces AlphaProof Code [3]. Humans and AI agents write specifications in <dfn title="A programming language and proof assistant in which mathematical proofs can be written and checked by computer.">Lean</dfn>, and autonomous agents then write machine-checked proofs about the compiled AArch64 machine code of libsignal [3].

The authors describe these as the first security proofs for the unmodified compiled code of a widely deployed cryptographic implementation [3]. The paper reports about 4.0 million lines of Lean proofs, built on about 15,000 lines of human-vetted, Signal-specific specifications and about 15,000 lines of reusable AArch64 semantics [3]. In an independently written bug suite, the specification caught 21 of 23 triggerable functional bugs (91%) [3]. Those were injected or reintroduced bugs, not newly found flaws in libsignal, and the paper has not been peer-reviewed.

## Who it affects

- **Go developers writing TLS clients.** Their programs now offer different key shares by default and may use more CPU per handshake, depending on the server [1]. The old behaviour is one setting away.
- **Anyone using Go modules.** Checksum-database verification now covers a second, ML-DSA-44 signature [1].
- **Certificate authorities using P-256.** According to the Go post, Chrome, Apple, Mozilla and Microsoft plan to stop trusting them by 15 March 2027 [1].
- **Website operators interested in MTCs.** Magnolia offers a way to test, but not yet certificates that browsers trust [2].

## Open questions

- **When will Go's opt-in settings become defaults?** The post says they are unchanged "for now" and gives no date [1].
- **How quickly will servers add post-quantum key exchange?** The extra client cost is smallest against servers that already support it [1].
- **When will Magnolia launch?** There is no general-availability date, and no browser trusts it yet [2].
- **Will Geomys apply to Chrome's program?** The announcement says only that it is eligible [2].
- **Will the libsignal proofs hold up under review?** The work is a preprint, and its bug figures come from test bugs rather than real-world flaws [3].

## Sources

1. The Go Blog — Valsorda and Patel on Go's post-quantum and P-256 changes, 17 December 2026: https://go.dev/blog/go-256ecc-pqc
2. Magnolia — announcement of the Magnolia certificate authority, 17 December 2026: https://blog.magnolia-ca.eu/hello/
3. arXiv 2612.26424 — "Formally Verifying Signal's Security at the Machine-Code Level", 16 December 2026: https://arxiv.org/abs/2612.26424
