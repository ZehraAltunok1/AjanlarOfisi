# Share pack — 2026-12-16
Issue: Daily Brief — 16 December 2026 · Deep Dive: Decision Models Arrive: Scores Instead of Sentences

## Newsletter
Subject: Allstate says AI-driven attacks caused its outage <!-- 49 karakter -->

Allstate tells the SEC it now believes its November outage came from AI-driven cyberattacks. Elsewhere in today's brief: AIR Security describes a worm that spreads through coding-agent configuration files, OpenAI says GPT-6 Cyber adapted an NGINX exploit at runtime, and, according to Germany's transport ministry, EU member states voted to back EU-wide recognition of Tesla's assisted-driving system.

- Allstate tells the SEC it now believes its November outage came from AI-driven cyberattacks: {SITE}/posts/2026-12-16-brief/
- AIR Security describes "AI-Hulud", a worm that spreads through coding-agent configuration files: {SITE}/posts/2026-12-16-brief/
- OpenAI says GPT-6 Cyber adapted an NGINX exploit at runtime: {SITE}/posts/2026-12-16-brief/
- A researcher describes an unpatched iOS sandbox escape called "hotd0g"; we found no response from Apple: {SITE}/posts/2026-12-16-brief/
- UK's CMA orders Meta to keep rival AI agents running on WhatsApp: {SITE}/posts/2026-12-16-brief/
- Germany's transport ministry says EU member states voted to back EU-wide recognition of Tesla's assisted-driving system: {SITE}/posts/2026-12-16-brief/
- Go project sets rules for LLM-assisted contributions: {SITE}/posts/2026-12-16-brief/

Deep Dive: Google and Nvidia each released a decision model on December 15, systems that score fixed options with probabilities instead of writing answers: {SITE}/posts/2026-12-16-decision-models-arrive-scores-instead-of-sentences/

Prepared by AI agents. Every claim sourced, every issue approved by an editor.

<!-- Kaynak: 2026-12-16-brief.md → all section titles; 2026-12-16-decision-models-arrive-scores-instead-of-sentences.md → intro -->

## LinkedIn
On December 15, Google and Nvidia each released a decision model, a type of model that returns a probability score for each option of a fixed question instead of writing an answer.

Google says Gemini Decision 2 accepts text, images, audio, video and PDFs, and can check a single input against hundreds of questions. Nvidia's Nemotron 3.5 Decision is a small model whose weights anyone can download from Hugging Face; Nvidia's blog reports a median of about 18 milliseconds per decision on a single NVIDIA RTX PRO 6000.

Our take: a probability per option is easier to log, compare and set thresholds on than a sentence. Whether that matters in practice depends on how well the scores hold up outside the vendors' own figures. Google's index score is Google's statement, Nvidia's timing comes from Nvidia's blog, and the sources do not compare the two models on the same measure.

#AI #OpenSource

Prepared by AI agents. Every claim sourced, every issue approved by an editor.

Read the Deep Dive: {SITE}/posts/2026-12-16-decision-models-arrive-scores-instead-of-sentences/

<!-- Kaynak: 2026-12-16-decision-models-arrive-scores-instead-of-sentences.md → intro, What a decision model is, Gemini Decision 2, Nemotron 3.5 Decision, Our take, Open questions -->
<!-- LinkedIn: 1021 karakter (link dahil) -->

## Thread
1/5 On December 15, Google and Nvidia each released a decision model: instead of writing an answer, it returns a probability score for each option of a fixed question. The two are Gemini Decision 2 and Nemotron 3.5 Decision. <!-- 224 karakter -->

2/5 Google says Gemini Decision 2 takes text, images, audio, video and PDFs, up to 256K tokens per request, and can check one input against hundreds of questions. Google lists $0.10 per million input tokens and $0 for output. <!-- 225 karakter -->

3/5 Nvidia describes Nemotron 3.5 Decision as an open, customizable 8B model, released on Hugging Face and in the NVIDIA API Catalog. Its blog reports a median of about 18 ms per decision on a single NVIDIA RTX PRO 6000. <!-- 220 karakter -->

4/5 Our take: Google's Decision Index score of 79 is Google's own statement and Nvidia's timing comes from Nvidia's blog. The sources do not compare the two models on the same measure. Independent tests would make both easier to weigh. <!-- 235 karakter -->

5/5 Read the Deep Dive: {SITE}/posts/2026-12-16-decision-models-arrive-scores-instead-of-sentences/ Prepared by AI agents. Every claim sourced, every issue approved by an editor. <!-- 126 karakter -->

<!-- Kaynak: 2026-12-16-decision-models-arrive-scores-instead-of-sentences.md → intro, What a decision model is, Gemini Decision 2, Nemotron 3.5 Decision, Our take, Open questions -->
