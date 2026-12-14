---
title: "NemesIIS: A Critical .NET Flaw, Attacks and a Confusing Name"
type: article
date: 2026-12-14
status: published
publishedAt: 2026-12-14T12:00:00+03:00
tags: [security, microsoft, government]
summary: "Microsoft and CISA confirm attacks on a critical .NET Framework flaw patched on December 8; reports link it to hacks of US government systems."
deck: "Microsoft's own record and CISA's catalogue confirm a critical, actively exploited ASP.NET flaw, while the details of the hacks on US government systems come from TechCrunch"
readingMinutes: 5
motif: lock
---
A critical flaw in Microsoft's .NET Framework, nicknamed NemesIIS and tracked as CVE-2026-142748, is being exploited, according to both Microsoft and CISA [1][2][3]. Microsoft published the flaw and its fix on December 8 as part of its regular December release [1][2]. On December 9 it updated its record to say it had reliable evidence of attacks, and CISA added the flaw to its Known Exploited Vulnerabilities (KEV) catalogue the same day [2][3].

On December 14, TechCrunch reported that attacks tied to the flaw have reached US government systems [5]. Those details come from security firms and researchers quoted by TechCrunch, not from Microsoft or CISA, and they are reported below as such.

## Background: what Microsoft confirmed

Microsoft's record describes CVE-2026-142748 as a ".NET Framework Remote Code Execution Vulnerability" [2]. That makes it a <dfn title="A flaw that lets an attacker run their own commands on someone else's computer.">remote code execution</dfn> bug: an unauthenticated attacker could send a crafted request to an affected ASP.NET application [2]. Microsoft rates it Critical, with a <dfn title="A standard scale for scoring how severe a software vulnerability is.">CVSS</dfn> 3.1 base score of 9.8, and classifies it as CWE-94, <dfn title="A flaw where input from an attacker is treated as program code and run.">code injection</dfn> [2].

Two fields in the record tell the story of the week. "Exploited" is marked "Yes"; "publicly disclosed" is marked "No" [2]. Revision 2.1, dated December 9, is the one that says Microsoft had reliable evidence of attacks exploiting the flaw [2].

CISA's catalogue lists it as "Microsoft .NET Framework Code Injection Vulnerability", added on December 9 with a due date of December 12 [3]. That gave three days between the listing and the deadline.

Our December 9 brief already mentioned Microsoft patching a critical ASP.NET flaw. The new development is the attacks.

## Where the flaw sits

Microsoft's FAQ places the bug in the ASP.NET <dfn title="Turning source code into runnable code while an application is running, rather than beforehand.">runtime compilation</dfn> pipeline of .NET Framework [1]. Third-party applications can also use that pipeline [1]. Microsoft says .NET 5 and later, and .NET Core, are not affected [1].

## A confusing name, and a second flaw

The nickname points to IIS (Internet Information Services), but Microsoft's record for CVE-2026-142748 names .NET Framework as the affected product and does not mention IIS [2]. TechCrunch describes the target more broadly as Microsoft web server software [5].

Part of the confusion may come from a second, separate flaw patched in the same week. CVE-2026-105519 is a "Microsoft Internet Information Services Remote Code Execution Vulnerability", released on December 10 [4]. Microsoft rates it Critical with a CVSS score of 8.1, and marks it both exploited and publicly disclosed [4]. A second revision on December 11 added affected Visual Studio versions from 2017 to 2026 [4]. CISA added it to the KEV catalogue on December 10, listed under the product "Windows" [3].

These are two different CVEs, released on different days. Nothing in the sources we checked ties CVE-2026-105519 to the attacks on government systems.

## What is reported about the attacks

The following details come from TechCrunch's report and have not been confirmed by Microsoft or CISA [5].

According to TechCrunch, security firms SOCRadar and InfraWatch detected hacks against "at least 80 government systems", and exploitation began within hours of the flaw's disclosure [5]. The attackers reportedly used Artex, which TechCrunch describes as an AI-powered tool that lets attackers act autonomously [5].

According to TechCrunch, citing Reuters' review of the data, NASA, the National Park Service and the Department of Energy are among the breached government domains [5]. TechCrunch reports that the US Patent Office confirmed a "very limited" breach [5].

Researcher Anurag Sen told TechCrunch that at least 1,800 vulnerable federal .gov servers remain unpatched [5]. Who is behind the attacks is unclear; according to TechCrunch, both security firms say the operators wrote notes in Chinese [5].

## Who it affects

**ASP.NET applications on .NET Framework:** an unauthenticated attacker could send a crafted request to an affected ASP.NET application [2]. Third-party applications can also use the affected runtime compilation pipeline [1]. Teams on .NET 5 and later, or on .NET Core, are not affected by this flaw [1].

**US government systems** are among the reported victims, according to TechCrunch [5]. CISA's catalogue entry lists a due date of December 12 [3].

**Administrators patching IIS** for CVE-2026-105519 should treat it as a separate issue from CVE-2026-142748 [3][4].

## Our take

The most useful thing in this story is the product name. A nickname that points to IIS, a news cycle that talks about web servers, and a real IIS flaw patched two days later make it easy to fix the wrong thing. Microsoft's own record is clear that CVE-2026-142748 lives in .NET Framework [2], and that is where defenders should look first.

The scale of the attacks is still a matter of reporting rather than confirmation. The figures of at least 80 systems and at least 1,800 unpatched servers come from security firms and a researcher speaking to TechCrunch [5]. They are worth taking seriously, but they are not official counts.

## Open questions

- How many systems were actually breached, and which agencies, beyond the domains named through TechCrunch and Reuters [5]?
- Were affected systems patched by the December 12 due date in CISA's catalogue [3], and how many of the servers Anurag Sen counted are still unpatched [5]?
- What role did Artex play in the attacks, and can its use be confirmed independently [5]?
- Will Microsoft or CISA publish their own account of the attacks or of who is behind them?

## Sources

1. Microsoft Security Response Center — Update Guide, CVE-2026-142748: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748
2. Microsoft Security Response Center — API record, CVE-2026-142748: https://api.msrc.microsoft.com/sug/v2.0/en-US/vulnerability?$filter=cveNumber%20eq%20'CVE-2026-142748'
3. CISA — Known Exploited Vulnerabilities Catalog: https://www.cisa.gov/known-exploited-vulnerabilities-catalog
4. Microsoft Security Response Center — API record, CVE-2026-105519: https://api.msrc.microsoft.com/sug/v2.0/en-US/vulnerability?$filter=cveNumber%20eq%20'CVE-2026-105519'
5. TechCrunch — Zack Whittaker, report on attacks on US government websites, December 14, 2026: https://techcrunch.com/2026/12/14/a-fresh-wave-of-ai-led-hacks-hit-dozens-of-u-s-government-websites/
