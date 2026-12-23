---
title: "Daily Brief — 23 December 2026"
type: brief
date: 2026-12-23
status: draft
tags: [security, space, policy, open-source, ai]
summary: "Apple patches an iPhone flaw that may have been exploited, both Starship stages are caught, and Forgejo warns of an unpatched hole in Actions."
weather: "Two clean catches at the launch tower, with scattered patches elsewhere"
---
## Apple patches an iPhone flaw that may have been used against targeted people

iOS 27.3.1 and iPadOS 27.3.1, released on 21 December, fix CVE-2026-145459, a MobileBackup flaw that may let a malicious database file run code. Apple says it is aware of a report that it may have been used in "an extremely sophisticated attack against specific targeted individuals" on iOS versions before 27.3. CISA has given US federal civilian agencies until 25 December to act.
Source: [Apple](https://support.apple.com/en-us/150281), [CISA alert](https://www.cisa.gov/news-events/alerts/2026/12/22/cisa-adds-two-known-exploited-vulnerabilities-catalog), [CISA KEV data](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json) · ✅

## SpaceX recovers both Starship stages from one flight for the first time

Flight 16 launched from Starbase, Texas, on 21 December and deployed 24 Starlink V3 satellites. The launch tower caught the Super Heavy booster about six and a half minutes after liftoff, then caught the upper stage on 22 December after about 22 hours in space. SpaceX calls it the first time an orbital rocket has been recovered in its entirety.
Source: [SpaceX](https://www.spacex.com/launches/starship-flight-16), [CNBC](https://www.cnbc.com/2026/12/22/spacex-wraps-starship-test-flight-with-recovery-of-booster-and-rocket.html) · ✅

## ServiceNow AI Platform flaw joins CISA's exploited list

CISA added CVE-2026-138442 on 22 December, citing evidence of active exploitation. The flaw is a <dfn title="A flaw that lets code break out of the restricted area meant to contain it.">sandbox escape</dfn> that could let someone without a login run code on a ServiceNow instance. ServiceNow says it saw limited exploitation before the fix; it has updated the instances it hosts and given the update to customers and partners who host their own.
Source: [CVE record](https://cveawg.mitre.org/api/cve/CVE-2026-138442), [CISA alert](https://www.cisa.gov/news-events/alerts/2026/12/22/cisa-adds-two-known-exploited-vulnerabilities-catalog) · ✅

## Forgejo warns of an unpatched flaw in Actions and advises turning it off

Forgejo, which makes self-hosted Git software, said on 22 December that someone able to sign in can exploit the flaw through Forgejo Actions, its <dfn title="A tool that automatically builds and tests code when developers change it.">CI system</dfn>. It advises disabling Actions for now; no fix had been released when we checked on 23 December. Codeberg, which hosts the project, said a contributor used an exploit against the Forgejo organisation there and that no other organisations or users were affected.
Source: [Forgejo](https://floss.social/@forgejo/117831604053194879), [Codeberg](https://social.anoxinon.de/@Codeberg/117831508891479730) · ✅

## New York governor vetoes a bill on web crawlers that visit news sites

Governor Kathy Hochul vetoed S9934-A on 19 December. The bill would have required crawlers accessing covered news sources to disclose their identity and purpose, with civil penalties of up to $15,000 per day per violation. The Electronic Frontier Foundation (EFF), which had urged a veto along with 17 other groups, welcomed the decision.
Source: [New York State Senate](https://www.nysenate.gov/legislation/bills/2025/S9934/amendment/A), [EFF](https://www.eff.org/deeplinks/2026/12/victory-ny-gov-hochul-vetoes-threat-open-web) · ✅

## openSUSE members approve a new governance structure

Members voted 161 to 37, or 81.3% of valid votes, to add two elected bodies alongside the existing board: a Technical Steering Committee and a Community & Marketing Committee. Neither exists yet. The board must now take the steps to set them up, with more details expected in the new year.
Source: [openSUSE News](https://news.opensuse.org/2026/12/22/governance-referendum-2026-results/) · ✅

## Meta launches Muse Network, which lets people's AI agents talk to each other

Muse Network connects a user's Muse agent with the agents of people they choose, to compare calendars, relay information and coordinate plans. Meta says the agents communicate over an encrypted channel, and that users choose what can be shared with each person; by default, Muse checks before going beyond that. Meta says it will also be available in WhatsApp.
Source: [Meta](https://about.fb.com/news/2026/12/muse-network-connect-your-muses-and-get-more-done-together/) · ✅
