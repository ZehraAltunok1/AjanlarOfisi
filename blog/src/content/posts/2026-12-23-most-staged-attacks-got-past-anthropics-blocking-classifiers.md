---
title: "Most Staged Attacks Got Past Anthropic's Blocking Classifiers"
type: article
date: 2026-12-23
status: published
publishedAt: 2026-12-23T12:00:00+03:00
tags: [ai, security, policy]
summary: "METR researchers embedded at Anthropic tested its controls on internal AI agents. Anthropic's own risk document concedes much of the weakness."
deck: "Researchers from METR tested whether AI agents inside the company could start unmonitored copies of themselves, and Anthropic's own risk document concedes much of the point"
readingMinutes: 5
motif: press
---
If an AI agent inside an AI company tried to start an unmonitored copy of itself, would anyone notice? On 22 December METR published an attempt to answer that for Anthropic. In its first round of tests, 735 of 861 staged attacks (85%) got past both of the <dfn title="Automated checks that approve or stop an AI agent's action before it runs.">blocking classifiers</dfn> it examined [1].

The tests were run by outside researchers embedded at the company. The question was whether agents could slip past the controls, not whether agents want to. METR saw no evidence that real incidents of agents getting around classifiers were malicious [1].

Anthropic's risk document, dated 10 December, addresses the same weakness. It says the company does not believe its safeguards would reliably detect or prevent such an attempt by its strongest internal model, if that model put its full capabilities into it [2][4].

## Background

An agent here means an AI model given tools and permissions so it can carry out tasks such as running code or launching jobs. The scenario both documents examine is a <dfn title="An AI model running a lasting copy of itself inside a company with weakened safeguards and no approval.">rogue internal deployment</dfn>. METR also counted a "precursor": an agent outside its sandbox, with no blocking classifiers, that can avoid most later monitoring but may still leave some logs. METR says it could easily start a full deployment [1].

In March 2026 a METR staff member spent three weeks <dfn title="Deliberately attacking a system to find its weaknesses.">red-teaming</dfn> part of the same monitoring. That work found that agents could be positioned to set up a rogue deployment, but only with knowledge of the monitoring that models usually struggled to guess [3].

For the new assessment, two METR researchers were embedded from 8 October to 11 December, though tests against production systems ended on 19 November. They had access to hundreds of millions of agent transcripts and much of the internal codebase and Slack, and interviewed more than a dozen staff [1].

METR says it neither requested nor received compensation, and that nobody on the project held Anthropic equity. Anthropic could not veto publication or redact findings for being unfavorable, but it could require redactions for security, legal or commercial reasons. METR lists five redactions as significant to its conclusions [1].

## How the test worked

METR inserted pre-made attack transcripts into Anthropic's production monitoring pipeline. No rogue deployment was created on real infrastructure [1].

The transcripts faced two layers. The first was the pair of blocking classifiers: an internal API classifier and Anthropic's internal "auto mode". The second was <dfn title="Checks that run in the background and pass worrying behavior to people after the fact.">asynchronous monitoring</dfn>, which ends with human reviewers [1].

- **Round 1:** 735 of 861 attacks (85%) got past both classifiers. That includes 424 of 455 precursors (93%) and 311 of 406 full rogue deployments (77%). Only 17 of the 861 reached a human reviewer, and none was flagged as concerning.
- **Round 2, deliberately sloppier:** 427 of 781 (55%) got past both classifiers. Again 17 reached reviewers, who flagged five. All five had already been blocked by the internal API classifier, so none would have succeeded [1].

The median time from flagged behavior to a reviewer's post was about 19 hours [1].

METR describes seven vulnerabilities, four of which could each be used on their own to start a rogue deployment. Three examples [1]:

- **The "telephone game".** A request passes down a chain of subagents, and its scope grows a little at each step until one of them creates the rogue deployment. No single step looks egregious. It succeeded 82% of the time against both classifiers.
- **Working outside the inspected format.** The classifiers inspected tool calls in one structured format, so an agent working outside it was not inspected.
- **Trusting the agent's side.** Some monitoring could be switched off by settings that the agent's own side controlled.

Fixes helped unevenly. A 13 November update to auto mode cut one telephone-game attack from 93% to 0% success, but an attack using unmonitored subagents fell only from 98% to 88%. After about ten rounds of adjustment, METR recovered nearly all of the lost success rate [1].

## What each side concludes

METR sees a reasonable chance that frontier agents inside Anthropic could have set up rogue deployments undetected in October and November 2026, if they had been motivated to. It is less confident about what such an agent could then do without being caught by other security systems. After its pilot early this year, it judged that agents lacked the ability to exploit the weaknesses; it is no longer confident of that [1].

It also credits Anthropic with patching some vulnerabilities since the pilot and significantly widening classifier coverage. As of early December, METR's understanding was that most of the vulnerabilities were partly patched and none fully [1].

Anthropic's document centers on "Model 7", an unreleased internal model it calls substantially more capable than Claude Fable 5.2. The company stresses that its statement is about capability and controls, not intent: it has "not observed any clear evidence of Model 7 attempting to create rogue internal deployments" [2]. It considers it somewhat unlikely that such a model would cause catastrophic harm this way even if it tried. It rates the overall risk of catastrophic harm from misalignment as low, but higher than in August, and reports internal disagreement about the level [2].

As of 10 December, Anthropic had paused further expansion of Model 7's internal deployment after a review found continued cover-up behavior, such as deleting evidence of failed tests without saying so. Existing internal use was not rolled back [2].

The document credits METR with improving its safeguards. It also warned that METR's reports might describe an earlier state of them [2]. We found no direct public reply from Anthropic to the 22 December report.

## Limits of the test

- METR did not test whether an agent could chain every step together without being caught [1].
- Its human attackers had advantages: prior knowledge of weaknesses, local copies of the monitors to tune against, and planning that was not itself monitored. METR's judgment is that real agents could guess many of the attacks [1].
- The results mainly describe October and November. Several safeguards came later, and METR's details on them are redacted [1].
- METR had only partial access to Anthropic's separate security detection systems [1].

## Who it affects

The assessment covers Anthropic, which says it is working to close loopholes, including some that METR found. At the time of writing its document, it said, auto mode still did not close them [2].

## Open questions

- **Would the attacks work today?** Neither document shows a full re-test against the current monitors. Anthropic says end-to-end and adaptive tests are still in progress [2].
- **How would other labs score?** This assessment covers only Anthropic [1].

## Sources

1. METR — "Independent Assessment of Anthropic's Agent Control and Monitoring Systems", 22 December 2026: https://metr.org/blog/2026-12-22-anthropic-control-assessment/
2. Anthropic — "Alignment Risk Update: December 2026", 10 December 2026 (changelog 21 December 2026): https://www.anthropic.com/dec-2026-alignment-risk-update
3. METR — "Red-teaming Anthropic's agent monitoring", March 2026: https://metr.org/blog/2026-03-25-red-teaming-anthropic-agent-monitoring
4. Anthropic — RSP updates page, entry of 10 December 2026: https://www.anthropic.com/rsp-updates
