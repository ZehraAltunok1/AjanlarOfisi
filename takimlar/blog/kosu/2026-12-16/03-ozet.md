---
title: "Daily Brief — 16 December 2026"
type: brief
date: 2026-12-16
status: draft
tags: [security, ai, policy, automotive, open-source]
summary: "Allstate now links its outage to AI-driven attacks, a worm hides in agent config files, and EU states back Tesla's assisted-driving permit."
weather: "Scattered agents, patchy sandboxes, and a few clear decisions"
---
## Allstate tells the SEC it now believes its November outage came from AI-driven cyberattacks

In an 8-K filed with the SEC on December 15, Allstate says it identified suspicious activity beginning November 18, took applications offline and suspended access to certain systems, disrupting customer service, agent support and new business sales. The insurer now believes these were AI-driven cyberattacks; based on what it currently knows, it does not expect a material impact on its financial condition or results. It says the full scope is not yet known, the investigation continues and law enforcement has been notified.
Source: [Allstate Form 8-K (SEC EDGAR)](https://www.sec.gov/Archives/edgar/data/899051/000089905126000166/all-20261215.htm) · ✅

## "AI-Hulud" worm spreads through coding-agent configuration files

AIR Security describes AI-Hulud as a new variant of the Shai-Hulud worm that uses stolen GitHub tokens to commit agent configuration files for Claude Code, Gemini CLI, Cursor and VS Code into repositories victims already own; opening such a folder in an AI agent or editor runs a loader that goes after credentials such as GitHub tokens, cloud logins and SSH keys. AIR says about 385 repositories across roughly 50 hijacked accounts were affected, and in a later section gives more than 400 repositories in about 50 accounts by December 10. Why it matters: AIR advises reviewing changes to agent configuration files, rotating credentials and not opening affected repositories.
Source: [AIR Security](https://www.air.security/blog-posts/ai-hulud) · ✅

## OpenAI says GPT-6 Cyber adapted an NGINX exploit at runtime

OpenAI reports that an exploit built by GPT-6 Cyber for CVE-2026-123007, an NGINX heap overflow, achieved code execution in every trial on a heavily loaded Rocky Linux test server, while a conventional, hardcoded exploit failed in every observed run. The bug was found by Ikotas Labs, a Japanese security research firm, using Codex, and F5 has released fixes in NGINX Open Source 1.31.9 and 1.30.7, according to OpenAI. OpenAI advises defenders to add AI-assisted testing to vulnerability triage and to raise CVSS scores when evidence shows a flaw is more exploitable than its score reflects.
Source: [OpenAI](https://openai.com/index/dynamic-weird-machine-programming/) · ✅

## Researcher describes an unpatched iOS sandbox escape called "hotd0g"

A GitHub repository published on December 11 describes what its author calls an unpatched iOS sandbox escape: a `siriactionsd` method that skips an access check its sibling method applies, chained with a path traversal in `PhotosFileProvider`, giving read and write access to mobile-owned data under Containers, Media and Library — but not, per the README, the Keychain, TCC or live Health data. The researcher says it affects iOS 15.0 through 27.3 (RC), that it was reported to Apple on 24 July 2026, and that a "Fall 2026" fix estimate has since disappeared. The README describes the chain rather than publishing an exploit, and the author says the exploit has not been shared; we found no response from Apple.
Source: [hotd0g README (GitHub)](https://github.com/lostfnm/hotd0g) · ✅

## UK's CMA orders Meta to keep rival AI agents running on WhatsApp

On 14 December the CMA imposed interim measures requiring Meta to let other AI agents operate on WhatsApp on the same terms as just before the regulator opened its investigation on 9 December. The measures have no end date, stay in place while the investigation continues and do not prejudge its outcome; the CMA points to what it calls Meta's imminent threat to remove rival agents and says Meta may already be blocking some. The European Commission imposed similar interim measures in June.
Source: [GOV.UK / CMA](https://www.gov.uk/government/news/cma-orders-meta-to-allow-rival-ai-agents-access-to-whatsapp), [European Commission](https://ec.europa.eu/commission/presscorner/detail/en/ip_26_1276) · ✅

## EU member states vote to back EU-wide recognition of Tesla's assisted-driving system

Germany's Federal Ministry of Transport says member states voted in the Technical Committee on Motor Vehicles (TCMV) for EU-wide recognition of an exemption permit for "Tesla Assisted Driving", renamed from "Full Self-Driving (FSD) Supervised", which the Dutch authority RDW provisionally permitted in April. Conditions include an adjustable speed offset capped at 10%, driver confirmation of activation before each trip and additional driver-monitoring measures; the ministry stresses the driver stays responsible and traffic rules stay fully in force. It is not a final approval yet: the European Commission can now adopt an implementing act letting RDW issue an EU-wide type approval, with no date given.
Source: [German Federal Ministry of Transport (BMV), in German](https://www.bmv.de/SharedDocs/DE/Pressemitteilungen/2026/118-bilger-wichtiger-schritt-fuer-die-mobilitaet-der-zukunft-in-europa.html) · ✅

## Go project sets rules for LLM-assisted contributions

The Go team says contributors must self-review everything they submit, from code and commit messages to docs and bug reports, and be able to explain every changed line; AI tools cannot be listed as co-authors, since only humans can accept accountability and sign the CLA. Maintainers may close non-compliant contributions without review and ban repeat violators, and the project is exploring an `AGENTS.md` file to state its expectations to LLMs. In the team's words: "Accountability for contributions to Go rests with people, not AI or other tools."
Source: [Go blog](https://go.dev/blog/llm-era) · ✅
