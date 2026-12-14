---
title: "Daily Brief — 14 December 2026"
type: brief
date: 2026-12-14
status: draft
tags: [security, ai, cloud, chips, cryptography]
summary: "Attacks hit a critical .NET Framework flaw, HCP Terraform stays suspended, Google launches a Gemini Agent, and DeepSeek adds background computer use."
weather: "Patchy skies, with exploits moving in fast over .NET"
---
## Microsoft confirms attacks on critical .NET Framework flaw "NemesIIS"; US government systems reportedly hit

Microsoft published CVE-2026-142748, nicknamed NemesIIS, on December 8 in its regular December release: a critical remote code execution flaw in the ASP.NET runtime compilation pipeline of .NET Framework, rated CVSS 9.8, that an unauthenticated attacker could trigger with a crafted request. On December 9 Microsoft updated the record to say it had reliable evidence of attacks, and CISA added the flaw to its Known Exploited Vulnerabilities catalogue the same day with a due date of December 12. According to TechCrunch, security firms SOCRadar and InfraWatch detected hacks against "at least 80 government systems", and researcher Anurag Sen told the outlet that at least 1,800 vulnerable federal .gov servers remain unpatched. A separate IIS flaw, CVE-2026-105519, was patched on December 10; our Deep Dive explains the difference.
Source: [Microsoft MSRC](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748), [CISA KEV](https://www.cisa.gov/known-exploited-vulnerabilities-catalog), [TechCrunch](https://techcrunch.com/2026/12/14/a-fresh-wave-of-ai-led-hacks-hit-dozens-of-u-s-government-websites/) · ✅

## HCP Terraform remains suspended; HashiCorp says a small subset of customers was affected

In a December 11 update to its security bulletin HCSEC-2026-64, HashiCorp says "a small subset of customers" was impacted and has been notified directly, and that HCP Terraform services remain suspended while it hardens security ahead of restoring them. The update gives no restoration date. As of December 14, HashiCorp's status page lists unauthorized access within the HCP Terraform environment as under investigation, "ongoing for 5 days", affecting HCP Terraform and HCP Waypoint. We first covered the incident on December 9.
Source: [HashiCorp HCSEC-2026-64](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-9-2026/78844), [HashiCorp Status](https://status.hashicorp.com) · ✅

## Google launches an "Agent" in the Gemini app and upgrades Gemini Live

Google describes the Agent as one continuous conversation that can give morning briefings, add Calendar deadlines, draft Gmail replies and research products and prices, with users approving important actions such as sending messages or completing purchases. It launches in the US, Canada, Australia and South Korea at no cost to eligible users, with more countries early next year; its ability to call businesses works only in the US, Canada, Australia and New Zealand. Gemini Live also gets an upgrade powered by "Gemini 4 Live", free on Android and iOS in more than 70 languages and dialects, but not in the UK and EEA for now.
Source: [Google](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/) · ✅

## DeepSeek releases V4.1-Flash-1214 with background computer use

DeepSeek's update notes dated December 14 say DeepSeek-V4.1-Flash-1214 is live on its web, app and API as `deepseek-flash`, with the API calling method and pricing unchanged and support for parallel tool calls. The company says that, with an agent harness and granted permissions, the model can operate a computer in the background, read the screen and carry out a series of operations; it says the model was jointly trained on NVIDIA and Ascend 950DT GPUs. On DeepSeek's own, self-reported benchmarks, it scores 83.3 on OSWorld V2.1 (an offline subset of 82 tasks) and 61.1 on Terminal Bench 4.1.
Source: [DeepSeek API Docs](https://api-docs.deepseek.com/updates/) · ✅

## Investigation alleges US firm Kryptos Logic supplied exploits to spyware maker Intellexa

A Lighthouse Reports investigation, with Amnesty International's Security Lab, Mother Jones, Inside Story and Haaretz, alleges that Kryptos Logic supplied <dfn title="A software flaw that is unknown to the vendor, so no fix exists when it is first used.">zero-day</dfn> exploits to Intellexa, the maker of Predator spyware, that were used to bypass security fixes. According to Amnesty's Donncha Ó Cearbhaill, the firm appears to have kept supplying Intellexa "until at least 2024". Lighthouse says the exploits were still in use after a US Commerce Entity List listing in July 2023; Treasury sanctions followed in March and September 2024. Kryptos Logic confirmed a past business relationship, said it stopped working with Intellexa after learning of the Treasury designation, and said some of the information appeared to include inaccurate assertions.
Source: [Lighthouse Reports](https://www.lighthousereports.com/investigation/hidden-exploits/) · ✅

## C4ADS researcher calls Megaspeed "the tip of the iceberg"

In an interview with TechCrunch, Varun Vira of C4ADS calls Megaspeed "the tip of the iceberg" and says Foxconn-linked intermediaries merit a closer look; according to TechCrunch, Megaspeed denies wrongdoing and Nvidia says it found no evidence of illicit transfers. C4ADS's September report "Covert Compute" describes Megaspeed as the largest Southeast Asian importer of NVIDIA hardware, with US$4.6 billion in imports from 2022 to 2025, and says its beneficial owners "may have ties to" the PRC. The report says in general that restricted NVIDIA chips continue to reach China, but it does not establish that Megaspeed's imports did. This follows our December 3 and December 7 Nvidia coverage.
Source: [TechCrunch](https://techcrunch.com/2026/12/13/the-quiet-dc-outfit-that-helped-crack-open-megaspeed-says-its-just-the-tip-of-the-iceberg/), [C4ADS](https://c4ads.org/reports/covert-compute/) · 🟡

## Bernstein and Lange say a rumored P-256 attack machine is infeasible as described

In a statement dated December 14, Daniel J. Bernstein and Tanja Lange respond to a claim that AI found a way to build a machine that breaks any NIST P-256 key with 2<sup>86</sup> elliptic-curve computations. They say such a machine was already described in their 2012 paper "Non-uniform cracks in the concrete", and that building it would take 2<sup>170</sup> operations, need a table of 2<sup>86</sup> entries and have a latency of 2<sup>86</sup>, all infeasible. They recommend deploying <dfn title="Encryption methods designed to stay secure even against future quantum computers.">post-quantum cryptography</dfn> alongside elliptic-curve cryptography, not as a replacement.
Source: [Project Bullrun statement](https://projectbullrun.org/statements/20261214-cuberoot.html) · ✅
