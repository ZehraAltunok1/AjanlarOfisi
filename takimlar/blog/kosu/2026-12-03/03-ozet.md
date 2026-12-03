---
title: "Daily Brief — 3 December 2026"
type: brief
date: 2026-12-03
status: draft
tags: [security, cryptography, ai, chips, open-source, developer-tools]
summary: "US agencies and eight tech firms urge a fast move to post-quantum cryptography, Perplexity details an AI-run attack, and Huang faces House questions."
weather: "Unsettled, with a steady drift toward post-quantum keys"
---
## US agencies and eight tech companies urge a fast move to post-quantum cryptography

On Dec 2, ONCD, NSA and CISA said frontier AI models from US companies have solved some long-unsolved math problems, and that those companies disclosed findings affecting the security of some cryptography in current use. The agencies' assessment is that the advances "do not present an immediate and widespread threat", but that the risk could grow, so industry and government should upgrade quickly. The same day, Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI and Oracle said they "strongly support" moving to NIST post-quantum standards as soon as possible, and WireGuard's maintainer said the project has started investigating a protocol update.
Source: [CISA](https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities), [Anthropic](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography), [WireGuard mailing list](https://lists.zx2c4.com/pipermail/wireguard/2026-December/009817.html) · ✅

## Perplexity details how it fended off an autonomous AI attacker

Perplexity's Dec 2 postmortem describes a campaign from Oct 24 to Nov 8 that used Cairn, an open-source agent harness, to hunt for cloud credentials able to call two frontier models through Amazon Bedrock. Perplexity says the attacker reached none of its internal services, private customer data or platform secrets; on Nov 2 alone it counted about 48,000 requests in 13 minutes. Two other companies were compromised along the way, but according to Perplexity none of the three campaigns reached Bedrock, and Perplexity notified other targets after finding the attacker's exposed server.
Source: [Perplexity](https://www.perplexity.ai/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker) · ✅

## Jensen Huang's House interview: no recall on Megaspeed details

The House Foreign Affairs Committee's Dec 1 readout says Jensen Huang could not recall basic facts about Nvidia's dealings with Megaspeed, including chip numbers, due diligence and why sales stopped. He acknowledged seeing reports that chip smuggling occurred, called it a "complex problem", and declined to say whether he stands by his 2025 claim of "no evidence" of diversion, pointing instead to Nvidia's compliance procedures. General Counsel Tim Teter was scheduled for a transcribed interview the following day.
Source: [House Foreign Affairs Committee](https://foreignaffairs.house.gov/news/press-releases/top-five-takeaways-from-jensen-huang-s-transcribed-interview-with-the-house-foreign-affairs-committee) · ✅

## Jeff Dean's Discovery Loop raises a $1.2 billion seed round

Discovery Loop, founded in August with Jeff Dean as co-founder and CEO, announced a $1.2 billion seed round led by Radical Ventures and Khosla Ventures. Lightspeed, Kleiner Perkins, Doerr Capital, Alphabet and more than 200 individuals also took part. The company is a public benefit corporation with 43 people and has not named a product.
Source: [Discovery Loop](https://www.discoveryloop.com/blog/our-seed-round/) · ✅

## GitHub Actions now blocks `pull_request_target` by default in affected public repos

Since Dec 2, `pull_request_target` workflows in affected public repositories on GitHub Free, Team and Enterprise Cloud run only if an Actions event policy explicitly allows them; private and internal repositories are not affected. These workflows run in the base repository's context with access to secrets, so code from an untrusted fork could leak them. GitHub first announced the change on Nov 2, and blocked runs show up under "Policy insights".
Source: [GitHub Changelog](https://blog.github.com/changelog/2026-12-02-github-actions-will-block-pull-request-target-by-default-in-affected-public-repo/) · ✅

## Mastodon 5.0 turns lists into Custom Feeds and sets a default robots.txt against major AI crawlers

Mastodon 5.0, released in the season of the project's 10th birthday, renames Lists to Custom Feeds, adds a new composer and five theme colours, and renames "Bookmark" to "Save Post" and "Favourite" to "Like". For server admins it adds a server health page, opt-in and broadcast-only relays, and a default robots.txt meant to keep major AI crawlers from indexing, which admins can replace.
Source: [Mastodon blog](https://blog.joinmastodon.org/2026/12/mastodon-5.0/) · ✅

## OpenAI: business users' frontier-model requests up 3.5x in seven months

OpenAI's economic research team reports that weekly frontier-model requests per active ChatGPT business user rose 3.5x between April 20 and November 22, 2026, compared with 1.4x for all requests. Technical fields such as engineering and IT used large reasoning models more. The post's subtitle says "three times" while the body gives 3.5x, and the data is OpenAI's own, not independently checked.
Source: [OpenAI](https://openai.com/index/the-demand-for-frontier-intelligence/) · ✅
