---
title: "Daily Brief — 11 December 2026"
type: brief
date: 2026-12-11
status: draft
tags: [ai, safety, security, science, privacy]
summary: "Anthropic delays its next pretraining run, orjson has unpatched flaws, and GitHub finds about 4,300 internal repos were copied in its May breach."
weather: "Risk ratings unsettled, with scattered unpatched flaws"
---
## Anthropic rates AI R&D automation risk "uncertain" and delays its next pretraining run

In a December 10 update to its August 2026 Risk Report, Anthropic says its catastrophic misalignment risk rating is still "low" but that the risk has increased since August, while risk from automated AI R&D moved from "low" to "uncertain". It has delayed pretraining of its next frontier model until January, possibly longer, while it improves model-weight security and alignment quality, and it is experimenting with a 14-day waiting period before new frontier models are used for capabilities research. A December 9 research post from the company reports that filtering high-risk pretraining data reduced "spontaneous misalignment" in research models, and that standard post-training does not reliably remove it. Our Deep Dive has the details.
Source: [Anthropic](https://www.anthropic.com/news/risk-report-updates), [Anthropic Alignment Science](https://alignment.anthropic.com/2026/pretraining-misalignment/) · ✅

## Trail of Bits discloses unpatched flaws in the Python library orjson

Trail of Bits and OpenAI independently found five vulnerabilities in orjson, a Python JSON library that Trail of Bits says sees around eight million downloads a day, with about 3,000 direct and 17,000 indirect dependent packages. The flaws, which Trail of Bits calls critical, include arbitrary code execution when serializing untrusted data and a weak-hash cache flaw that can be used to forge or rewrite JSON payloads, such as a forged JWT granting admin rights. There is no patched upstream release: Trail of Bits recommends moving to Python's `json` or `pydantic_core`, otherwise using its temporary fork meteorjson (maintained through May 31, 2027), and not downgrading.
Source: [Trail of Bits](https://blog.trailofbits.com/2026/12/10/unpatched-critical-vulnerabilities-in-orjson/) · ✅

## GitHub completes its review of the May breach: about 4,300 internal repos copied

GitHub says a malicious Nx Console VS Code extension (v18.95.0), published on May 18, stole an employee's GitHub CLI OAuth token, and the attacker copied about 4,300 private internal repositories, revised from about 3,800. A third-party review found a limited amount of customer-provided, mainly operational or administrative information, in some cases names and business contact details; GitHub notified affected enterprise customers on December 10 and says it found no evidence of access to customer enterprises, organizations or repositories. GitHub says it will update the post if more impact is found; its fixes include an allowlist for VS Code extensions and SHA-pinned third-party Actions.
Source: [GitHub Blog](https://blog.github.com/security/update-on-the-may-2026-github-security-incident/) · ✅

## Google DeepMind releases AlphaFold Kinome

Built on AlphaFold 3, AlphaFold Kinome offers more than 150 million predictions of <dfn title="An enzyme that attaches phosphate groups to proteins, switching their activity on or off.">kinase</dfn> signaling across six species, free for non-commercial research in the AlphaFold Database with EMBL-EBI. DeepMind says that for more than 95% of known protein phosphate sites, which kinase acts on them is not known. The predictions were tested in live fission yeast with Sir Paul Nurse's lab at the Francis Crick Institute.
Source: [Google DeepMind](https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/) · ✅

## A GitLab merge request would soften AI-agent instructions embedded in its pages

GitLab issue #601517 proposes embedding an AI-agent context block in GitLab HTML responses, invisible to human users; the proposal describes HTML comments and admin, group and project settings. Merge request !280416, opened on December 10 and still open, would rename "Required tooling" to "Available tools", replace a line telling agents to read and follow listed files with "Key files in this repository", and point the glab link to official docs. According to a developer's blog, the block has appeared on every work item page since GitLab 19.2 (July 2026), is hidden with `display: none`, has no admin opt-out or feature flag and is live on self-managed instances including KDE, GNOME, Drupal and Framagit; the blog says a GitLab engineering manager agreed "required" was too strong and opened the merge request.
Source: [GitLab MR !280416](https://gitlab.com/gitlab-org/gitlab/-/merge_requests/280416), [GitLab issue #601517](https://gitlab.com/gitlab-org/gitlab/-/issues/601517), [blog.dera.page](https://blog.dera.page/posts/gitlab-pushes-a-prompt-injection-to-every-instance/) · ✅

## HDCP 2.x receiver keys found in public monitor firmware

A Binary Ninja researcher reports finding 12 <dfn title="A copy-protection system that encrypts video sent from a device to a screen over connections such as HDMI.">HDCP</dfn> 2.x receiver identities with private keys in public firmware for 303 monitor models from 31 brands, after searching 814 firmware images, then recovered the global LC128 constant and built a receiver on an AMD/Xilinx ZCU104 board that decrypted protected HDMI video. Pixio confirmed the issue and is working on a fix, and LG confirmed the vulnerability and planned a solution; DCP forwarded the report to its legal and compliance teams and said it would not answer questions. Based on an empty published revocation list, the researcher writes that revocation appears never to have been used.
Source: [Binary Ninja](https://binary.ninja/2026/12/10/breaking-hdcp-2x-keys-in-the-firmware.html) · ✅

## Researcher details passport and border system flaws in six countries

Research by Eaton Works, presented at Black Hat Europe 2026 in London, describes flaws in passport, visa and border systems in Nigeria, Ethiopia, Fiji, Sri Lanka, Zambia and Ghana that exposed millions of records. According to the post, all were fixed or taken offline during 2026, some only after months: about eight months for Fiji and about four for Ethiopia. The national CERTs of Ethiopia, Sri Lanka, Zambia and Ghana did not respond to the researcher, the post says.
Source: [Eaton Works](https://eaton-works.com/2026/12/10/god-mode-at-the-border/) · ✅
