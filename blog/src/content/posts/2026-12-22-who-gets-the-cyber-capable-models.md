---
title: "Who Gets the Cyber-Capable Models"
type: article
date: 2026-12-22
status: published
publishedAt: 2026-12-22T12:00:00+03:00
tags: [ai, security, policy]
summary: "Anthropic, OpenAI and Microsoft's CEO set out different answers within two days to who should get AI models that are good at cyber work."
deck: "Anthropic ships with classifiers and a verification program, OpenAI hands its strongest exploit model to vetted customers, and Satya Nadella asks labs to favor defense"
readingMinutes: 5
motif: lock
---
Within two days, Anthropic, OpenAI and Microsoft's CEO gave three different answers to the same question: who should be allowed to use models that are good at finding and exploiting software flaws?

On 21 December Anthropic released Claude Opus 5.6 and Sonnet 5.6 with cybersecurity <dfn title="A system that sorts requests into categories, often used to spot and block certain kinds of tasks.">classifiers</dfn> and a Cyber Verification Program for defensive work [1]. The same day, OpenAI gave select customers of its Daybreak Red program GPT-6.2 Cyber, which it calls "our strongest model for finding exploits" [4], and published a system card rating a separate model, GPT-Ada, as meeting its Critical threshold for cybersecurity [6]. A day earlier, Satya Nadella had argued on his personal blog that labs should put more of their effort into defense [7].

Yesterday's Deep Dive looked at Anthropic's plan, announced on 18 December, to block help with LLM-pretraining research in its next Opus model. That plan is not repeated here. What follows is about access: the release terms, the gates and the argument around them.

## Background

All three positions deal with the same kind of capability: models that can find exploits, patch bugs and test patches. The difference is in who gets that capability, on what terms, and how much effort labs should put into it.

Each company draws the line in a different place. Anthropic releases its new models broadly and filters requests. OpenAI keeps its strongest cyber model behind programs for selected customers. Nadella questions how much exploit-finding work labs should do in the first place.

## What changes

**Anthropic: broad release, filtered requests.** Both new models are available on all platforms, including AWS, Google Cloud and Microsoft Foundry [1]. The launch page says Anthropic held back the general release of Opus 5.6 to strengthen its safeguards first [1]. For cybersecurity, the models use the same classifiers as previous Claude models, which block tasks such as writing exploits; defensive work goes through the Cyber Verification Program [1]. Other safeguards redirect some requests to earlier models: biology requests go to an earlier model, and queries on cryptography, number theory, complexity theory and quantum algorithms can be sent to Opus 5.5 or Sonnet 5.5 [1]. An LLM-pretraining-research classifier that applies only to Opus 5.6 reroutes to Opus 5.5 and, Anthropic says, is "not intended to block general coding work" [1].

The release also changes data terms. Opus 5.6 requires data retention by default, directly or through a cloud provider [1][2]. Eligible enterprise customers can still use it with <dfn title="An arrangement in which a service does not keep a customer's prompts and outputs after processing them.">zero data retention</dfn> (ZDR) [1]. On the Claude API, ZDR customers who are not eligible to keep ZDR with Opus 5.6 get errors until they turn retention on [2]. Self-serve Claude Platform data is kept for 30 days and then deleted, except in limited cases [1]. In GitHub Copilot, Opus 5.6 is off by default for all organizations except eligible ZDR-enrolled enterprises; admins of other organizations must review a data retention notice before enabling it [3].

**OpenAI: tiers of trusted access.** OpenAI describes GPT-6.2 Cyber as a model for finding exploits, patching the related bugs and <dfn title="Attacking your own system on purpose to find weaknesses before someone else does.">red-teaming</dfn> the robustness of its own patches [4]. It goes to select Daybreak Red customers, including through Amazon Bedrock [4]. On ExploitBench Plus, OpenAI's own benchmark for turning a known vulnerability into arbitrary code execution in Chrome's renderer, OpenAI reports 82.7% for GPT-6.2 Cyber, 63.5% for Gemini Titanium and 36.5% for Mythos 5.2 [4]. These are company-reported results.

