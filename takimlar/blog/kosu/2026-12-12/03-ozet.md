---
title: "Daily Brief — 12 December 2026"
type: brief
date: 2026-12-12
status: draft
tags: [ai, security, policy, science, open-source]
summary: "OpenAI ships GPT-6.3 Astra, cryptographers ask two AI labs to reopen model access, and a researcher reports a boot backdoor in a Sony camera."
weather: "Long-running models, with scattered bootrom surprises"
---
## OpenAI releases GPT-6.3 Astra with a "persistent mode" and a "Critical" cybersecurity rating

GPT-6.3 Astra is rolling out in ChatGPT and Codex for Plus, Pro, Business, Edu and Enterprise users, and in the API as `gpt-6.3-astra`. It adds native audio and video understanding and a "persistent mode" in Codex and the Responses API that lets the model spend much longer on a single request; OpenAI says it can work "for hours, sometimes for more than a day". Its system card, dated December 11, rates the model's cybersecurity capability "Critical" under OpenAI's Preparedness Framework, and Artificial Analysis puts its cost per task on its index about 4x lower than Claude Fable 5.2's ($6.13 vs $26.54). Our Deep Dive has the details.
Source: [OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/), [OpenAI System Card](https://deploymentsafety.openai.com/gpt-6-3-astra), [Artificial Analysis](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence) · ✅

## About 160 cryptographers ask Anthropic and OpenAI to reopen model access for crypto research

An open statement dated December 11 asks both companies to reverse their new restrictions on using their models to investigate widely used cryptography, and to give researchers access "under narrow safeguards against misuse". More than 150 researchers have signed, among them Dan Boneh, Martin Hellman, Bruce Schneier, Cynthia Dwork, Matthew Green and Philip R. Zimmermann. We found no response from either company.
Source: [A Statement from Cryptography Researchers](https://cryptography-letter.ai/) · ✅

## Researcher reports a serial boot "backdoor" in a Sony camera's bootrom

David Buchanan reports that the <dfn title="Code built into a chip that runs first when a device powers on.">bootrom</dfn> of the main chip in the BIONZ XR system-on-chip of the Sony Alpha 7 IV has a one-wire serial boot mode reachable from the camera's external accessory port, so physical access is required but the camera does not need to be opened. The mode is guarded by a 32-bit code stored in plaintext and shared across cameras of the same model, and he also found a way around it; he says it gives code execution at the highest privilege level and let him derive the firmware-update decryption key. He says he was told BIONZ XR2 chips are affected too, but he owns no such device; we found no Sony response or CVE.
Source: [David Buchanan](https://www.da.vidbuchanan.co.uk/blog/sony-backdoor.html) · ✅

## TRACE Act text would require identity registration to download certain AI models

The bill text would have the Commerce Secretary require platforms to collect registration details before a user downloads or uploads a "covered model": for downloaders, name, country, affiliation and a verified email and phone; for uploaders, a government ID or, for organizations, formation documents. Covered models are foundation models, AI agents or tools developed by, or derived from models of, a "foreign entity of concern", above parameter levels the Secretary sets; platforms must delete the data no later than two years after the account was last accessed. According to secondary reports and a blog post by Neil MacIntyre, the bill was introduced on December 9 as H.R. 11301 by Reps. Josh Gottheimer and John Moolenaar; the draft text we read names only Gottheimer.
Source: [Bill text (PDF)](https://d12t4t5x3vyizu.cloudfront.net/gottheimer.house.gov/uploads/2026/12/TRACE_Act_xml.pdf), [Neil MacIntyre](https://neilmacintyre.com/posts/trace-act/) · ✅

## Scan of over a million papers flags 500 that present random-number output as data

Blacklight says it found 500 published papers presenting numbers from common random-number generators as data, and that none has an editorial notice or retraction listed on Crossref; Nature Communications appears most often. The team estimates that more than 1% of empirical papers may be affected and that the share doubled in the last year, which it says suggests AI tools may make fabrication easier. It makes no claims about intent: some numbers may be placeholders or unstated simulations.
Source: [Blacklight](https://blacklight.science/posts/papers-report-rng-data) · ✅

## Google narrows TensorFlow work to critical bug fixes and dependency updates

With TensorFlow 2.22, which adds Python 3.14 support and `tensorflow-cuda13` packages, Google says it will focus its resources for this and future releases on fixing critical bugs and updating dependencies, along with security fixes. For new generative-AI work it recommends Keras 3, JAX and TorchTPU, and LiteRT instead of TensorFlow Lite for on-device machine learning.
Source: [Google Developers Blog](https://developers.googleblog.com/whats-new-in-tensorflow-222/) · ✅

## RISC-V instruction set manuals approved as international standard ISO/IEC 26791

ISO/IEC JTC 1 approved RISC-V's Unprivileged and Privileged <dfn title="Instruction set architecture: the set of basic commands a processor understands.">ISA</dfn> manuals, which RISC-V International says "will soon be published" as ISO/IEC 26791-1 and 26791-2; both ballots passed at 100% with no comments. RISC-V International says it is now the only ISA ratified as an international standard.
Source: [RISC-V International](https://riscv.org/blog/riscv-isa-iso-iec-26791-international-standard/) · ✅
