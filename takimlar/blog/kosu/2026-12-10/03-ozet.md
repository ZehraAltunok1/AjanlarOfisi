---
title: "Daily Brief — 10 December 2026"
type: brief
date: 2026-12-10
status: draft
tags: [internet, chips, security, ai, policy, business]
summary: "Cloudflare will pull 1.1.1.1 from Belgium, Nvidia repeats an internal-controls warning, and attackers exploit Cisco and Fortinet flaws."
weather: "Patchy DNS over Brussels, with security advisories blowing in"
---
## Cloudflare will stop answering 1.1.1.1 queries from Belgium in January

From January 2, 2027, Cloudflare says queries to its public <dfn title="A service that translates website names into the numeric addresses computers use to connect.">DNS resolver</dfn> 1.1.1.1 from IP addresses geolocated to Belgium will get an error instead of an answer. The company points to an order from the French-speaking Commercial Court of Brussels, obtained by DAZN and The 12th Player, that directs Cloudflare, Google and Cisco to block allegedly infringing sites through their public resolvers; Cloudflare has appealed and says fines of up to €100,000 per day would start accruing in January. Zero Trust and WARP are not affected, but some devices with 1.1.1.1 hard-coded may stop working without a manufacturer update. Our Deep Dive has the details.
Source: [Cloudflare](https://blog.cloudflare.com/1111-withdrawal-from-belgium/) · ✅

## Nvidia's delayed quarterly report repeats an internal-controls warning; Huang's salary cut to $1

In its <dfn title="A quarterly financial report that US public companies file with the Securities and Exchange Commission.">10-Q</dfn> filed December 9 for the quarter ended October 25, Nvidia repeated that its internal controls "should no longer be relied upon", called potential fines from a review of sales to Taiwan reasonably possible and potentially material, and warned it may have to restate past results, though it has not done so. According to TechCrunch, the filing lists 11 risk factors, up from 3 the prior quarter, including a review of security-clearance reporting, and puts the pending Hugging Face acquisition at $12.93 billion. A separate 8-K cuts Huang's annual base salary to $1 and grants retention stock awards with a $15 million target value each to Kress, Parker, Shoquist and Teter, on top of a $20 million interim-CEO award for Kress, who served as interim CEO in November.
Source: [Nvidia 10-Q (SEC)](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000101/nvda-20261025.htm), [Nvidia 8-K (SEC)](https://www.sec.gov/Archives/edgar/data/0001045810/000104581026000100/nvda-20261207.htm), [TechCrunch](https://techcrunch.com/2026/12/09/nvidia-just-issued-a-slew-of-new-warnings-about-problems-with-its-business/) · ✅

## Attackers are exploiting flaws in Cisco and Fortinet security products

Cisco says it learned in December of active exploitation of CVE-2026-131530, which lets an unauthenticated remote attacker use a crafted email to run commands as root on Secure Email Gateway appliances with an Anti-Spam engine older than 3.13.3-118. The CVSS base score is 6.5, but Cisco rates the security impact Critical because a chain of weaknesses leads to root; CISA added the flaw to its Known Exploited Vulnerabilities catalog on December 9 with a federal deadline of December 12, and there is no workaround. Separately, Fortinet says an authentication bypass in the administrative interface of FortiManager and FortiAnalyzer (CVE-2026-147577, CVSS 9.6) has been exploited in the wild on FortiManager; versions 8.0.1–8.0.2 and 7.6.8 are affected, with fixes in 8.0.3 and 7.6.9 and later.
Source: [Cisco](https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-esa-code-inj-8zUTerfW), [CISA KEV](https://www.cisa.gov/known-exploited-vulnerabilities-catalog), [FortiGuard](https://www.fortiguard.com/psirt/FG-IR-26-290) · ✅

## OpenAI publishes per-query electricity, water and emissions figures

Using July 2026 data from sites covering just over a quarter of its inference capacity, OpenAI reports a median of 0.33 Wh and an average of 2.9 Wh of electricity per query, plus an average of 0.97 mL of direct data-center water; its indirect water and emissions figures cover US sites only. The company says average electricity per query fell 27% and average data-center water 49% between March and July, and that its medians should not be added together. The figures exclude training, API traffic, building data centers and chip manufacturing, rest on one month of data and are company-reported without an independent audit.
Source: [OpenAI](https://openai.com/index/how-much-water-and-electricity-does-ai-use/) · ✅

## ChatGPT adds warnings, conversation endings and 24-hour pauses for violence risk

OpenAI says ChatGPT will now warn people who appear fixated on violence, end conversations that raise safety concerns about others, pause access for 24 hours after continued concerning use, and notify linked parents or guardians of teens, with the last rolling out gradually. The protections were developed with Moonshot, an online safety and violence-prevention organization; referring imminent threats to law enforcement is an existing safeguard. In initial findings, OpenAI says accounts with the protections sent 43% fewer messages indicating potential risk of harm to others on average.
Source: [OpenAI](https://openai.com/index/violence-interventions-in-chatgpt/) · ✅

## Sen. Josh Hawley reportedly introduces a one-year AI data center moratorium bill

According to Engadget, Hawley introduced the "Moratorium on AI Data Centers Act" on December 9, which would pause construction of new US data centers and upgrades to existing ones for a year unless a facility meets conditions. Engadget lists ratepayer protections, landowner compensation at 150% of fair market rate, community input, public disclosure of financial incentives and a ban on non-disclosure agreements that keep locals from examining plans. Engadget and TechCrunch describe it as the first moratorium bill from a Republican.
Source: [Engadget](https://www.engadget.com/2341643/missouri-senator-proposes-a-one-year-moratorium-on-ai-data-center-construction/) · 🟡

## Exa raises a $500M Series D at a $7B valuation

Exa, which builds web search APIs for AI agents, raised a $500 million Series D led by Menlo Ventures at a $7 billion valuation. Menlo says the company has surpassed $100 million in annual recurring revenue.
Source: [Exa](https://exa.ai/blog/announcing-series-d), [Menlo Ventures](https://menlovc.com/perspective/search-is-different-in-the-ai-era-our-investment-in-exa/) · ✅
