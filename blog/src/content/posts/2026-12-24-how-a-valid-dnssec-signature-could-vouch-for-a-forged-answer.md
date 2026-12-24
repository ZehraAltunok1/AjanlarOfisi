---
title: "How a Valid DNSSEC Signature Could Vouch for a Forged Answer"
type: article
date: 2026-12-24
status: published
publishedAt: 2026-12-24T12:00:00+03:00
tags: [security, networking]
summary: "Unit 42 details a gap in DNSSEC's standards that let valid signatures back forged answers for nonexistent names. Fixes date from July."
deck: "A gap between internet standards let the owner of one signed domain plant false answers for nonexistent names in the domain above it"
readingMinutes: 5
motif: wire
---
On 22 December, researchers at Unit 42 published an account of a flaw in how software checks DNSSEC, which adds cryptographic signatures to the internet's address book. A correctly signed record could vouch for a forged answer about a name its signer did not control [1]. The flaw is not new, and fixes exist: BIND, PowerDNS and Knot Resolver published theirs on 22 July 2026 [3][4][6], and The Hacker News gives the same date for Unbound [7].

The research paper was presented in November. What is new this week is Unit 42's write-up. Unit 42 belongs to Palo Alto Networks, which sells DNS security products. The other researchers are from Purdue University, the University of Texas at Dallas and UC Irvine [1].

The researchers' advice is to upgrade to the fixed releases and keep DNSSEC validation switched on [1].

## Background

DNS translates domain names into IP addresses. It is a hierarchy: the root, then top-level domains such as .com, then individual domains [2]. The part of that tree run by one operator is called a <dfn title="The part of the domain name tree that one operator manages.">zone</dfn>. Software called a resolver looks names up for clients and caches the results [2].

The original DNS had no security guarantees, which left it open to <dfn title="Planting false answers in the results a resolver has stored.">cache poisoning</dfn> [2]. With DNSSEC, a validating resolver follows a chain of trust from the root down through each zone [2]. If the check succeeds, it can set a marker called the authenticated data (AD) bit, which clients rely on [1].

No single document defines that check. A resolver combines rules from many RFCs, the internet's standards documents [1]. The flaw sat between those rules.

## How the flaw works

DNS allows <dfn title="A single DNS record that stands in for many names not listed individually.">wildcards</dfn>: a record such as `*.example.` answers for names that do not exist. A wildcard's signature carries a number, called "Labels", from which the resolver rebuilds the wildcard's name [1].

The gap lies across three standards [1]:

- **RFC 4034** limits that number only from above.
- **RFC 4035** rebuilds the name without checking that it stays inside the signer's own zone.
- **RFC 8198** lets resolvers answer from cached wildcards and cached proofs that names do not exist, a behavior known as aggressive caching.

As a result, the owner of a signed child zone can produce a valid signature that seems to cover a wildcard in the parent zone [1][2].

In the researchers' testbed, the attack took three queries [1]:

1. The attacker controls `attacker.test.` and answers a query with a fake address, signed so that the resolver stores it as the parent's wildcard, `*.test.`
2. A query for a nonexistent neighbor makes the parent zone return a genuine signed proof that a range of names does not exist.
3. A query for `nope.test.`, which falls in that range, is answered from the cache with the attacker's address and the AD bit set.

The attacker needs no position on the network path, no stolen key and no misconfiguration [1].

There are limits. The parent zone must use NSEC, one of DNSSEC's two ways of proving that a name does not exist, and must supply a proof covering the target name. The resolver must have aggressive caching on, which all four affected products enable by default. Existing records in the parent zone stay intact [1].

## Who it affects

The researchers tested six resolvers [1]. The fixed versions below also match the projects' own notices [3][4][5][6].

- **BIND** (tested: 9.20.22) marked the forged answer as authentic. Fixed in 9.20.26 and 9.21.24.
- **Knot Resolver** (6.2.0) marked it as authentic. Fixed in 6.4.1.
- **PowerDNS Recursor** (5.4.0) marked it as authentic. Fixed in 5.2.12, 5.3.9 and 5.4.4.
- **Unbound** (1.24.2) blocked the basic attack. A variant produced a forged answer, but it was not marked authentic. Fixed in 1.25.2.
- **Technitium and Hickory DNS** gave no forged answer.

