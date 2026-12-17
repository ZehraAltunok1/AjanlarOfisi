---
title: "Daily Brief — 17 December 2026"
type: brief
date: 2026-12-17
status: draft
tags: [security, ai, policy, chips, crypto]
summary: "An old Linux kernel bug gets a name, Google opens a vetted cyber-defense model, Redis reports a breach, and four state AGs sue AI developers."
weather: "Patchy kernels, gusty lawsuits, and a vetted front moving in"
---
## "Dirty Wrap": a Linux kernel bug present since v4.20 lets local users become root

CVE-2026-145930, a flaw in the kernel's TLS module (kTLS), lets an unprivileged local user modify the <dfn title="Copies of file data that the operating system keeps in memory so files can be read faster.">page cache</dfn> of a file they can only read, and use that to escalate to root. It was introduced in v4.20 (December 2018) and fixed in v7.4-rc6; fixes for the stable kernels 6.1.195, 6.6.165, 6.12.122, 6.18.68 and 7.3.9 shipped on 14 December. The researcher says the exploit works in default configurations on six major distributions, including Ubuntu 22.04 and 24.04 and SLES 16.1 on AWS, and also on RHEL 8.10, whose 4.18 kernel has the vulnerable code backported. Inside containers on the named systems, the researcher describes the impact as a range: at most reaching root on the host, at least moving laterally between containers.
Source: [oss-sec](https://seclists.org/oss-sec/2026/q4/1214), [CVE record (MITRE)](https://cveawg.mitre.org/api/cve/CVE-2026-145930) · ✅

## Google DeepMind introduces Gemini Titanium, a model for cyber defense

Google calls Gemini Titanium "our frontier cybersecurity model" and says it is built for seven areas, from vulnerability discovery, exploitation and patching to malware reverse engineering and AI red teaming. Access runs through Fairwind Beacon, a more tightly governed tier of Google's Fairwind Program that requires additional vetting; named partners include CrowdStrike, Palo Alto Networks and Zscaler, and pricing is $6 per million input tokens and $30 per million output tokens. Google says the model scored 92.2% pass@1 on SEC-bench Pro, and that five leading researchers and groups who tested it for 48 hours found more than 100 zero-days on critical systems, now going through responsible disclosure.
Source: [Google blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/) · ✅

## Redis says an attacker planted malicious GitHub workflows in its repositories

Redis says that on 14 December an attacker used compromised GitHub tokens to add malicious workflows to public and internal Redis repositories, exposing a limited number of credentials and retrieving 8.4 MB of backup data from 26 entry-level databases. The company says the logs reviewed so far show no confirmed tampering with Redis packages or container images to date, that official client libraries were not affected, and that affected customers were contacted directly. Why it matters: Redis replaced its open-source signing key with separate APT and RPM keys and re-signed packages.redis.io, so users need to remove the old key and configure the new one.
Source: [Redis blog](https://redis.io/blog/security-incident-redis-development-systems-122026/) · ✅

## Four state attorneys general sue frontier AI developers, with ex-researchers' sworn statements, TechCrunch reports

A bipartisan group of attorneys general from Rhode Island, New Mexico, New Hampshire and Kentucky filed suit on 16 December against Alphabet, Anthropic, Google, OpenAI, Meta, SpaceX, Alibaba, DeepSeek, Moonshot AI and Z.ai under existing law, including public nuisance, negligence and COPPA, according to TechCrunch; the AGs ask, among other things, for new high-risk AI to be halted until its safety is independently verified. Four former OpenAI and Anthropic researchers filed sworn statements in the case, TechCrunch reports, with Jasmine Wang alleging that OpenAI launch teams approved their own safety cases; in his own post, Mrinank Sharma alleges Anthropic narrowed its security requirements about eight days before the Claude Opus 4 release. All of these are allegations; Anthropic told TechCrunch it agrees independent evaluation should be required by law but disagrees with the lawsuit's claims, and OpenAI had not responded at publication.
Source: [TechCrunch (lawsuit)](https://techcrunch.com/2026/12/16/state-ags-say-they-dont-need-new-laws-to-rein-in-frontier-ai/), [TechCrunch (sworn statements)](https://techcrunch.com/2026/12/16/former-ai-researchers-allege-openai-and-anthropic-bent-safety-standards-to-stay-competitive/), [Mrinank Sharma](https://mrinank.substack.com/p/why-i-believe-anthropic-is-not-trustworthy) · 🟡

## TRM Labs puts North Korea's 2026 crypto theft at $7.41 billion

A TRM Labs report this week estimates that North Korea stole USD 7.41 billion in crypto in 2026, up from USD 1.82 billion in 2025, or 83% of hacking proceeds this year, in a record year with nearly USD 9 billion stolen overall. Most of it came from the USD 6.36 billion Binance theft of 29 October, which TRM attributes to TraderTraitor, which it calls "a North Korean state-sponsored unit". TRM notes that some figures run through 7 December.
Source: [TRM Labs](https://www.trmlabs.com/resources/blog/a-record-year-for-crypto-hacks-with-nearly-usd-9-billion-stolen) · ✅

## Micron will make LPDDR5X memory in Virginia for Apple's in-house modems

Apple will buy memory from Micron's Manassas, Virginia fab for its in-house 5G cellular modems, with an Apple commitment of about $8.5 billion and more than $1 billion of Micron investment at the site. The release calls it "the first production of LPDDR5X in the United States"; production is expected to start in 2028 and continue beyond 2030.
Source: [Apple Newsroom](https://www.apple.com/newsroom/2026/12/micron-and-apple-expand-partnership-with-american-made-memory/) · ✅

## PgBouncer 1.26.2 fixes ten CVEs, one allowing logins with the password "md5"

PgBouncer 1.26.2, released on 15 December, fixes CVE-2026-145678 through CVE-2026-145687, several of which can be triggered without authentication. One of the fixes covers a case where `auth_query` returned a NULL password and versions 1.6.0 through 1.26.1 stored and accepted the string "md5" as the password, letting an unauthenticated attacker who knew a role name log in as that role. With the default `auth_query` this affects roles with expired passwords, and with any `auth_query` roles that have no password.
Source: [PgBouncer changelog](https://www.pgbouncer.org/changelog.html) · ✅
