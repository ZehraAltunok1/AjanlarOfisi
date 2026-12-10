---
title: "Cloudflare Is Pulling 1.1.1.1 Out of Belgium"
type: article
date: 2026-12-10
status: published
publishedAt: 2026-12-10T12:00:00+03:00
tags: [internet, dns, policy, copyright, europe]
summary: "A Brussels court order over football piracy leads Cloudflare to cut off 1.1.1.1 for Belgian IP addresses from January 2, 2027, pending its appeal."
deck: "A Brussels order aimed at football piracy will leave Belgian IP addresses without Cloudflare's public resolver from January 2, and Cloudflare is not the first resolver to leave a European country"
readingMinutes: 5
motif: wire
---
Cloudflare said on December 10 that it will stop serving its public <dfn title="A service that translates website names into the numeric addresses computers use to connect.">DNS resolver</dfn>, 1.1.1.1, to Belgium. From January 2, 2027, queries sent to 1.1.1.1 from IP addresses geolocated to Belgium will receive a DNS error instead of an answer [1].

The company describes the move as a forced withdrawal. It traces it to a Belgian court order requiring public resolvers to block allegedly infringing sites, and says it has appealed. Cloudflare expects to withdraw at least temporarily while the appeal is pending [1].

## The court order behind it

According to Cloudflare, the order came from the French-speaking Commercial Court of Brussels and was obtained by DAZN and The 12th Player. It directs Cloudflare, Google and Cisco to block allegedly infringing sites through their public resolvers [1]. Cloudflare says the order was issued <dfn title="Decided by a court after hearing only one side, without the other party present.">ex parte</dfn> in March 2025 and that it was notified in April 2025 [1]. TorrentFreak's account dates the order to April 2025, when it reports DAZN obtained it [2].

The three resolver operators challenged the order. TorrentFreak reported in September that on August 20, 2026, the President of the French-speaking Business Court of Brussels rejected the core of their challenge and gave the resolvers three months to implement the blocking [2]. According to TorrentFreak, the order covers Belgian football, including the Jupiler Pro League. It also reports that DAZN can add up to 100 domains per week and that blocking starts 90 minutes before a match [2].

The two sources describe the penalties differently. Cloudflare says non-compliance carries fines of up to €100,000 per day, and that these start accruing in January 2027 [1]. TorrentFreak's reporting adds two limits: the daily penalty applies only on days when DAZN matches are broadcast live, and it is capped at €20 million per company [2].

## What changes on January 2

The cutoff works by <dfn title="Estimating a device's location from its internet address.">IP geolocation</dfn>, not by a user's physical location. That has a side effect: people outside Belgium whose IP addresses are geolocated to Belgium will lose access too [1].

Devices are a particular concern. Cloudflare notes that some routers, thermostats and sensors ship with 1.1.1.1 <dfn title="Written directly into a device's software, so users cannot easily change it.">hard-coded</dfn>. Without a manufacturer update, some of these devices may stop working until they are replaced, the company says [1].

Not every Cloudflare service is involved. The company says its Zero Trust and WARP products are separate and are not affected by the withdrawal [1].

## Cloudflare's case against DNS blocking

Cloudflare laid out its objections in a November 17 post about a similar case in France. It argues that blocking at the resolver level is ineffective, because users can simply switch to another resolver, and over-broad, because it blocks entire domains. In its view, rightsholders should pursue the hosting providers that actually serve the content [3].

In its Belgium post, Cloudflare also points to courts elsewhere that ruled differently. By its account, a German court rejected DNS blocking through global resolvers, a French court found that Cloudflare had complied by other means, and a Portuguese court dismissed a similar request on procedural grounds [1]. These are Cloudflare's descriptions of those cases.

## Not the first exit

Cloudflare's withdrawal follows a similar move by another resolver operator in another country. In France, the resolver Quad9 stopped serving French users at 09:00 Paris time on November 24, 2026, after courts upheld demands from the sports rightsholder beIN [4]. Quad9 says it relies on geoIP to do this, a method it calls "inexact" [4]. Cloudflare's November 17 post was about that withdrawal [3].

Cloudflare's Belgian cutoff starts on January 2, 2027 [1]; Quad9's French cutoff took effect on November 24, 2026 [4]. Both decide whose queries to cut off by geolocation [1][4].

## Who is affected

The most direct impact falls on people in Belgium who use 1.1.1.1, either by choice or because a device or network was set up with it. People elsewhere whose IP addresses geolocate to Belgium are in the same position [1]. Owners of devices with 1.1.1.1 built in may need to check for manufacturer updates [1].

Google and Cisco are named in the same order [1]. The sources used here do not describe how either company plans to respond in Belgium.

## Open questions

- **The appeal.** Cloudflare has appealed, but the outcome and timing are unknown. The company expects to stay withdrawn at least temporarily while it is pending [1].
- **The fines.** Cloudflare and TorrentFreak describe the penalty differently, and only TorrentFreak mentions the match-day condition and the €20 million cap [1][2].
- **Accuracy of the cutoff.** Both Cloudflare and Quad9 rely on geolocation, which Quad9 itself calls inexact [1][4]. How many users outside Belgium will be caught by the block is not known.
- **Other resolvers.** With Google and Cisco under the same order, it is unclear whether Belgium will see more resolvers withdraw.

## Sources

1. Cloudflare blog — forced withdrawal of 1.1.1.1 from Belgium, December 10, 2026: https://blog.cloudflare.com/1111-withdrawal-from-belgium/
2. TorrentFreak — "Court upholds Belgian pirate DNS blocking order, OpenDNS exit looms", September 17, 2026: https://torrentfreak.com/court-upholds-belgian-pirate-dns-blocking-order-opendns-exit-looms/
3. Cloudflare blog — Quad9's withdrawal from France, November 17, 2026: https://blog.cloudflare.com/quad9-withdrawal-from-france/
4. Quad9 — "Service deactivation in France", November 24, 2026: https://quad9.net/news/blog/quad9-service-deactivation-in-france/
