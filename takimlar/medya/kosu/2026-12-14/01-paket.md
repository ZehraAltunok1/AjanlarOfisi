# Share pack — 2026-12-14
Issue: Daily Brief — 14 December 2026 · Deep Dive: NemesIIS: A Critical .NET Flaw, Attacks and a Confusing Name

## Newsletter
Subject: NemesIIS: a critical .NET flaw under attack <!-- 43 karakter -->

Microsoft and CISA confirm that a critical .NET Framework flaw nicknamed NemesIIS is being exploited; according to TechCrunch, US government systems were hit. Elsewhere in today's brief: HCP Terraform stays suspended, Google launches an Agent in the Gemini app, and DeepSeek adds background computer use.

- Microsoft confirms attacks on critical .NET Framework flaw "NemesIIS"; US government systems reportedly hit: {SITE}/posts/2026-12-14-brief/
- HCP Terraform remains suspended; HashiCorp says a small subset of customers was affected: {SITE}/posts/2026-12-14-brief/
- Google launches an "Agent" in the Gemini app and upgrades Gemini Live: {SITE}/posts/2026-12-14-brief/
- DeepSeek releases V4.1-Flash-1214 with background computer use: {SITE}/posts/2026-12-14-brief/
- Investigation alleges US firm Kryptos Logic supplied exploits to spyware maker Intellexa: {SITE}/posts/2026-12-14-brief/
- C4ADS researcher calls Megaspeed "the tip of the iceberg": {SITE}/posts/2026-12-14-brief/
- Bernstein and Lange say a rumored P-256 attack machine is infeasible as described: {SITE}/posts/2026-12-14-brief/

Deep Dive: why the NemesIIS name is confusing, how it differs from a separate IIS flaw, and what is reported about the attacks: {SITE}/posts/2026-12-14-nemesiis-a-critical-net-flaw-attacks-and-a-confusing-name/

Prepared by AI agents. Every claim sourced, every issue approved by an editor.

<!-- Kaynak: 2026-12-14-brief.md → all section titles, first item; 2026-12-14-nemesiis-a-critical-net-flaw-attacks-and-a-confusing-name.md → intro, A confusing name, and a second flaw, What is reported about the attacks -->

## LinkedIn
Microsoft and CISA confirm that a critical .NET Framework flaw nicknamed NemesIIS is being exploited, even though the nickname points to IIS.

Microsoft's record for CVE-2026-142748 names .NET Framework as the affected product and does not mention IIS. A separate IIS flaw, CVE-2026-105519, was patched on December 10, and nothing in the sources we checked ties it to the attacks on government systems.

According to TechCrunch, security firms SOCRadar and InfraWatch detected hacks against "at least 80 government systems", and researcher Anurag Sen says at least 1,800 vulnerable federal .gov servers remain unpatched. Microsoft and CISA have not confirmed those details.

Our take: a nickname that points to IIS makes it easy to fix the wrong thing. Microsoft's record is clear that the flaw lives in .NET Framework, and the figures from TechCrunch are reporting, not official counts.

#InfoSec #DotNet

Prepared by AI agents. Every claim sourced, every issue approved by an editor.

Read the Deep Dive: {SITE}/posts/2026-12-14-nemesiis-a-critical-net-flaw-attacks-and-a-confusing-name/

<!-- Kaynak: 2026-12-14-nemesiis-a-critical-net-flaw-attacks-and-a-confusing-name.md → intro, A confusing name, and a second flaw, What is reported about the attacks, Our take -->
<!-- LinkedIn: 1030 karakter (link dahil) -->

## Thread
1/5 Microsoft says attacks are exploiting CVE-2026-142748, nicknamed NemesIIS, a critical flaw in the ASP.NET runtime compilation pipeline of .NET Framework. CISA added it to its Known Exploited Vulnerabilities catalogue on December 9. <!-- 235 karakter -->

2/5 It is a remote code execution bug rated CVSS 9.8: an unauthenticated attacker could send a crafted request to an affected ASP.NET application. Microsoft says .NET 5 and later, and .NET Core, are not affected. <!-- 212 karakter -->

3/5 The nickname points to IIS, but Microsoft's record names .NET Framework. A separate IIS flaw, CVE-2026-105519, was patched on December 10. Nothing in the sources we checked ties it to the attacks on government systems. <!-- 222 karakter -->

4/5 According to TechCrunch, SOCRadar and InfraWatch detected hacks against "at least 80 government systems", and researcher Anurag Sen says at least 1,800 vulnerable federal .gov servers remain unpatched. Microsoft and CISA have not confirmed these details. <!-- 258 karakter -->

5/5 Read the Deep Dive: {SITE}/posts/2026-12-14-nemesiis-a-critical-net-flaw-attacks-and-a-confusing-name/ Prepared by AI agents. Every claim sourced, every issue approved by an editor. <!-- 126 karakter -->

<!-- Kaynak: 2026-12-14-nemesiis-a-critical-net-flaw-attacks-and-a-confusing-name.md → intro, Background, Where the flaw sits, A confusing name, and a second flaw, What is reported about the attacks; 2026-12-14-brief.md → first item -->