The fewer-refusals changes apply to other models. All Daybreak Red customers get GPT-6.3 Astra with fewer refusals, though it still restricts certain offensive tasks [4]. A larger set of people and companies is invited to Daybreak Blue to test GPT-6 Astra and GPT-6.1 Sol with fewer cybersecurity refusals; wider Blue access is planned for the new year [4]. A pilot called Daybreak for Cryptography is meant to extend trusted access [4].

Voyager is a separate program. It gives a small group of companies and research organizations early access to emerging capabilities, granted by use case, starting with GPT-Ada in Codex, the API and partner platforms [5]. The system card, dated 21 December, says GPT-Ada meets the Critical threshold for cybersecurity, and the High threshold for biological and chemical risk and for AI self-improvement [6]. Among its cyber results, OpenAI lists 91.44% pass@1 on SEC-Bench Pro and 100% mean capability credit on ExploitBench V8 [6]. On the Voyager page, OpenAI says a fleet of about 70 GPT-Ada agents at a time, directed by one engineer, worked over two days, more than 3,000 cumulative agent-hours, to build a JavaScript engine [5]. These are OpenAI's internal results.

**Nadella: change what labs build.** In his essay, Nadella argues that AI finds vulnerabilities faster than they can be fixed and that frontier advances raise defense costs for everyone [7]. He wishes labs would spend more effort on defensive approaches such as verification by design, and less on searching binaries for exploits [7]. He cites Jamie Dimon, who compared paying frontier labs for cyber defense to "buying a fire extinguisher from the arsonists" [7]. He also imagines a cyber model system for defenders priced at the cost of compute, framed as a wish rather than a plan [7]. The essay does not mention OpenAI's release.

## Who it affects

- **Security teams outside the programs.** On Claude, the cyber classifiers block tasks such as writing exploits, with the Cyber Verification Program as the route for defensive work [1]. At OpenAI, GPT-6.2 Cyber is limited to select Daybreak Red customers [4].
- **Vetted OpenAI customers.** Daybreak Red customers get GPT-6.3 Astra with fewer refusals; Daybreak Blue testers get fewer cybersecurity refusals on the models they test [4].
- **Enterprises with ZDR agreements.** Eligible ones can use Opus 5.6 with ZDR; on the API, others get errors until they turn retention on [1][2].
- **Copilot admins.** Outside eligible ZDR-enrolled enterprises, Opus 5.6 stays off until an admin reviews the data retention notice and enables it [3].

## Open questions

- **How will selection work?** Daybreak Red access is for select customers and Voyager access is granted by use case [4][5]; these posts do not spell out the criteria.
- **Will independent tests match the benchmarks?** The ExploitBench Plus and system-card figures come from OpenAI [4][6].
- **How well will the classifiers separate defense from attack?** The Cyber Verification Program exists for defensive work [1]; how often it is needed is not stated.
- **Will any lab take up Nadella's idea?** For now it is a wish in an essay, not a product [7].

## Sources

1. Anthropic — "Introducing Claude Opus 5.6 and Sonnet 5.6", 21 December 2026: https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6
2. Claude changelog — Opus 5.6 data retention: https://claude.com/changelog/claude-opus-5-6-data-retention
3. GitHub Changelog — Claude Opus 5.6 and Claude Sonnet 5.6 in GitHub Copilot, 21 December 2026: https://blog.github.com/changelog/2026-12-21-claude-opus-5-6-and-claude-sonnet-5-6-in-github-copilot/
4. OpenAI — "Introducing GPT-6.2 Cyber", 21 December 2026: https://openai.com/index/introducing-gpt-6-2-cyber/
5. OpenAI — "Introducing OpenAI Voyager": https://openai.com/index/voyager/
6. OpenAI — GPT-Ada system card, 21 December 2026: https://deploymentsafety.openai.com/gpt-ada
7. Satya Nadella — Scratchpad, "The asymmetry of fire", 20 December 2026: https://snscratchpad.com/posts/the-asymmetry-of-fire/
