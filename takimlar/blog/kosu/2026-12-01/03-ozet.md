---
title: "Daily Brief — 1 December 2026"
type: brief
date: 2026-12-01
status: draft
tags: [ai, policy, security, cryptography, open-models]
summary: "Anthropic and OpenAI both publish plans to pace frontier AI, an AI-found lattice attack gets a cautious reading, and Amazon releases Ergo."
weather: "Brakes being discussed, with a quantum cloud that stays far away"
---
## Anthropic delays its next model and asks for laws to pace AI

Anthropic has pushed pretraining of its next model back by at least six weeks, from November to January, and says the delay is proactive rather than a response to an incident. Dario Amodei's essay, which TechCrunch dates to Nov 30, proposes laws requiring risk assessments and public disclosure of serious incidents, mandatory testing by government agencies or licensed third parties with power to block releases, and a waiting period "perhaps 60 to 90 days initially" before a much more capable model may be used to improve future frontier models. Anthropic is also running a voluntary 14-day experiment: no capabilities research with a newly trained frontier-advancing model during its first 14 days, though safety work is allowed.
Source: [Dario Amodei](https://darioamodei.com/post/we-must-pace-the-frontier-part-2), [TechCrunch](https://techcrunch.com/2026/11/30/anthropic-delays-its-next-ai-model-as-amodei-calls-for-laws-to-slow-the-frontier/) · ✅

## OpenAI proposes "evolving limits" on superintelligence

Sam Altman, Greg Brockman and OpenAI published a post on Nov 30 proposing limits on how far superintelligence may exceed people, loosening as confidence in safety and alignment grows, with evidence of safeguards required before each capability threshold is crossed. The first threshold would focus on monitorability. OpenAI calls perplexity its closest proxy for "model IQ" and says it will publish its perplexity progress over time. The post also says OpenAI paused training and evaluation of its most capable models in September for safety and security work. It assigns no specific government role and frames the standards as a question society must answer.
Source: [OpenAI](https://openai.com/index/people-must-remain-in-control-of-the-future/) · ✅

## An AI-found quantum attack on module lattices gets a cautious reading

Anthropic published a Lean 4 formalization (machine-checked proofs) of four papers on lattice problems; the repository says an internal research Claude model found the results and AI models formalized them. The first paper gives a quasi-polynomial, "galactic" quantum algorithm for module lattices, which the repository calls not practical for ML-KEM and ML-DSA parameter sets. The CIRG group, in an assessment dated Nov 30, says the attack affects some Ring-LWE and Module-LWE variants and matters as ring degree grows, but ML-KEM and ML-DSA fix that degree at 256, so they are not directly affected. CIRG recommends continuing the post-quantum transition, using the highest security level, and using hybrid schemes.
Source: [Anthropic formal-math repository](https://github.com/anthropics/formal-math/tree/main/lattices), [CIRG](https://cirg.org/statements/1/) · ✅

## Canada and the UK respond to cyberattacks, with AI-enabled tools suspected

Canada's Office of the Chief Information Officer said on Nov 30 that the malicious activity "appears to be the result of malicious cyber threat actors using AI-enabled tools", and that some public-facing pages and services may be taken offline while patches are applied. Global Affairs Canada's minister said its export-controls system, NEXCOL, was breached; the department learned of it on Nov 25, took it offline and restored it fully on Nov 28. In the UK, the Department for Work and Pensions confirmed a cyber-attack on its online services: payments continue, but some new online claims are blocked. According to TechCrunch, Prime Minister Andy Burnham told a parliamentary oversight committee the activity "does indicate" an AI-enabled attack; the DWP page does not mention AI.
Source: [Government of Canada](https://www.canada.ca/en/treasury-board-secretariat/news/2026/11/statement-from-the-office-of-the-chief-information-officer-of-the-government-of-canada-on-cyber-threat-activity.html), [Global Affairs Canada](https://www.canada.ca/en/global-affairs/news/2026/11/statement-by-minister-of-foreign-affairs-on-cyber-security-breach.html), [GOV.UK](https://www.gov.uk/government/news/temporary-disruption-to-some-dwp-online-services), [TechCrunch](https://techcrunch.com/2026/11/30/uk-says-cyberattack-on-welfare-department-was-ai-enabled/) · ✅

## Amazon releases Ergo, an open-weight model for coding and agents

Amazon's model card describes Ergo as an open-weights model for software engineering and agentic workflows, released Dec 1. It is a mixture-of-experts model (only part of the network runs for each token) with 1.1 trillion total and 55 billion active parameters and a 1M-token context window. It has day-one SGLang and vLLM support and is also on Amazon Bedrock, at over 400 output tokens per second; a Turbo mode at 2,200 tokens per second is in limited preview. The license is custom: free, with commercial use, fine-tuning and redistribution allowed subject to an acceptable-use policy, so it is open-weight rather than open-source.
Source: [Hugging Face model card](https://huggingface.co/Amazon-FMR/Ergo) · ✅

## Google DeepMind releases CellGemma to predict how cells respond to treatments

CellGemma is built on Gemma 4 E4B and trained on more than 564 million cell states. It predicts responses to drugs, cytokines, CRISPR perturbations and real-world patient tumor treatments. Google says it is the only model in its study to beat the population average on all 32 benchmark evaluations, which are Google's own. In thyroid cancer cell lines, drugs it suggested raised GPNMB levels enough for GPNMB CAR-T cells to eliminate tumor cells they otherwise could not; these are lab results, not patient results. The model is released under Apache 2.0 and runs on a single workstation GPU.
Source: [Google Blog](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/) · ✅

## GitHub: private vulnerability reports up 8.4x, with 40,440 untriaged

GitHub counted 85,520 private vulnerability reports from January to August 2026, against 10,147 in all of 2025. At the end of August, 40,440 reports (37.6%) were untriaged, and about 1.89 million (1,891,639) eligible public repositories had the feature enabled at that point; eligible means active in the last six months. GitHub's post, published Nov 30, does not measure how much of the increase comes from AI-assisted research, so the cause is not established.
Source: [GitHub Blog](https://blog.github.com/security/vulnerability-research/private-vulnerability-reporting-is-reshaping-open-source-security-on-github/) · ✅