ISC, which publishes the BIND advisory, and PowerDNS each scored the flaw 7.5, or High [3][4]. ISC says no workarounds are known. It lists BIND 9.11.0 to 9.18.50 among the affected versions but names no fixed 9.18 release. In July it wrote that it was "not aware of any active exploits" [3].

The Knot Resolver fix has no CVE identifier [1]. The Hacker News infers that tools tracking only CVE numbers could miss it [7].

## How exposed is the internet?

The researchers took two measurements, and neither counts systems that could actually be attacked.

A scan on 1 May 2026, before the fixes, found 3,742 of 62,618 validating open resolvers (6.0%) using the caching behavior involved. It did not test whether they could be attacked [1][2].

On 9 September, a check of all 1,438 top-level domains found 51 returning the kind of proof the attack needs. A total of 1,309 (91.0%) used NSEC3, the other method of proving that a name does not exist, which the demonstrated attack does not cover [1][2]. The authors say this does not prove that NSEC3 setups are immune to related flaws. They also say that registration rules, target-specific proofs and resolver behavior limit exploitation [2].

## How it was found

The team surveyed 41 DNSSEC-related RFCs and modeled 10 of them together. It then checked 23 security properties with <dfn title="Using mathematical methods to check whether a model of a system has the properties it should.">formal verification</dfn> tools, which test a mathematical model rather than running code. Seventeen held. Of the six that failed, three matched known attacks and three were new [1].

Intuition and experience came first; the model then made the flaw precise [1]. The other two new flaws can make a resolver say that an existing name does not exist. Maintainers called them design trade-offs or pointed to existing warnings in documentation [1].

The team first reported the flaw to the four projects between 10 and 16 April 2026 [2].

## Open questions

- **How many resolvers remain unpatched?** The study did not measure this. The authors say some may be [2].
- **Could a related attack work against NSEC3 zones?** That has not yet been analyzed.
- **Will the standards change?** The researchers propose updating RFC 4035 and RFC 8198 so that a signature can authenticate only names inside its signer's zone [1]. Revision 03 of their draft, dated 15 December, is an individual submission, not an adopted IETF document [8]. At the IETF 127 meeting, one participant said "you have found a gap" and placed it in the specifications, not the implementations [1][9]. Whether the change becomes an erratum or a full RFC update is undecided [1].

## Sources

1. Unit 42 (Palo Alto Networks) — "A Valid Signature in the Wrong Zone", 22 December 2026: https://unit42.paloaltonetworks.com/dnssec-insights-acm-ccs-2026/
2. Zhang et al. — "Mind the Gap", arXiv 2512.11431v2, 14 November 2026 (ACM CCS 2026, extended version): https://arxiv.org/pdf/2512.11431
3. ISC — CVE-2026-11721 (BIND), 22 July 2026: https://kb.isc.org/docs/cve-2026-11721
4. PowerDNS — Security advisory 2026-10, 22 July 2026: https://doc.powerdns.com/recursor/security-advisories/powerdns-advisory-2026-10.html
5. NLnet Labs — CVE-2026-44690 (Unbound), undated: https://nlnetlabs.nl/downloads/unbound/CVE-2026-44690.txt
6. Knot Resolver — 6.4.1 release, 22 July 2026: https://www.knot-resolver.cz/2026-07-22-knot-resolver-6.4.1.html
7. The Hacker News — article on the DNSSEC flaw, 23 December 2026: https://thehackernews.com/2026/12/dnssec-flaw-let-attackers-trick-major.html
8. IETF Datatracker — draft-zhang-dnssec-wildcard-validation, revision 03, 15 December 2026: https://datatracker.ietf.org/doc/draft-zhang-dnssec-wildcard-validation/
9. IETF — DNSOP minutes, IETF 127: https://datatracker.ietf.org/doc/minutes-127-dnsop/
