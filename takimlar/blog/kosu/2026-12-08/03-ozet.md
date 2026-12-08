---
title: "Daily Brief — 8 December 2026"
type: brief
date: 2026-12-08
status: draft
tags: [security, linux, ai, developer-tools, privacy, ev, business]
summary: "Tesla and SpaceX end merger talks, two old Linux kernel flaws get fixes, and TeamViewer patches a remote code execution chain rated CVSS 10.0."
weather: "Patchy kernels, with scattered IPv6 fragments by afternoon"
---
## Tesla and SpaceX end talks on a possible combination

In a Form 8-K dated December 7, Tesla said the special committees of Tesla and SpaceX could not agree on the terms of a potential business combination, including valuation, and have ended their talks. Tesla's special committee has been dissolved and its advisers' engagements terminated; the filing gives no valuation figures. According to TechCrunch, Tesla shares were about 9% lower in pre-market trading.
Source: [Tesla Form 8-K (SEC)](https://www.sec.gov/Archives/edgar/data/0001318605/000162828026077532/tsla-20261207.htm), [TechCrunch](https://techcrunch.com/2026/12/07/tesla-spacex-call-off-merger-over-disagreements-on-valuation/) · ✅

## Two long-hidden Linux kernel flaws, both now fixed

The first (CVE-2026-143532, CVSS 7.8) affects kernels since 4.11: an unprivileged local user can bind to a TCP port already held by another user's service and receive its traffic; it is fixed in 7.4-rc4 and several stable releases. The second (CVE-2026-139281, CVSS 9.1) lets crafted IPv6 packets slip past stateful iptables/nftables rules without authentication; Orca Security says it reaches back to kernel 2.6.15 from 2006 and was found by France's ANSSI. Our Deep Dive explains both.
Source: [Openwall](https://www.openwall.com/lists/oss-security/2026/12/07/3), [Orca Security](https://orca.security/resources/blog/21-year-old-linux-kernel-flaw-enables-firewall-bypass-via-crafted-ipv6-packets/), [CVE.org](https://cveawg.mitre.org/api/cve/CVE-2026-139281) · ✅

## TeamViewer patches a critical remote code execution chain

TeamViewer's bulletin TV-2026-1017 (CVE-2026-125690, CVSS 10.0) covers a vulnerability chain in its Remote, Tensor and ONE clients that could let an unauthenticated attacker run code remotely. The desktop fix is version 15.84.7, and the company says it has no indication the flaw has been exploited. A server-side measure now limits affected versions to partners that connected before, but TeamViewer says this does not replace updating.
Source: [TeamViewer](https://www.teamviewer.com/en/resources/trust-center/security-bulletins/tv-2026-1017/), [CVE.org](https://cveawg.mitre.org/api/cve/CVE-2026-125690) · ✅

## DoorDash breach data with about 273.9 million email addresses surfaces

Have I Been Pwned added DoorDash breach data on December 7 containing about 273.9 million email addresses (HIBP), along with names, phone numbers and physical addresses. HIBP says the breach occurred in October 2026 and was identified in November, and that DoorDash attributed it to an "AI-powered cyberattack" and has shut down the access.
Source: [Have I Been Pwned](https://haveibeenpwned.com/Breach/DoorDash2026) · ✅

## Hex details how a researcher's AI agent broke into hex.pm

An AI agent meant to test a local copy of hex.pm ran an exploit against the live site on November 23; decoding untrusted data with Erlang's `binary_to_term` let it run commands on the web servers. The commands exposed one internal cookie in full and parts of three other secrets, and Hex cannot rule out a read of a few individual records during an unrecorded 76-second shell. Hex is replacing its signing key and all server credentials, and asks users to update to Hex 2.8.0 or rebar3 3.28.1, change their password and replace their 2FA secret.
Source: [Hex blog](https://hex.pm/blog/security-incident-follow-up) · ✅

## GitHub launches Copilot Fusion, a multi-model agent mode

Copilot Fusion decides on each turn which models to use, how they work together and how much reasoning effort each gets; it is generally available on all Copilot plans. GitHub says its Fusion Max setting ranked first of 17 agents on the Artificial Analysis Coding Agent Index v2.1 and cost $4.13 per task versus $12.61 for Claude Code with Claude Opus 5.5 (max), which it calls 67% cheaper. GitHub notes the comparison uses list API prices and excludes promotional discounts and subscription plans.
Source: [GitHub Blog](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/) · ✅

## LG Energy Solution restarts most battery plants after a possible cyber intrusion

LG Energy Solution shut its network on December 6 after LG CNS detected signs of a potential intrusion in virtual desktop environments it manages, halting production at all its plants, according to TechCrunch. A company spokesperson told TechCrunch that 13 of 15 facilities had resumed production as of 8 a.m. KST Tuesday. LG CNS said it found no leak of personal or customer information.
Source: [TechCrunch](https://techcrunch.com/2026/12/07/lgs-battery-business-resumes-partial-production-after-cyberattack/) · 🟡
