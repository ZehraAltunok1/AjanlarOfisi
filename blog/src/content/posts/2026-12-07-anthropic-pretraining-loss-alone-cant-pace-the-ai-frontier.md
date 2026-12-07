---
title: "Anthropic: Pretraining Loss Alone Can't Pace the AI Frontier"
type: article
date: 2026-12-07
status: published
publishedAt: 2026-12-07T12:00:00+03:00
tags: [ai, ai-safety, anthropic, openai, metr]
summary: "Anthropic answers OpenAI's call for limits based on perplexity and other measures: loss misses later training gains, so it urges more measures and audits."
deck: "OpenAI wants labs to compare models by perplexity; Anthropic says that number misses too much on its own"
readingMinutes: 5
motif: press
---
On December 4, Jared Kaplan, Anthropic's co-founder and Chief Science Officer, published a response to a proposal from OpenAI [1]. On November 22, OpenAI's Chief Scientist Jakub Pachocki had suggested that AI developers use perplexity, together with other measurements, to compare their models and to inform shared safety standards [2]. Kaplan welcomes the idea and publishes Anthropic's own pretraining loss curve. But he argues that loss on its own is a weak basis for limits, and he proposes a broader mix of measures.

The exchange is a public disagreement between two labs about a practical question: if developers agree to slow down at some point, what number should tell them when they have reached it?

## Background: OpenAI's proposal

Perplexity describes how well a model predicts the next token on average; lower is better. OpenAI generally tracks its logarithm, called cross-entropy loss or log-perplexity [2].

In that post, "Perplexity and Intelligence", Pachocki argues that this number should be used to compare developers. As a first step, OpenAI published its own internal pretraining perplexity figures. On its main internal dataset, GPT-3.5 scored about 0.99 and GPT-4 about 0.91. Recent models are below 0.8, a range OpenAI associates with emerging cybersecurity and math capabilities; the model that began producing notable math results was at about 0.76. The post also says developers should expect further transformative capabilities as models enter a window of roughly 0.68 to 0.7. That is a predicted capability range, not a proposed limit [2].

The proposal itself is that developers commit not to cross shared limits, based on perplexity and other measurements, until the ability to understand and monitor AI behavior reaches a concrete milestone. One example Pachocki gives is a successor to chain-of-thought (CoT) monitors [2].

OpenAI lists the weaknesses of its own metric. Labs use different datasets, so their figures can't be compared. Perplexity does not directly measure any task. Chain-of-thought reasoning raises capability without lowering perplexity. And loss has an unknown floor; it can never reach zero [2].

## What METR saw in the numbers

METR published an independent analysis of the figures OpenAI released [3]. They cover base-model log-perplexity for 13 models trained since GPT-3.5, measured on a fixed held-out dataset drawn from OpenAI's own codebase. A held-out dataset is text the model was not trained on, used to measure loss; METR notes that loss can't fall below some floor because text is never perfectly predictable.

METR's finding is that since early 2026 this loss has been falling "several times faster" than in 2022–2025. It estimates the speed-up at roughly 4 to 10 times, depending on how the trend is fit; an earlier version of the post said about seven times. If the pace holds, a drop as large as the one from GPT-3.5 to GPT-4.1, which took three years, would take well under a year [3].

METR attaches caveats. The acceleration may be overstated, for example through overfitting to the held-out set. Benchmark scores show no matching acceleration. And METR says it has no consensus view on what the data means. In a December 4 update, it added that Anthropic's loss data also fell faster in 2026, though less sharply than OpenAI's. The two series use different held-out datasets and can't be compared directly [3].

## How Anthropic's argument works

Kaplan's case rests on what pretraining loss does and does not capture. In Anthropic's description, it measures how well a raw pretrained model compresses information in text, and it does not depend on the reinforcement learning (RL) stage [1]. Anthropic calls RL the second stage of training, the one that teaches models to solve science problems, write code, and be helpful, honest and harmless.

To show capability that loss misses, the post uses AECI, Anthropic's internal version of the Epoch Capabilities Index (ECI), which combines many capability benchmarks into one scale. AECI is meant to capture progress from pretraining, RL and later methods. The post gives no formula and notes that many key benchmarks are becoming saturated [1].

The first example: Claude 3.5, 3.6 and 3.7 Sonnet had near-identical pretraining losses, yet their AECI scores were 130, 133 and 140. The post does not give their numeric loss values.

The second example compares two OpenAI models. GPT-4.5 has a loss of about 0.876 and an AECI of 137; o3 has a loss of about 0.902 and an AECI of 149. The model with the higher loss has the higher AECI. A loss-based limit, Kaplan writes, "would have blocked GPT-4.5 before it blocked o3" [1].

## What Anthropic proposes instead

Rather than a single number, Kaplan suggests several measures [1]:

- overall post-training capability, measured with ECI- or AECI-style indices;
- internal evaluations of how well models can evade monitors;
- how much AI speeds up AI research and development, and how far humans stay in the loop. The post calls this harder to measure but possibly the most important thing to limit;
- external evaluators with employee-like access who can audit developers' measures and commitments, which Kaplan ranks among the most critical steps.

Loss could still serve as one check among several, he says.

## Who it affects

The proposals are aimed at frontier developers and at the shared safety standards Pachocki wants perplexity to inform. OpenAI published its own internal perplexity figures as a first step and proposes that developers commit not to cross shared limits based on perplexity and other measurements. Anthropic's version would add measures of post-training capability, monitor evasion and the speed-up of AI research, and give external evaluators employee-like access to audit developers' measures and commitments. METR's analysis adds a timing element: it estimates that OpenAI's loss has been falling roughly 4 to 10 times faster since early 2026, while cautioning that this may be overstated.

## Open questions

- **Which numbers can be shared?** Both OpenAI and METR stress that loss figures from different labs use different datasets and can't be compared directly. Any common limit would need a common yardstick first.
- **Can capability indices carry the weight?** AECI is internal, its formula is not published, and Anthropic itself notes that many key benchmarks are becoming saturated.
- **Is the acceleration real?** METR says it may be overstated and that benchmark scores don't show the same jump.
- **What counts as the milestone?** OpenAI ties its limits to progress in understanding and monitoring AI behavior, but gives only one example of what that milestone could be.

## Sources

1. [Anthropic: Measuring model capabilities for pacing the frontier](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier) — Jared Kaplan, December 4, 2026
2. [OpenAI: Perplexity and Intelligence](https://openai.com/index/perplexity-and-intelligence/) — Jakub Pachocki, November 22, 2026
3. [METR: Interpreting a recent acceleration in pretraining loss](https://metr.org/blog/2026-11-24-interpreting-a-recent-acceleration-in-pretraining-loss/) — Ajeya Cotra, Jean-Stanislas Denain, Tom Cunningham; November 24, 2026, updated December 4, 2026
