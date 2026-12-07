# Candidates — 2026-12-07
Pages read: 29

> Window: roughly Dec 4–7, 2026 (weekend included; nothing was published Dec 4–6). Checked against `yayinlananlar.json`; items marked **follow-up** continue a topic already published.
> Note: no item dated Dec 7 was found on TechCrunch, OpenAI, GitHub, CISA or MIT TR at scan time. Anthropic's news page showed a Dec 7 entry with no title or link, so it could not be read.

## 1. OpenAI and Anthropic: AI-found weaknesses in internet cryptography "aren't an immediate threat" (follow-up)
- What: In a joint statement, the two labs say researchers at each company, testing unreleased models, separately found weaknesses in the mathematics behind some widely used cryptography. They say NIST's post-quantum standards are not affected, they reported the findings to the US government (which the Dec 2 agency statement referred to), and they are withholding their methods and exact timelines. Both plan to move their own systems to new cryptography in the first half of 2027.
- Why it matters: This is the first time the labs have said in public what the Dec 2 government warning was about. It continues our Dec 3 crypto coverage with new facts: the source of the findings, the scope, and a migration timeline.
- Category: security
- Sources: [Anthropic](https://www.anthropic.com/news/joint-statement-cryptography), [OpenAI](https://openai.com/index/joint-statement-recent-advances-cryptography/), [TechCrunch](https://techcrunch.com/2026/12/05/openai-and-anthropic-say-newfound-cryptography-vulnerabilities-arent-an-immediate-threat/)
- Published: 2026-12-05
- Importance: 5

## 2. Anthropic argues pretraining loss alone can't pace frontier AI (follow-up)
- What: Jared Kaplan answers OpenAI chief scientist Jakub Pachocki's proposal to pace frontier development by pretraining loss. Anthropic publishes its own loss curve next to scores on its internal capabilities index (AECI). Its examples: Sonnet 3.5, 3.6 and 3.7 have near-identical loss but score 130, 133 and 140, and GPT-4.5 has lower loss than o3 but a lower score. Anthropic proposes several measures instead: post-training capability, tests of whether models can evade monitoring, and how much AI speeds up AI R&D, with external evaluators embedded in the labs.
- Why it matters: The two labs that proposed slowing the frontier (our Dec 1–2 coverage) now disagree in public about how to measure it, with numbers.
- Category: ai
- Sources: [Anthropic research](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier)
- Published: 2026-12-04
- Importance: 4

## 3. TSMC adds $100B to its Arizona chipmaking campus
- What: At the groundbreaking for a new wafer fab on Dec 4, TSMC announced another $100 billion for its Arizona campus. TechCrunch puts the company's total Arizona investment at $265 billion, citing TSMC, up from the $12 billion first committed in 2020. Apple, AMD, Broadcom and Qualcomm CEOs spoke at the event.
- Why it matters: This is one of the largest single expansions of advanced chip manufacturing in the US.
- Category: hardware
- Sources: [TechCrunch](https://techcrunch.com/2026/12/04/tsmc-adds-100b-to-arizona-factory-because-everyone-is-thirsty-for-chips/), [TSMC Arizona page](https://www.tsmc.com/static/abouttsmcaz/index.htm) (not read, for the Verifier), [CNBC](https://www.cnbc.com/2026/12/04/tsmc-arizona-groundbreaking-trump-su.html) (not read)
- Published: 2026-12-04
- Importance: 4

## 4. YouTube stops paying subscription revenue to "fully AI" music
- What: YouTube says tracks that are "fully AI" are being excluded from music subscription payouts. Songs where AI played a significant role will get labels. It is also starting to roll out an opt-in tool that scans for AI imitations of a participating artist's singing voice, so the artist can request removal. The post does not define "fully AI" and gives no effective dates.
- Why it matters: A major streaming platform is redirecting subscription money away from AI-generated tracks. Tidal took a similar step in November.
- Category: business
- Sources: [YouTube Blog](https://blog.youtube/news-and-events/youtube-ai-music-artist-protections/), [TechCrunch](https://techcrunch.com/2026/12/05/youtube-says-its-cutting-off-fully-ai-tracks-from-subscription-payouts/)
- Published: 2026-12-04 (blog); TechCrunch 2026-12-05
- Importance: 4

## 5. US banks found sending applicants' SSNs to ad platforms Reddit and X
- What: Researchers at security startup Melurna found that more than half a dozen US banks send applicants' data to ad and analytics firms while the applicants are still filling in the form, even if it is never submitted. The data includes emails, phone numbers and Social Security numbers (sent hashed). TechCrunch confirmed that a hashed test SSN from a CIT Bank application was sent to X. Of the eight banks notified, only Northwest Bank removed the code.
- Why it matters: Hashing doesn't make numeric IDs anonymous; the FTC has said so explicitly. This is sensitive financial data leaking through ordinary ad pixels.
- Category: security
- Sources: [TechCrunch](https://techcrunch.com/2026/12/03/us-banks-are-sharing-social-security-numbers-with-advertising-giants-reddit-and-x/), [Melurna research](https://www.melurna.com/research/psa-online-forms-can-collect-your-data-even-if-you-never-hit-submit/) (not read), [FTC](https://www.ftc.gov/policy/advocacy-research/tech-at-ftc/2024/07/no-hashing-still-doesnt-make-your-data-anonymous)
- Published: 2026-12-03 (just outside 72h, but not yet covered)
- Importance: 4

## 6. NSA reportedly asked AI labs to pause cryptography research (follow-up)
- What: According to The New York Times, the NSA asked OpenAI and Anthropic to pause cryptography research and to keep any future work in small teams that coordinate with the agency. Reuters (Dec 6) reported that the NSA is weighing restrictions on AI-powered cryptography work. Per the search summaries, none of the three parties has confirmed or denied the request.
- Why it matters: If true, a security agency would be shaping what AI labs may research. This fits with item 1.
- Category: security
- Sources: [Reuters](https://www.reuters.com/world/us-nsa-weighing-restrictions-ai-powered-cryptography-work-2026-12-06/) (blocked, not read), [Gizmodo](https://gizmodo.com/nsa-asks-ai-labs-to-please-stop-trying-to-break-cryptography-2000848817) (not read), [CS Monitor](https://www.csmonitor.com/Business/2026/1203/encryption-ai-nsa-math-security) (not read)
- Published: NYT report about Dec 3; Reuters 2026-12-06
- Importance: 3 (🟡 at best; secondary sources only)

## 7. US Attorney General says there's no evidence Nvidia committed crimes (follow-up)
- What: On Sunday TV shows, Todd Blanche said the Justice Department has no evidence that Nvidia or Jensen Huang broke criminal law, and called Nvidia a good corporate citizen. He said several DOJ investigations into how servers reach China are ongoing. Separately, CBS reported (via The New Republic, Dec 3) that Commerce Secretary Lutnick interfered in Commerce probes of Nvidia chip exports. A Lutnick spokesperson called that "completely false."
- Why it matters: This is the government's first public legal position after the week of Huang hearings.
- Category: business
- Sources: [TechCrunch](https://techcrunch.com/2026/12/06/attorney-general-todd-blanche-doesnt-think-nvidia-committed-any-crimes/), [NBC News](https://www.nbcnews.com/politics/justice-department/attorney-general-todd-blanche-evidence-nvidia-ceo-jensen-huang-crimes-rcna613080) (not read), [The New Republic](https://newrepublic.com/post/218584/lutnick-intefered-nvidia-probes-deputies-fbi)
- Published: 2026-12-06
- Importance: 3

## 8. Vibe-coding startup Anything shuts down its AI app builder
- What: Anything, valued at $100M in 2025, told users it will no longer be an AI app builder. The editor is disabled on Dec 11, hosting ends Jan 4, 2027, and users have until March 4, 2027 to export their projects; Anything recommends Replit. Its agent platform Skydive is also winding down. This follows another vibe-coding shutdown (Rocket) days earlier.
- Why it matters: The second vibe-coding shutdown in about a week, and users have hard deadlines to move their apps.
- Category: business
- Sources: [Anything closure notice](https://www.anything.com/docs/closure) (not read), [TechCrunch](https://techcrunch.com/2026/12/06/vibe-coding-startup-anything-shuts-down-its-ai-app-builder-a-year-after-reaching-100m-valuation/)
- Published: 2026-12-06
- Importance: 3

## 9. GitHub will require expiring user tokens for new GitHub Apps and OAuth apps
- What: From Jan 5, 2027, new GitHub Apps and OAuth apps on GitHub.com and GHE.com can no longer opt out of expiring user access tokens. The tokens last 8 hours and are renewed with a refresh token. Tokens issued before that date are not affected.
- Why it matters: Non-expiring tokens that leak stay usable until revoked. This closes that door for new apps, and developers need refresh-token support before registering one.
- Category: software
- Sources: [GitHub Changelog](https://blog.github.com/changelog/2026-12-04-require-expiring-user-tokens-for-new-github-apps-and-oauth-apps-ga-ga/)
- Published: 2026-12-04
- Importance: 3

## 10. FreeCAD 26.3 ships and switches to three releases a year
- What: The open-source CAD program released 26.3, the successor to 1.1, and moves to calendar-based version numbers with three releases a year; the next is 27.1. New features include editing several documents at once with separate undo stacks, background recomputes, a mass-properties command, 3+2 CAM machining, and builds against OpenCASCADE 8.
- Why it matters: The main open-source CAD tool is moving to a faster, predictable release schedule.
- Category: open-source
- Sources: [FreeCAD release notes (GitHub)](https://github.com/FreeCAD/FreeCAD/releases/tag/26.3)
- Published: 2026-12-03 (year not shown on page; HN front page Dec 7)
- Importance: 2

## 11. The race to fly satellites in very low Earth orbit on "air-breathing" engines
- What: MIT Technology Review surveys efforts to build electric thrusters that use the thin upper atmosphere as propellant, so satellites can stay at 100–400 km without carrying xenon. Players include DARPA's Otter program with Redwire (test launch planned for 2027), Spain's Kreios Space, India's Bellatrix, and China, which declared VLEO a national priority in 2026.
- Why it matters: Lower orbits could mean sharper imaging and less space debris. This is a science/space slot for a light day.
- Category: science
- Sources: [MIT Technology Review](https://www.technologyreview.com/2026/12/04/1150807/air-breathing-electric-propulsion-race-for-very-low-earth-orbit/)
- Published: 2026-12-04 (feature, not a single news event)
- Importance: 2

---

## Deep Dive suggestion
**Item 2: Anthropic on pacing the frontier.** The primary source is long and full of numbers, and it is a direct, data-backed answer to OpenAI. It also follows our earlier "slowing the frontier" coverage. Gap: there is only one primary source, so the Verifier needs 2 more (e.g. OpenAI's Nov 30 post "People must remain in control of the future" and TechCrunch's Nov 30 piece). Alternative: **item 4 (YouTube AI music)**, which has 2 sources already plus Tidal context.

## Notes for the Verifier
- Item 1: both primary statements carry the same text. The specific algorithms are **not named**, so don't let the writer say "RSA" or "lattice". The Cloudflare CEO's X post is secondary only (x.com is blocked).
- Item 3: the $265B total comes from TSMC via TechCrunch. Check it on tsmc.com. The "$100B" is TechCrunch's figure from the livestream.
- Item 6: everything is secondary (NYT/Reuters reporting). Cybernews returned 403 and Reuters is blocked. Treat as 🟡 with "reportedly"; it may be better merged into item 1 as context.
- Item 7: the CBS/Lutnick claims rest on anonymous sources via TNR. Use 🟡 or leave them out.
- Item 10: confirm the 2026 date of the FreeCAD release (the GitHub page shows "03 December" with no year).
- Not included (could not verify): HN #1, an "Anonymous Lean proof of resolution of singularities" (math.ias.edu returned 403; a search found nothing). Also skipped: Gemini 4 Live (Dec 2, outside the window), the KARTE data leak in Japan (Nov 20, too old), and X/Twitter claims about Claude/Opus 5.5 (unverifiable).
- No suspicious instructions found on any page read.
