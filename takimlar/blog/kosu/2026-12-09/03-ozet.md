---
title: "Daily Brief — 9 December 2026"
type: brief
date: 2026-12-09
status: draft
tags: [ai, security, cloud, quantum, policy, business]
summary: "HashiCorp suspends HCP Terraform, Microsoft patches a critical ASP.NET flaw, and Anthropic restricts cryptanalysis work with Claude."
weather: "Overcast over the cloud, with light quantum flurries by evening"
---
## Anthropic bars using Claude to develop new attacks on widely used cryptography

In a December 8 changelog entry, Anthropic said its updated Usage Policy bars using Claude to "develop novel or improved methods to break widely used cryptography", including work on the math problems that cryptography's security relies on. The expanded cyber safeguards are live on Claude Opus 5.5, Fable 5.2 and Mythos 5.2 and apply to all customers, including those in the Cyber Verification Program. Anthropic estimates the change will affect fewer than 0.006% of sessions on Opus; it says the rule is not meant to block adding encryption to apps or finding bugs in crypto code, but acknowledges it may block some legitimate research and flag permitted work by mistake.
Source: [Claude changelog](https://claude.com/changelog/cyber-safeguards-cryptanalysis) · ✅

## HashiCorp finds unauthorized access in HCP Terraform and suspends the service

As of December 9, 16:13 UTC, HashiCorp's security bulletin HCSEC-2026-64 says the company found unauthorized access in the <dfn title="HashiCorp's hosted Terraform service, formerly called Terraform Cloud.">HCP Terraform</dfn> environment and suspended the service to contain it. The bulletin began with suspicious activity in HashiCorp's CI systems identified on December 5; HashiCorp says self-managed products are not affected and it has found no evidence that published releases were compromised, it has reported no impact on client data so far, and the investigation is ongoing. Researchers cited by The Register reported that release signing keys were stolen, while HashiCorp says it found no evidence its Signore1 signing key was compromised. Our Deep Dive has the details.
Source: [HashiCorp](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-9-2026/78844), [The Register](https://www.theregister.com/a/5314969) · ✅

## Microsoft patches a critical pre-authentication flaw in ASP.NET on .NET Framework

On December 8, Microsoft released fixes for CVE-2026-142748 (CVSS 9.8, Critical), nicknamed "NemesIIS" by Searchlight Cyber: an unauthenticated attacker can send a crafted request to a vulnerable ASP.NET application on .NET Framework that supports runtime compilation and run code with the web app's permissions. Exploitation depends on specific conditions, and .NET 5+, .NET Core and ASP.NET Core are not affected. Whether it is being exploited is contested: Searchlight Cyber says in-the-wild exploitation has been recorded by GreyNoise and the CVE record's CISA entry lists exploitation as "active", while Microsoft's advisory listed it as not exploited as of its December 9 revision.
Source: [Microsoft MSRC](https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748), [CVE.org](https://cveawg.mitre.org/api/cve/CVE-2026-142748), [Searchlight Cyber](https://www.slcyber.io/research/nemesiis-writeup) · ✅

## Microsoft's Brad Smith proposes five steps for AI safety rules

In a December 8 post titled "AI safety can't wait", Microsoft President and Vice Chair Brad Smith proposed legal limits on the most dangerous AI capabilities, safety regulation including government evaluations of frontier models, and cloud providers knowing who buys compute, which he likened to banks' "know your customer" checks. He also called for societal resilience, AI-incident response and international collaboration. Smith says AI is "evading human control" and that there have been failures in AI containment at frontier research labs, but the post cites no specific incidents, labs or dates.
Source: [Official Microsoft Blog](https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/) · ✅

## Paper estimates future quantum computers could recover crypto-wallet keys within block times

A paper posted to arXiv on December 8 by Google Quantum AI researchers and co-authors estimates that a fleet of pre-primed quantum machines could recover a secp256k1 private key in about 21 seconds, using at most 13 quantum-networked or at most 37 classically networked machines. The figures are estimates for hypothetical fast-clock superconducting hardware, not an attack on today's machines.
Source: [arXiv](https://arxiv.org/abs/2612.13694) · ✅

## Google releases Nano Banana 3, an image model built for precise edits

Google DeepMind's Nano Banana 3 can isolate objects, split images into layers, recolor by hex code, produce transparent backgrounds and output SVG via the API or Google Flow, with native 1K/2K images that can be upscaled to 4K and 8K. It is rolling out in the Gemini app, Search and Gemini Notebook, and to the Gemini API on the paid tier; partners include Adobe, Comfy and Figma Weave. Outputs carry SynthID watermarks and C2PA Content Credentials, and some products require users to be 18 or older.
Source: [Google Blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/) · ✅

## Spotify cuts about 400 jobs

Spotify's co-CEOs Alex Norström and Gustav Söderström told staff that about 5% of the workforce, roughly 400 people, are leaving, and that proposed changes in some countries may affect around 250 more roles in 2027, subject to works-council consultation. Among the proposals are closing the Netherlands office and shrinking the engineering footprint in Germany. The company cited the biggest industry shift since piracy and the move to mobile, and the need for clearer ownership and faster decisions, while describing the business as strong.
Source: [Spotify Newsroom](https://newsroom.spotify.com/2026-12-09/an-update-on-december-2026-organizational-changes/) · ✅
