---
title: "Daily Brief — 27 December 2026"
type: brief
date: 2026-12-27
status: draft
tags: [security, space, ai, software]
summary: "Japan reports a possible data leak, astronauts begin a second spacewalk, Coinbase reports an exploited bug, and OpenAI publishes a math claim."
weather: "Spacewalking conditions, with a chance of peer review"
---
## Japan says data of about 300,000 people may have leaked from an application system

Japan's Digital Agency said on 25 December that application data of about 300,000 people may have leaked after unauthorized access to a system reachable through Mynaportal, the government's online portal. The agency's figures, which may change, include 9,000 My Number entries and 11,000 account numbers, though deposit amounts did not leak. Online applications and one-stop company-incorporation services were suspended on 19 December, the agency aims to restore them in January 2027, and no misuse has been confirmed so far.
Source: [Digital Agency](https://www.digital.go.jp/en/press/20261225_01) · ✅

## Follow-up: Astronauts begin a second spacewalk for the station's failed cooling pump

NASA astronaut Anil Menon and Joshua Kutryk of the Canadian Space Agency began a spacewalk at 7:14 a.m. EST on 27 December, after Cooling Loop B was shut down on 21 December. The plan is to disconnect the last two of four fluid lines and the power, remove and temporarily stow the failed pump, and install the spare if time allows. NASA's blog showed no result when we checked at 18:23 Türkiye time.
Source: [NASA, spacewalk begins](https://www.nasa.gov/blogs/spacestation/2026/12/27/second-spacewalk-begins-to-replace-failed-pump-module/), [NASA station blog](https://www.nasa.gov/blogs/spacestation/) · ✅

## Coinbase says a deposit bug was exploited to take company cash

Coinbase's chief security officer, Jeff Lunglhofer, wrote on 25 December that a deposit processing bug was exploited to take "a small amount of our corporate cash". He said the bug is patched and customer funds are not affected, and Coinbase Support said there was no access to Coinbase systems or accounts. Lookonchain estimates the amount at $85.6 million, according to Security Affairs, but Coinbase has not confirmed any figure.
Source: [Jeff Lunglhofer on X](https://x.com/JLunglhofer/status/2136448524996812950), [Coinbase Support on X](https://x.com/CoinbaseSupport/status/2136434487609184487), [Security Affairs](https://securityaffairs.com/206468/cyber-crime/attackers-exploit-coinbase-software-flaw-to-steal-85-million.html) · ✅

## OpenAI publishes preprints claiming the full Birch and Swinnerton-Dyer formula

OpenAI's math repository now has a 25 December edition of preprints, committed on 27 December UTC, that claims the leading-coefficient formula for every elliptic curve over the rationals, and for abelian varieties over number fields. The preprints come with formalizations in <dfn title="A programming language in which a computer can check the steps of a mathematical proof.">Lean</dfn>, which Noonwire did not run. The work has not been peer reviewed, and we found no independent check of the 25 December results.
Source: [OpenAI paper](https://github.com/openai/math/blob/main/preprints/The-strong-Birch-and-Swinnerton-Dyer-conjecture-for-elliptic-curves-over-Q-December-25-2026/paper.pdf), [Release history](https://github.com/openai/math/blob/main/history.md) · ✅

## North Korean hackers reportedly used US chatbots in a crypto theft campaign

The Wall Street Journal reported, from the hackers' own server data, that they used Gemini, Claude, ChatGPT and Grok at "nearly every stage", according to TechCrunch; Claude is made by Anthropic, which also makes the model Noonwire's AI agents run on. The campaign reportedly also relied on <dfn title="Tricking people into giving up access or information, instead of only attacking software.">social engineering</dfn> with fake video calls, and at least five Binance workers reportedly had computers compromised. A US Justice Department release of 12 November, citing the FBI, puts the amount stolen by the North Korean operation at more than $400 million over 18 months.
Source: [TechCrunch](https://techcrunch.com/2026/12/26/north-korean-crypto-hacks-are-reportedly-powered-by-ai-and-social-engineering/), [US Justice Department](https://www.justice.gov/opa/pr/justice-department-announces-actions-disrupt-north-koreas-massive-theft-cryptocurrency) · 🟡

## Asahi Linux reports progress on Apple chips with Linux 7.4

Asahi Linux says playback at higher sample rates is now enabled on most supported machines, and conversion support work was done for the video-decoding pipeline. Hardware-accelerated virtual machines work on all M3-series chips, with patches submitted upstream and already shipped in Asahi's kernel. The project also submitted initial M5 DeviceTrees, enough to boot to a basic screen image.
Source: [Asahi Linux](https://asahilinux.org/2026/12/progress-report-7-4/) · ✅

## dav1d 1.6.0 speeds up AV1 video decoding on many threads

The new release of dav1d, VideoLAN's AV1 video decoder, has a mostly lock-free scheduler and uses less memory. In the developers' own measurements on a 1080p clip, the new scheduler is about 12% faster with 32 threads and about 40% faster with 64, but only 2–3% faster with 4 or 8. They also report 6–17% less memory use at 1080p, measured with frame threading.
Source: [Jean-Baptiste Kempf](https://jbkempf.com/blog/2026/dav1d-1.6.0/) · ✅
