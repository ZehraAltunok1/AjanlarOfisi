---
title: "Daily Brief — 22 December 2026"
type: brief
date: 2026-12-22
status: draft
tags: [ai, security, policy, open-source]
summary: "Anthropic and OpenAI set new terms for cyber-capable models, W3C discloses an intrusion, OpenWrt patches a critical flaw, and the FTC sues Roblox."
weather: "Guest lists at the lab doors, with scattered patches across the web"
---
## Anthropic releases Claude Opus 5.6 and Sonnet 5.6; Opus 5.6 requires data retention by default

Anthropic announced both models on 21 December as available on all platforms, including AWS, Google Cloud and Microsoft Foundry, at $4 input / $20 output per million tokens for Opus 5.6 and $2 / $10 for Sonnet 5.6, which becomes the default model on the Free plan. Opus 5.6 requires data retention by default, directly or through a cloud provider: eligible enterprise customers can still use it with <dfn title="An arrangement in which a service does not keep a customer's prompts and outputs after processing them.">zero data retention</dfn> (ZDR), while other ZDR customers on the Claude API get errors until they turn retention on. In GitHub Copilot, Opus 5.6 is off by default for every organization except eligible ZDR-enrolled enterprises, and admins of other organizations must review a data retention notice before enabling it.
Source: [Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6), [Claude changelog](https://claude.com/changelog/claude-opus-5-6-data-retention), [GitHub Changelog](https://blog.github.com/changelog/2026-12-21-claude-opus-5-6-and-claude-sonnet-5-6-in-github-copilot/) · ✅

## OpenAI gives select Daybreak Red customers GPT-6.2 Cyber

On 21 December OpenAI introduced GPT-6.2 Cyber, which it calls "our strongest model for finding exploits", and says it is also built to patch the related bugs and test how robust its own patches are; select Daybreak Red customers get it, including through Amazon Bedrock. On ExploitBench Plus, OpenAI's own benchmark for turning a known vulnerability into arbitrary code execution in Chrome's renderer, the company reports 82.7% for GPT-6.2 Cyber, 63.5% for Gemini Titanium and 36.5% for Mythos 5.2. All Daybreak Red customers also get GPT-6.3 Astra with fewer refusals, and a larger group is invited to Daybreak Blue to test GPT-6 Astra and GPT-6.1 Sol with fewer cybersecurity refusals, with wider access planned in the new year.
Source: [OpenAI](https://openai.com/index/introducing-gpt-6-2-cyber/) · ✅

## W3C discloses an intrusion through its HTML validator service and resets all account passwords

W3C says an attacker exploited a vulnerability in the Nu HTML Checker, the service behind its HTML validator, to run commands on its servers on 19 December, then spent the next 32 hours moving to other internal systems using SSH keys and system passwords found along the way. W3C detected the intrusion on 20 December after an alert about an access token it had not created, and cut access the same day. It treats hashed account passwords, internal databases including member and participant records, staff and board mailboxes, source code and credentials as exposed; it reset all account passwords as a precaution, says it has no evidence so far that the data has been misused, and found that specifications and published documents were not changed.
Source: [W3C](https://www.w3.org/blog/2026/security-incident-of-19-20-december-2026/) · ✅

## OpenWrt 25.12.7 fixes a critical flaw that allowed unauthenticated root commands

The new OpenWrt service release fixes three uHTTPd advisories; the critical one (CVSS 9.8) is heap corruption in the `list` method of the `/ubus` JSON-RPC endpoint used by the LuCI web interface, and the reporter demonstrated running commands as root on 25.12.6 without authentication. uhttpd is enabled by default with LuCI, but the default firewall blocks access from the WAN, so an attacker needs LAN access or access from another network allowed to reach the web interface. The other fixes cover a denial of service in LuCI/CGI handlers and a low-severity heap over-read; no CVEs are assigned yet, and OpenWrt has requested them.
Source: [OpenWrt announce list](https://lists.openwrt.org/pipermail/openwrt-announce/2026-December/000092.html), [LWN](https://lwn.net/Articles/1115634/) · ✅

## FTC, Pennsylvania and Utah sue Roblox and its CEO over child safety

The FTC, Pennsylvania's attorney general and Utah's Division of Consumer Protection sued Roblox Corporation and co-founder and CEO David Baszucki in federal court in Utah, after a 2-0 Commission vote. They allege Roblox put children at risk of online sexual predation by prioritizing engagement, claimed to filter all text chat when it does not in numerous places, made parental controls hard to use, and collected personal information from children under 13 without notifying parents or getting verifiable parental consent, which they say violates COPPA. According to the FTC, until November 2024 users of any age could chat with any other user by default.
Source: [FTC](https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-states-sue-roblox-putting-children-risk-online-sexual-predation-deceiving-users-about-safety) · ✅

## OpenAI opens Voyager, a selective early-access program, with GPT-Ada as its first model

Voyager gives a small group of companies and research organizations early access to emerging capabilities, granted by use case; its first model, GPT-Ada, can be used in Codex, the API and partner platforms. OpenAI's system card, dated 21 December, says GPT-Ada meets the Critical threshold for cybersecurity and the High threshold for biological and chemical risk and for AI self-improvement. In an internal test described by OpenAI, about 70 GPT-Ada agents directed by one engineer built a JavaScript engine over two days, using more than 3,000 agent-hours.
Source: [OpenAI Voyager](https://openai.com/index/voyager/), [GPT-Ada system card](https://deploymentsafety.openai.com/gpt-ada) · ✅

## Satya Nadella argues AI is raising the cost of cyber defense for everyone

In an essay dated 20 December on his personal blog, Nadella argues that AI finds vulnerabilities faster than they can be fixed and that frontier advances raise defense costs for everyone. He wishes labs would put more effort into defensive approaches such as verification by design, instead of searching binaries for exploits, and imagines a cyber model system for defenders priced at the cost of compute. He also cites Jamie Dimon, who compared paying frontier labs for cyber defense to "buying a fire extinguisher from the arsonists".
Source: [Satya Nadella — Scratchpad](https://snscratchpad.com/posts/the-asymmetry-of-fire/) · ✅
