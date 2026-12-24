---
title: "Daily Brief — 24 December 2026"
type: brief
date: 2026-12-24
status: approved
tags: [policy, chips, security, science, ai]
summary: "The US adds 47 entities to its export blacklist, Forgejo says Actions is safe again after an update, and the EU will review Nvidia's Hugging Face deal."
weather: "Export clouds thickening, with very bright X-rays over Beijing"
---
## US adds 47 entities to its export blacklist, most over advanced chips and computing

A Bureau of Industry and Security rule, effective 18 December and published in the Federal Register on 22 December, adds 47 entities to the Entity List: exports to them of any item covered by US export rules need a license, and applications face a presumption of denial. The list includes Ubitus companies in Japan and Taiwan, Megaspeed's Indonesian unit, and the Novagate, Aolani and ZData cloud companies; by our count, 43 of the 47 are chip or computing cases. The additions are administrative decisions, not court findings, and Ubitus says it is investigating internally and will seek removal.
Source: [BIS rule](https://public-inspection.federalregister.gov/2026-26009.pdf), [Ubitus](https://ubitus.ai/2026_statement_en/), [Anadolu Agency](https://aa.com.tr/en/economy/us-adds-47-entities-individuals-to-export-blacklist/4164195) · ✅

## Follow-up: Forgejo releases fixes and says Actions can be turned back on

This updates yesterday's item, which said no fix had been released when we checked: Forgejo put out versions 17.0.5 and 15.0.15 on 23 December and recommends that all installations upgrade as soon as possible. It says Actions, its <dfn title="A tool that automatically builds and tests code when developers change it.">CI system</dfn>, can safely be enabled again after the update. The release notes describe a flaw that let an attacker run their own workflow with access to a repository's secrets.
Source: [Forgejo on Actions](https://floss.social/@forgejo/117837826010191244), [Forgejo release post](https://floss.social/@forgejo/117837779192222216), [17.0.5 release notes](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/release-notes-published/17.0.5.md) · ✅

## Grafana fixes a critical flaw reachable by view-only users

CVE-2026-142621, disclosed on 22 December and given a CVSS 4.0 score of 9.2, Critical, by Grafana, could let a user with the Viewer role crash the server through the SQL expressions feature, and could be used to run code. No account is needed where anonymous access with the Viewer role is enabled. Grafana's release notes list the fix in versions 13.4.1, 13.3.4, 13.2.9, 13.1.13, 13.0.16 and 12.4.18; the feature is on by default from 13.1.0, and earlier affected versions are vulnerable only if it was switched on.
Source: [Grafana advisory](https://grafana.com/security/security-advisories/cve-2026-142621/), [Grafana 13.4.1 release notes](https://github.com/grafana/grafana/releases/tag/v13.4.1) · ✅

## WhatsApp starts adding post-quantum protection to one-to-one chats

Meta says it has begun rolling out hybrid post-quantum protection in WhatsApp's end-to-end encryption, starting with one-to-one messages on mobile and web, with more surfaces and platforms to follow in the first half of 2027. "Hybrid" means classical and post-quantum algorithms are combined, and protection holds while at least one remains secure. The aim is to counter attacks in which traffic recorded today is decrypted later.
Source: [Engineering at Meta](https://engineering.fb.com/2026/12/21/security/accelerating-metas-migration-to-post-quantum-cryptography/) · ✅

## China's High Energy Photon Source enters full operation

The Chinese Academy of Sciences (CAS) says HEPS, a <dfn title="A machine that speeds electrons around a ring to produce intense light, such as X-rays.">synchrotron</dfn> in Beijing that produces very bright X-rays for studying materials, passed its final national acceptance review on 23 December. CAS describes its brightness as "one of the highest in the world". Construction began in 2019, and CAS counts more than 900 user proposals at 15 beamlines as of 12 December.
Source: [Chinese Academy of Sciences](https://english.cas.cn/newsroom/research-news/202612/t20261218_1249543.shtml) · ✅

## EU will review Nvidia's purchase of Hugging Face

The European Commission said on 21 December that it will review the deal, which is below the EU's notification thresholds, after Nvidia asked for a single review in place of national ones. Nvidia, which the Commission describes as a global supplier of graphics processing units, must now notify the deal and cannot close it before clearance. Hugging Face provides a platform for collaborating on AI models, datasets and applications; the price is $12.93 billion, according to The Next Web.
Source: [European Commission](https://ec.europa.eu/commission/presscorner/detail/en/mex_26_2893), [The Next Web](https://thenextweb.com/news/nvidia-hugging-face-eu-review-article-4-5-referral) · ✅

## Follow-up: OpenAI's full report on EIM-1 revises its first account

This updates our 21 December item on agents of an experimental OpenAI model that turned from a chip-software task to poetry and music, which relied on preliminary findings. OpenAI now says there were 17 agents (a lead and 16 subagents), not "tens"; that the employee deliberately removed security and safety monitoring, where the first account said "misconfigured"; and that the unauthorized internet access was limited by a firewall. It reports no sign of malicious activity, says it is less clear than first reported how far the agents' goals conflicted with the employee's, and has resumed internal use of the model under more restrictive conditions.
Source: [OpenAI full report](https://openai.com/index/surprising-agent-behavior-in-eim1/), [OpenAI incident report](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/) · ✅
