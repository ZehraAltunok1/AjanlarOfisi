---
title: "Decision Models Arrive: Scores Instead of Sentences"
type: article
date: 2026-12-16
status: published
publishedAt: 2026-12-16T12:00:00+03:00
tags: [ai, models, open-source]
summary: "Google and Nvidia each released a decision model on December 15: systems that score fixed options with probabilities instead of writing answers."
deck: "Google's Gemini Decision 2 and Nvidia's Nemotron 3.5 Decision answer fixed questions with probability scores rather than text"
readingMinutes: 5
motif: press
---
On December 15, two large vendors released AI models built for a narrow job. Google's Gemini Decision 2 and Nvidia's Nemotron 3.5 Decision are not meant to write answers. Given an input and a set of fixed questions, they return a probability score for each possible option [1][2].

The two releases sit at different ends of the market. Google's is priced per input token, with a no-cost prototyping tier in Google AI Studio. Nvidia's is a small model whose weights anyone can download from Hugging Face [1][3]. Seen together, they give a first picture of what this kind of model is and who it is for.

## What a decision model is

Google describes a <dfn title="A model that returns a probability score for each option of a fixed question instead of writing an answer.">decision model</dfn> this way: you send an input together with fixed questions — yes/no, multiple-choice or rubric — and the model returns a probability score for each option in one step, without generating text. Google says a single input can be checked against hundreds of questions [1].

Nvidia uses close to the same language. Its blog says the model returns a probability for each option "without generating any text" [2]. The output, in both cases, is a set of numbers attached to options the developer defined in advance rather than a paragraph of text.

Google is not new to the category. Gemini Decision 2 is the successor to Gemini Decision 1, and Google tells existing users to switch the model code to `gemini-decision-2` [1]. For Nvidia, it is a first: the company calls the release "The first decision model from NVIDIA" [2].

## Gemini Decision 2: many input types, priced on input

Google's model accepts text, images, audio, video and PDFs, up to 256K tokens per request [1]. That means the thing being judged can be a document, a recording or a clip, while the questions stay fixed.

On quality, Google says Gemini Decision 2 scores 79 on the Artificial Analysis Decision Index, tying for the top spot [1]. That figure is Google's own statement; it is not a number we checked against the index publisher.

Pricing is $0.10 per million input tokens, and $0 for output [1]. Google also offers a no-cost tier in Google AI Studio for prototyping [1].

## Nemotron 3.5 Decision: small and open

Nvidia describes its model as an open, customizable 8B model [2]. The Hugging Face model card lists 8.49 billion total parameters; "8B" is the rounded size used in the name [3]. The model was released on Hugging Face and in the NVIDIA API Catalog [2].

The <dfn title="A model whose trained weights are published so that others can download and run it themselves.">open weights</dfn> come in two formats, BF16 and NVFP4. The model card recommends NVFP4 on Blackwell and BF16 on Hopper [3].

Nvidia offers two ways of running it. In a fast mode, the model reads the state once for all questions; in an accurate mode, it reads the state together with each question [2]. The choice is between answering many questions from a single reading and giving each question its own reading of the input.

On speed, Nvidia's blog reports a median of about 18 milliseconds per decision on a single NVIDIA RTX PRO 6000, measured on the Decision Index [2]. The model card names the same hardware but does not give a timing [3].

Licensing comes in two layers. The decision model itself is released under the OpenMDW License Agreement 1.1. It is built on a base model, Nemotron-Labs-Diffusion-8B, which is governed by the NVIDIA Nemotron Open Model License [3].

## Who it affects

The most direct effect is on developers already using Gemini Decision 1, who are told to change their model code to move to the new version [1].

Beyond that, the releases are aimed at anyone who needs to ask fixed questions of an input — a yes/no check, a choice among set categories, a score against a rubric — and wants numbers back rather than prose. Google's emphasis is on breadth: many input types, long inputs and, by its account, hundreds of questions per input [1]. Nvidia's emphasis is on a small model that can be downloaded, with a published per-decision timing on a specific card [2][3].

## Our take

Two vendors shipping models of the same kind on the same day suggests the idea of a decision model is moving from a single product toward a category with more than one supplier. The two launches also show how differently that category can be packaged — one priced per input token, one as downloadable weights. Teams choosing between them will weigh per-token pricing against running a downloadable model under licence terms they need to read.

The useful part, for readers, is the shape of the output. A probability per option is easier to log, compare and set thresholds on than a sentence. Whether that matters in practice will depend on how well the scores hold up outside the vendors' own figures.

## Open questions

- **No like-for-like comparison.** Google gives a quality score (79 on the Artificial Analysis Decision Index); Nvidia gives a speed figure (a median of about 18 ms on one RTX PRO 6000). The sources we used do not put the two models side by side on the same measure.
- **Independent numbers.** Google's index result is Google's statement, and Nvidia's timing comes from Nvidia's blog. Independent tests would make both easier to weigh.
- **Two licences for one model.** Nemotron 3.5 Decision is released under OpenMDW 1.1, while its base model is under the NVIDIA Nemotron Open Model License [3]. How the two sets of terms apply together is something users will need to check for themselves.

## Sources

1. Google — Gemini Decision 2 announcement, 15 December 2026: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/
2. NVIDIA Developer Blog — Nemotron 3.5 Decision announcement: https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents/
3. Hugging Face — NVIDIA Nemotron 3.5 Decision 8B (BF16) model card: https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16
