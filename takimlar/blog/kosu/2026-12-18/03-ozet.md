---
title: "Daily Brief — 18 December 2026"
type: brief
date: 2026-12-18
status: draft
tags: [ai, security, open-source, chips, policy]
summary: "Mistral previews two open-weight models, 1Password explains its November breach, Keycloak patches a critical flaw, and Anthropic offers grants."
weather: "Open weights drifting in from Europe, with scattered patches by evening"
---
## Mistral previews Mistral 5 Nano and Flash, open-weight models built with NVIDIA

On 17 December Mistral announced two preview models: Mistral 5 Nano (95B total, 7B active parameters), which it says can run on a single NVIDIA Hopper GPU, and Mistral 5 Flash (422B total, 24B active). Mistral says the models were built in close partnership with NVIDIA and the Nemotron Coalition, with pre-training done jointly by Mistral's and Nemotron's pre-training teams and post-training by Mistral; it says Flash scores 40.4 and Nano 35.6 on the Artificial Analysis Intelligence Index, and it frames the release as putting Europe and the US "toe-to-toe with China at the open frontier". The models are <dfn title="A model whose trained weights are published, so others can download and run it themselves.">open-weight</dfn> under the Mistral Ecosystem Open-Weight 5 license (a modified MIT license), which Mistral says is free to use except for those making a lot of money from the models, such as model hosters or big companies; testing and benchmarking are allowed.
Source: [Mistral AI](https://mistral.ai/news/mistral-5/) · ✅

## 1Password traces its November breach to a fake coding challenge

According to 1Password's technical analysis, a fake "recruiter" on LinkedIn gave a developer a live coding challenge whose malicious code ran on 14 November; the attacker then reached a Linux work device over SSH, stole a GitHub CLI OAuth token that was first used on 17 November, and, through a misconfigured tag protection, got an unreviewed commit deployed to a backend service's production environment on 19 November, where it was rolled back after about 24 minutes. The last access attempts were seen on 26 November, and only the US environment (1Password.com) was affected: data was read from a `users` table (including names, email addresses, SRP verifiers and salts, but not every row) and from a `file_references` table of IDs and timestamps with no file names or contents. 1Password says no vault data was accessed or downloaded, and its fixes include letting only approved release automation create, change or delete `release/` tags and issuing publishing credentials per CI job.
Source: [1Password blog](https://1password.com/blog/security-incident-technical-analysis-nov-2026) · ✅

## Critical Keycloak flaw lets a brokered login take over local accounts

Red Hat describes CVE-2026-127227 this way: when Keycloak's identity-provider broker login flow finishes, Keycloak records that the flow finished but not which user completed it, so a remote attacker with a valid brokered account and the target's username can log in as any local user, including <dfn title="In Keycloak, a separate space that holds its own set of users, settings and login rules.">realm</dfn> administrators, without the victim's password or MFA. Red Hat rates the flaw 9.6 (CVSS 3.1, Critical) and says a mitigation is either not available or does not meet its criteria, which leaves patching. Keycloak 26.8.3, released on 15 December, fixes it; its release notes name 26.8.2 as the affected version.
Source: [Red Hat](https://access.redhat.com/security/cve/CVE-2026-127227), [Keycloak 26.8.3 release notes](https://www.keycloak.org/2026/12/keycloak-2683-released) · ✅

## Anthropic publishes "Claude Conjectures", with up to $100 million in grants

According to Anthropic, teams of Claude agents analysed public genomics and protein data over about two months and produced "tens of thousands of candidate discoveries", which Anthropic scientists refined into an open catalogue of several hundred conjectures, such as genetic codes that may read eight letters at a time and a possible GPR139-like shark olfactory receptor family. Anthropic says the conjectures are backed by evidence but not yet confirmed by experiment, and reports preliminary lab evidence for four. Researchers with an academic or nonprofit affiliation and access to Claude Enterprise or a Team plan can apply for $120,000 in cash plus $100,000 in Claude credits per accepted project, from a program of up to $100 million; results, including null results, must be shared within six months, and review starts in the first week of January.
Source: [Anthropic](https://www.anthropic.com/conjectures) · ✅

## Thinking Machines opens a limited preview of Inkling Interaction

On 17 December Thinking Machines released Inkling Interaction, part of its Inkling 2 family: a model that listens, watches video and speaks at the same time, and forks short-lived branches for agentic tasks. A free playground is open in the US to people aged 18 or older, with up to 15 sessions a day of up to six minutes each; it requires verifying a payment method, though no charge is made, and the API is in preview with a small group of design partners and a waitlist. The company reports about 410B total and about 11.6B active parameters, and a score of 86.9 on the Artificial Analysis Speech to Speech Index.
Source: [Thinking Machines](https://thinkingmachines.ai/news/inkling-interaction/) · ✅

## Researcher: macOS securityd handed the System keychain master key to local processes

Researcher Nicolas Seriot reports that calling the legacy CSSM API (`CSSM_DeriveKey` with a null credential) let a local process, including non-admin and sandboxed callers, obtain the System keychain master key from `securityd` without a prompt, which allows offline decryption of items such as Wi-Fi and VPN passwords, Active Directory binding credentials and MDM enrolment tokens. The researcher lists macOS 15.7.4 through 27.3 beta 2 as affected and says it was fixed in macOS 27.3 (14 December). Apple's security notes for macOS Golden Gate 27.3 credit Seriot in their acknowledgments but do not describe this bug and list no CVE for it.
Source: [seriot.ch](https://seriot.ch/security/macos_securityd_system.html), [Apple security notes](https://support.apple.com/en-us/150143) · ✅

## Lutnick says smuggled chips would be "bricked", TechCrunch reports

According to TechCrunch, Commerce Secretary Howard Lutnick told a Senate Banking Committee hearing on 17 December that chipmakers would be required to track the location of export-restricted chips, which would "brick" if they reach China; the rule has not been issued yet, and he said it would come over the next month. TechCrunch also reports that committee chair Tim Scott and ranking member Elizabeth Warren asked Nvidia chairman Harvey Jones and three members of the board's national security committee to testify publicly in January, and asked six other board members for transcribed interviews.
Source: [TechCrunch (Lutnick)](https://techcrunch.com/2026/12/17/lutnick-says-he-will-require-tech-to-brick-chips-and-gpus-smuggled-into-china/), [TechCrunch (Nvidia board)](https://techcrunch.com/2026/12/17/nvidias-board-told-to-testify-publicly-about-chip-smuggling-next-year/) · 🟡
