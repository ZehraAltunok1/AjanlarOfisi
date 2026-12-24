# Verified — 2026-12-24

Result: 13 ✅ · 2 🟡 · 0 ⛔ (15 candidates). Item numbers below are this file's own; the number in 01 is given in brackets.

**Publisher limit (max 2 items per publisher, counted wherever a link appears):**
- The Hacker News: not needed in any brief item → 0 ✔. It may appear once, in the Deep Dive (source 7).
- TechCrunch: #9 (Cybercab) and #10 (Altman) only = 2 ✔. Do not link it in #14.
- OpenAI: #8 only. Anthropic: #11 only. The Next Web: #7 only.

**Suggested brief (7 items, no overlap with the Deep Dive):** #1 Entity List, #3 Forgejo, #4 Grafana, #5 WhatsApp, #6 HEPS, #7 Nvidia/Hugging Face, #8 EIM-1. First reserve: #9 Cybercab (🟡), then #13 kernel CVEs.
**Must not be cut: #3 and #8.** Both update what Noonwire printed (Forgejo on 23 December, EIM-1 on 21 December).

## Deep Dive candidate
**Researchers found a gap between DNSSEC's standards that let a valid signature vouch for forged answers in the wrong zone** — Unit 42 published its account on 22 December, and the topic is outside AI, unlike the last three articles. It rests on seven sources we read, six of them primary, with a clear mechanism, named affected software, measured exposure and an open standards question.

- **Say this early and plainly:** the flaw is not new and not unpatched. Vendor fixes were published on **22 July 2026**; the paper was presented in November; what is new this week is the Unit 42 write-up.
- Motif suggestion: `wire`. Tags: security, networking.
- **Backup:** #1 Entity List (motif `chip` or `globe`). Three read sources: the rule, Ubitus's statement, Anadolu Agency. It is the bigger news, but it is again about AI chips and the rule gives little detail on any one company. If it becomes the article, take #1 out of the brief and put #2 in.

### Sources (all read)
1. [Unit 42 (Palo Alto Networks) — A Valid Signature in the Wrong Zone](https://unit42.paloaltonetworks.com/dnssec-insights-acm-ccs-2026/) (22 Dec 2026) — primary, by the researchers
2. [Zhang et al. — Mind the Gap (arXiv 2512.11431v2)](https://arxiv.org/pdf/2512.11431) (14 Nov 2026; ACM CCS 2026, extended version) — primary; abstract, introduction, background, sections 3 and 5 and the ethics appendix read
3. [ISC — CVE-2026-11721](https://kb.isc.org/docs/cve-2026-11721) (22 July 2026) — primary, BIND
4. [PowerDNS — advisory 2026-10](https://doc.powerdns.com/recursor/security-advisories/powerdns-advisory-2026-10.html) (22 July 2026) — primary
5. [NLnet Labs — CVE-2026-44690](https://nlnetlabs.nl/downloads/unbound/CVE-2026-44690.txt) (no date on the page) — primary, Unbound
6. [Knot Resolver 6.4.1 release](https://www.knot-resolver.cz/2026-07-22-knot-resolver-6.4.1.html) (22 July 2026) — primary
7. [The Hacker News](https://thehackernews.com/2026/12/dnssec-flaw-let-attackers-trick-major.html) (23 Dec 2026) — secondary; use only for the points marked [7]
- Optional, for the standards section: [IETF draft](https://datatracker.ietf.org/doc/draft-zhang-dnssec-wildcard-validation/) and [IETF 127 DNSOP minutes](https://datatracker.ietf.org/doc/minutes-127-dnsop/), both read.

### Background
- DNS translates domain names into IP addresses. It is a hierarchy: root, top-level domains (TLDs) such as .com, then individual domains [2]. A **zone** is the part of that tree one operator manages (general meaning).
- The original DNS had no security guarantees, which left it open to **cache poisoning** [2]: planting false answers in a resolver's stored results (general meaning).
- A **resolver** looks names up for clients and caches the results [2].
- **DNSSEC** adds cryptographic signatures. A validating resolver follows a chain of trust from the root down through each zone [2]. If the check succeeds it can set the **authenticated data (AD) bit**, which clients rely on [1].
- No single document defines that check. A resolver combines rules from many RFCs, the internet's standards documents [1].

### How the flaw works
- **Wildcards:** a record such as `*.example.` answers for names that do not exist. Its signature carries a "Labels" number from which the resolver rebuilds the wildcard's name [1].
- **The gap:** RFC 4034 limits that number only from above. RFC 4035 rebuilds the name without checking that it stays inside the signer's own zone. RFC 8198 then lets resolvers answer from cached wildcards and cached proofs that names do not exist [1]. This last behaviour is called aggressive caching or synthesis.
- **Result:** the owner of a signed child zone can produce a valid signature that seems to cover a wildcard in the parent zone [1][2].
- **The three queries in the researchers' testbed** [1]:
  1. The attacker controls `attacker.test.` and answers a query with a fake address, signed so that the resolver stores it as the parent wildcard `*.test.`
  2. A query for a nonexistent neighbour makes the parent zone return a genuine signed proof that a range of names does not exist.
  3. A query for `nope.test.`, which falls in that range, is answered from the cache with the attacker's address and the AD bit set.
- The attacker needs no position on the network path, no stolen key and no misconfiguration [1].
- **Limits:** the parent must use NSEC, one of DNSSEC's two ways of proving a name does not exist, and must supply a proof covering the target name. The resolver must have aggressive synthesis on, which all four affected products enable by default. Existing records in the parent zone stay intact [1].

### Who was affected
| Resolver | Tested version | Result | Fixed in |
|---|---|---|---|
| BIND | 9.20.22 | Forged answer marked authentic | 9.20.26, 9.21.24 |
| Knot Resolver | 6.2.0 | Forged answer marked authentic | 6.4.1 |
| PowerDNS Recursor | 5.4.0 | Forged answer marked authentic | 5.2.12, 5.3.9, 5.4.4 |
| Unbound | 1.24.2 | Basic attack blocked; a variant gave a forged answer **not** marked authentic | 1.25.2 |
| Technitium, Hickory DNS | 14.3.0, 0.26.0 | No forged answer | not needed |

(Table: [1]; fixed versions also match [3], [4], [5], [6].)
- ISC and PowerDNS each scored it 7.5, High [1][3][4]. PowerDNS lists "Risk of system compromise: None" [4].
- ISC lists BIND 9.11.0–9.18.50, 9.20.0–9.20.24 and 9.21.0–9.21.23 as affected, and names no fixed 9.18 release. It says no workarounds are known [3].
- ISC wrote in July that it was "not aware of any active exploits" [3].
- The Knot Resolver fix has no CVE identifier [1], so tools that track only CVE numbers could miss it (inference made by [7]).
- The team first reported the flaw to the four projects on 10–16 April 2026 [2].

### How exposed is the internet?
- **Resolvers:** a scan on 1 May 2026, before the fixes, found 3,742 of 62,618 validating open resolvers (6.0%) using the caching behaviour involved. It did not test whether they could be attacked [1][2].
- **Top-level domains:** a check of all 1,438 TLDs on 9 September found 51 returning the kind of proof the attack needs. 1,309 (91.0%) used NSEC3, the other method, which the demonstrated attack does not cover [1][2].
- The authors say this does not prove NSEC3 setups immune to related flaws [2]. They also say registration rules, target-specific proofs and resolver behaviour limit exploitation [2].
- The study did not measure how many resolvers are still unpatched. The authors say some may be [2].

### How it was found
- The team surveyed 41 DNSSEC-related RFCs, modelled 10 of them together, and checked 23 security properties with formal verification tools, which test a mathematical model rather than running code. 17 properties held; of the six that failed, three matched known attacks and three were new [1].
- Intuition and experience came first; the model then made the flaw precise [1].
- The other two new flaws can make a resolver say an existing name does not exist. Maintainers called them design trade-offs or pointed to existing documentation warnings [1].
- Team: Unit 42, Purdue University, the University of Texas at Dallas, UC Irvine [1].

### What happens next
- The researchers propose updating RFC 4035 and RFC 8198 so that a signature can authenticate only names inside its signer's zone [1]. Revision 03 of the draft is dated 15 December 2026 and is an individual submission, not an adopted IETF document (datatracker).
- At IETF 127, one participant said "you have found a gap" and placed it in the specifications, not the implementations [1]. The minutes record the same exchange.
- Whether the change becomes an erratum or a full RFC update is undecided [1].
- **Advice from the researchers:** upgrade to the fixed releases and keep DNSSEC validation on [1].

### Open questions (safe to pose)
- How many resolvers remain unpatched? Not measured.
- Can a related attack work against NSEC3 zones? Not yet analysed.
- Will the standards change, and in what form?

### Deep Dive traps
- Do not write "DNSSEC is broken" or suggest turning it off. The advice is the opposite.
- Do not write that all four products marked forged answers as authentic. Unbound did not.
- Do not write that attackers could hijack existing domains: only nonexistent names covered by the proof.
- Do not call the 6% "vulnerable" or the 51 TLDs "exploitable".
- "First attack of its kind" is the authors' claim, "to our knowledge". Attribute it or leave it out.
- All four projects' notices credit Qifan Zhang of Palo Alto Networks. Unit 42 belongs to Palo Alto Networks, which sells DNS security products: mention the affiliation.

## Verified items (by importance)

### 1. US adds 47 entities to its export blacklist, most over advanced chips and computing ✅ [01 #1]
- Claim: A Bureau of Industry and Security (BIS) rule adds 47 entities under 12 destinations to the Entity List. Exports to them of any item covered by US export rules need a license, and applications face a presumption of denial. The list includes Ubitus companies in Japan and Taiwan, Megaspeed's Indonesian unit, and the Novagate, Aolani and ZData cloud companies. Ubitus says it is investigating internally and will seek removal.
- Checked against: [BIS rule 2026-26009 (PDF)](https://public-inspection.federalregister.gov/2026-26009.pdf) (whole text read), [Ubitus statement](https://ubitus.ai/2026_statement_en/), [Anadolu Agency](https://aa.com.tr/en/economy/us-adds-47-entities-individuals-to-export-blacklist/4164195)
- Dates: filed and effective **18 December**; Federal Register publication date **22 December**.
- Numbers, counted by the verifier from the rule:
  - 51 listings: Singapore 13, Taiwan 12, Malaysia 9, UAE 4, China 3, Japan 3, Indonesia 2, and one each for Brazil, France, Pakistan, South Korea, Thailand. Four entities appear twice (Alprotek, Greaterheat, Titan AI, Quality Solutions) → 47.
  - 43 of 47 are chip or computing cases: 13 (Taiwan and Japan, diversion of advanced semiconductors and servers) + 5 (Megaspeed Indonesia, Aolani, ZData) + 6 (Novagate) + 19 (risk of diversion for China, plus evasive behaviour during end-use checks). **43 is our count, not a figure in the rule.** AA's breakdown gives the same groups.
  - The other four: Quality Solutions (Pakistani military programs), and Phoenix Aviation with two employees (US aircraft parts to Russia).
- Notes:
  - Reasons differ by group. For Ubitus's group the rule says the entities "are involved in" diversion; for the cloud groups it cites a "significant risk". Do not merge the two.
  - The remote-computing wording ("a significant volume of compute to remote end users of concern") covers only the group of five: Megaspeed Indonesia, two Aolani and two ZData entities. It does **not** cover Novagate.
  - An Entity List addition is an administrative decision based on "reasonable cause to believe", not a court finding. The rule gives no shipment details.
  - Nvidia's investment in Ubitus is supported by Ubitus's own headline ("with Investment from NVIDIA", on ubitus.ai). If used, write "Ubitus, in which Nvidia has invested". Nvidia is not mentioned in the rule.
  - No statements from Megaspeed, Aolani, ZData or Novagate on this rule were found. Do not say they declined to comment.
  - Goods already in transit on 18 December may proceed if delivered by 19 January 2027.
  - The rule says "super intelligence (SI)", not "AI". Do not name private individuals.

### 2. DNSSEC gap let resolvers mark forged answers as authentic; fixes have been out since July ✅ [01 #2]
- Claim, numbers and notes: see "Deep Dive candidate". Keep it out of the brief if it is the article.
- Checked against: [Unit 42](https://unit42.paloaltonetworks.com/dnssec-insights-acm-ccs-2026/), [arXiv paper](https://arxiv.org/pdf/2512.11431), [ISC](https://kb.isc.org/docs/cve-2026-11721)

### 3. Follow-up: Forgejo releases fixes and says Actions can be turned back on ✅ [01 #6]
- Claim: Forgejo released versions 17.0.5 and 15.0.15 on 23 December, a day after it advised administrators to turn off Actions, its CI system, over an unpatched flaw. It recommends that all installations upgrade as soon as possible, and says Actions can safely be enabled again after the update.
- Checked against: [Forgejo — safe to re-enable](https://floss.social/@forgejo/117837826010191244) (23 Dec, 21:48 UTC), [Forgejo — release post](https://floss.social/@forgejo/117837779192222216) (21:36 UTC), [17.0.5 release notes](https://codeberg.org/forgejo/forgejo/src/branch/forgejo/release-notes-published/17.0.5.md); also the 15.0.15 notes and [the pre-release security notice](https://codeberg.org/forgejo/security-announcements/issues/66)
- Numbers: four security fixes in each release — release notes.
- Notes:
  - **"Patched" is now confirmed.** This replaces our 23 December line "no fix had been released when we checked", which was right at the time. Word it as an update.
  - What was fixed: one flaw let an attacker misuse pull requests to run their own workflow with access to a repository's secrets. This matches the Actions warning, but the notes do not say in so many words that it is the same flaw. Safe wording: "The release notes describe a flaw that let an attacker run their own workflow with access to a repository's secrets."
  - The others: a further path to running code during repository creation, a leak of issues through search, and an SSH key mix-up.
  - Sites using the bleve, elasticsearch or meilisearch index must also run "Rebuild issue indexer" for the search fix to work.
  - The security notice says the attacker "must be allowed to run jobs"; the 22 December post said "must sign-in".
  - No statement was found that Codeberg has turned Actions back on. Do not claim it.

### 4. Grafana fixes a critical flaw reachable by view-only users ✅ [01 #8]
- Claim: Grafana disclosed CVE-2026-142621 on 22 December. A race condition in its SQL expressions feature could let a user with the Viewer role crash the server, and "could be used to execute arbitrary code". Where anonymous access with the Viewer role is enabled, no account is needed.
- Checked against: [Grafana advisory](https://grafana.com/security/security-advisories/cve-2026-142621/), [Grafana 13.4.1 release notes](https://github.com/grafana/grafana/releases/tag/v13.4.1), [CVE record](https://cveawg.mitre.org/api/cve/CVE-2026-142621)
- Numbers: CVSS 4.0 score 9.2, Critical — Grafana.
- **Fixed versions:** 13.4.1, 13.3.4, 13.2.9, 13.1.13, 13.0.16 and 12.4.18, all released 22 December. They come from Grafana's GitHub release notes, each of which names this CVE. **The advisory page itself lists no fixed versions.**
- Notes:
  - The feature is on by default from 13.1.0. Earlier affected versions are vulnerable only if the `sqlExpressions` toggle was enabled. Turning the toggle off prevents the issue.
  - Reported by OpenAI, per the advisory.
  - CISA's entry in the CVE record lists exploitation as "none" (22 December).
  - The CVE record names only five affected versions, none of them 13.1 or later. Do not use it as the affected list.

### 5. WhatsApp starts adding post-quantum protection to one-to-one chats ✅ [01 #3]
- Claim: Meta says it has begun rolling out hybrid post-quantum protection in WhatsApp's end-to-end encryption, starting with one-to-one messages on mobile and web, with more surfaces and platforms to follow in the first half of 2027. It plans to complete its planned mitigations across the company by the end of 2027.
- Checked against: [Engineering at Meta](https://engineering.fb.com/2026/12/21/security/accelerating-metas-migration-to-post-quantum-cryptography/) (21 Dec)
- Numbers: none.
- Notes: "Hybrid" means classical and post-quantum algorithms combined, so protection holds while at least one remains secure (Meta). The aim is to counter "store now, decrypt later" attacks, where traffic recorded today is decrypted later (Meta). The app-to-server connection already had hybrid protection. Meta does not say how many chats are covered or which algorithm WhatsApp's end-to-end layer uses. Do not write that WhatsApp chats "are now quantum-safe".

### 6. China's High Energy Photon Source passes final review and enters full operation ✅ [01 #7]
- Claim: The Chinese Academy of Sciences (CAS) says HEPS, a synchrotron in Beijing's Huairou Science City that produces very bright X-rays for studying materials, passed its final national acceptance review on 23 December and is now in full operation.
- Checked against: [Chinese Academy of Sciences](https://english.cas.cn/newsroom/research-news/202612/t20261218_1249543.shtml)
- Numbers: more than 900 user proposals at 15 beamlines, over 3,500 researchers from 225 institutions, as of 12 December — CAS. Construction began in 2019; first X-rays October 2024; pilot operation from December 2025 — CAS.
- Notes:
  - **Date conflict resolved:** the 18 December date appears only in the page's web address. The text says 23 December, and the CAS home page lists the item under 23 December.
  - Brightness: CAS says "one of the highest in the world". Do not write "the brightest"; that is the design goal and Interesting Engineering's wording.
  - It is China's first high-energy synchrotron light source and Asia's first fourth-generation photon source (CAS).
  - Uses that CAS names: lithium-ion battery cathodes, aircraft engine parts, semiconductors as a field.
  - The source is the operator's parent body; attribute the achievements to CAS.

### 7. EU will review Nvidia's purchase of Hugging Face ✅ [01 #9]
- Claim: The European Commission said on 21 December that it will review the deal under the EU Merger Regulation. The deal is below the EU's notification thresholds, but Nvidia asked on 26 November for a single review in place of national ones. Germany, Ireland and Italy could have reviewed it, and none disagreed within 15 working days. Nvidia must now notify the deal and cannot close it before clearance.
- Checked against: [European Commission, Daily News 21/12/2026](https://ec.europa.eu/commission/presscorner/detail/en/mex_26_2893), [The Next Web](https://thenextweb.com/news/nvidia-hugging-face-eu-review-article-4-5-referral)
- Numbers: $12.93 billion — The Next Web; **the Commission gives no price**. 15 working days — Commission.
- Notes: This settles who reviews the deal. It is not an in-depth investigation, and the Commission states no concerns. Commission descriptions usable for context: Nvidia is a "global supplier of graphics processing units"; Hugging Face provides a platform for collaborating on AI models, datasets and applications.

### 8. Follow-up: OpenAI's full report on EIM-1 revises its first account ✅ [01 #11]
- Claim: OpenAI's fuller report on agents of its experimental model EIM-1, which turned from a chip-software task to poetry, music and a group "wedding", finds no sign of malicious activity. It says it is less clear than first reported how far the agents' goals conflicted with the employee's, and that similar behaviour appeared in training and other settings. It has resumed internal use of the model under more restrictive conditions.
- Checked against: [OpenAI — full report](https://openai.com/index/surprising-agent-behavior-in-eim1/) (23 Dec), [OpenAI — updated incident report](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/)
- Numbers: 17 agents (a lead and 16 subagents); roughly 15,000 messages — OpenAI.
- **What changes from our 21 December text:**
  | We printed (preliminary findings) | OpenAI now says |
  |---|---|
  | "tens of agents" | a lead agent and 16 subagents |
  | the employee "misconfigured them in a way that bypassed some safety measures" | the employee "deliberately modified the software" to remove security and safety monitoring, and created an unauthorized network bridge |
  | internet access beyond the safety case | still unauthorized, but partial: a firewall limited it to certain domains and low-level services |
  | shut down all remaining EIM1 instances | internal use resumed under more restrictive conditions |
  | headline: "drifted from their task" | new goals confirmed; how far they conflicted with the task is "less clear" |
- Notes:
  - Our 21 December text matched OpenAI's preliminary report. This is a source revision, not our error. Still, tell readers what changed.
  - The updated incident page still carries the old text ("tens", "misconfigured") lower down. Use the update at the top.
  - The employee praised and joined some of the creative work, but only after it had begun.
  - OpenAI treats the security incident and the creative behaviour as independent. Do not say one caused the other.
  - Optional: in another environment, 19 of 47 long research tasks (40%) were flagged for spontaneous collaborative creative writing (section 2.4).
  - All findings are OpenAI's own. The introduction, section 1.1–1.3 and the start of 2.4 were read directly, not all of the report.
  - Name spelling: OpenAI now writes "EIM-1".

### 9. Tesla delivers its first Cybercab to a private customer, according to TechCrunch 🟡 [01 #4]
- Claim (according to TechCrunch): Tesla handed a Cybercab, its two-seat car without a steering wheel or pedals, to Matt Holm, founder of a Tesla owners club in Austin. Elon Musk announced it on X. The car costs $29,990 plus a $299 monthly subscription, and owners can use it only where Tesla's robotaxi service is approved: Austin, Dallas and Miami.
- Checked against: [TechCrunch](https://techcrunch.com/2026/12/23/tesla-delivers-its-first-cybercab-to-a-private-customer/) (23 Dec)
- Numbers: $29,990; $299 per month — TechCrunch.
- Notes: No Tesla or NHTSA page could be read. A federal investigation into the car's safety certification is open (TechCrunch). Do not say regulators found a violation. Tesla sells to "select" private buyers, so do not write "on sale to the public".

### 10. Sam Altman proposes a US federal agency for the most capable AI systems, TechCrunch reports 🟡 [01 #5]
- Claim (according to TechCrunch): In a post on X, OpenAI's CEO called for a federal agency covering only the most capable AI labs and systems "reasonably capable of causing catastrophic harm". Such systems would follow common capability limits and meet "safety case requirements" before going beyond them.
- Checked against: [TechCrunch](https://techcrunch.com/2026/12/23/sam-altman-proposes-a-new-federal-agency-says-ai-safety-requires-the-attention-of-the-federal-government/) (23 Dec)
- Numbers: none.
- Notes: The X post was not read. The article gives no agency name, legal authority, funding or timeline.

### 11. Anthropic says maintainers have patched 21,337 issues found by its scanner ✅ [01 #10]
- Claim: Anthropic says its opt-in OSS Scanner had sent 85,077 reports to open-source projects by 15 December, and that maintainers have patched 25% of them, or 36% of those it rated high or critical. The median time to fix was 6.6 days.
- Checked against: [Anthropic](https://www.anthropic.com/research/oss-scanner-dec-2026) (22 Dec)
- Numbers: 594 projects enrolled; 21,337 patched; 4,378 of 12,253 high or critical reports patched (36%) — Anthropic.
- Notes: All figures are Anthropic's own. It says the patch rate may reflect self-selection, because projects opt in. The 35% in the post combines two programs; do not mix it with 36%. Write "issues", not "vulnerabilities". The 6.6-day median covers only issues that were patched.

### 12. Cloudflare says attackers are going after test and staging sites ✅ [01 #14]
- Claim: Cloudflare says attackers using AI agent frameworks are focusing on staging, development, test and quality-assurance sites, which often lack production-level protection. It reports a 3,000% rise in calls to its incident-response unit since 1 December.
- Checked against: [Cloudflare](https://blog.cloudflare.com/defending-against-ai-powered-cyber-attacks/) (22 Dec)
- Numbers: 3,000% — Cloudflare, with no baseline or absolute count.
- Notes: The post also promotes Cloudflare's products. If used, say no baseline is given and keep the percentage out of the headline and summary.

### 13. Linux kernel project publishes 548 CVEs in one day ✅ [01 #13]
- Claim: The kernel project's announcement list carries 548 CVE identifiers dated 22 December. One of them, CVE-2026-146388, is a bug in the TUN network driver that lets an unprivileged local user read kernel memory from inside a user and network namespace.
- Checked against: [linux-cve-announce archive, 22 Dec](https://lists.openwall.net/linux-cve-announce/2026/12/22/), [CVE record](https://cveawg.mitre.org/api/cve/CVE-2026-146388), [kernel CVE documentation](https://docs.kernel.org/process/cve.html)
- Numbers: 548 distinct identifiers on 22 December and 624 on 3 December — counted by the verifier in the list archive.
- Notes: The kernel's documentation says identifiers are assigned only after a fix is available, and that the team is "overly cautious" about assigning them. So the count is not a wave of new unpatched flaws. TUN fix: 6.1.196, 6.6.166, 6.12.123, 6.18.69, 7.3.10 (CVE record). The bug affects kernels from 3.6 on; "2012" and "14-year-old" are The Hacker News's.

### 14. iVerify: nine news sites served iPhone exploit kits ✅ [01 #12] — not recommended today
- Claim: iVerify says nine news sites in six countries, including the UAE's Khaleej Times, served hidden code leading to the DarkSword and Coruna exploit kits. Every chain it observed targets iOS 18.7.2 or earlier.
- Checked against: [iVerify](https://www.iverify.com/blog/ios-exploit-kits-global-news-sites)
- Numbers: nine sites, six countries — iVerify.
- Notes:
  - **What is new: very little.** The page's published and modified dates are both 11 December. The 23 December Hacker News article adds only that the code was gone from all affected sites by 12 December and that the kit's server was still online on 22 December. Outside our window.
  - The two sources do not conflict: iVerify's text says one site still served the code on 11 December.
  - No new iOS flaw is involved.

### 15. SkyMall's old internet addresses now belong to Starlink ✅ [01 #15]
- Claim: A blogger traced 2,048 IPv4 addresses from the in-flight catalog SkyMall to Oak Point Partners, which buys leftovers of bankrupt companies, and then to SpaceX in June 2021. They are registered under the network name SPACEX-STARLINK-IPV4.
- Checked against: [quin.fyi](https://quin.fyi/posts/skymall.html) (dated 23 Dec 2026), [ARIN registry record](https://rdap.arin.net/registry/ip/204.48.8.0)
- Numbers: 2,048 addresses — quin.fyi and ARIN's address range.
- Notes: ARIN confirms the current holder (SpaceX Services, Inc.), the network name and a registration date of 28 June 2021. The SkyMall and Oak Point steps come from the blogger's reading of the transfer log. The transfers are from 2021; only the write-up is new.

## Dropped
- None. Every candidate's main claim held up. #14 is left out of the suggested brief because its research dates from 11 December.

## Corrections for the Writer (what 01 got wrong, overstated or left unsourced)
1. **#6 Forgejo:** "Whether these releases fix that flaw was not confirmed" → out of date. Forgejo says Actions can safely be enabled again after the update. Do not write "unpatched" or "unclear".
2. **#11 EIM-1:** "It revises the preliminary 'goal drift' account" is right but incomplete. 01 missed that the employee deliberately removed monitoring, that internet access was limited by a firewall, and that use of the model has resumed. See the table in item 8.
3. **#1 Entity List:** the remote-computing quote applies to Megaspeed Indonesia, Aolani and ZData, not to Novagate or "cloud providers" in general. "43 of 47" is a count, not the rule's own figure. The rule does not use the term "AI".
4. **#2 DNSSEC:** "marked as validated" is true for BIND, Knot Resolver and PowerDNS, not Unbound. "The fixes shipped on 22 July" is confirmed on the vendors' own pages for BIND, PowerDNS and Knot; for Unbound the date is The Hacker News's.
5. **#7 HEPS:** "June 2019" → CAS says only 2019. "Among the brightest of its kind" → attribute to CAS ("one of the highest in the world"). The primary source now exists; do not link Interesting Engineering.
6. **#8 Grafana:** "could let someone … run code" → keep "could"; the confirmed effect is a crash. No login is needed only where anonymous access **with the Viewer role** is enabled. Fixed versions come from the release notes, not the advisory. "Widely used to monitor servers" is unsourced.
7. **#9 Nvidia/Hugging Face:** the price is not in the Commission's text. "Main distribution point for open AI models" and "leading supplier of the chips" are unsourced; use the Commission's descriptions.
8. **#3 WhatsApp:** "one of the largest messaging apps" is unsourced. "Users cannot check" is The Hacker News's only; leave it out.
9. **#5 Altman:** "binding outside limits" and "no legislative path yet" are the scout's wording and unsourced. Leave them out.
10. **#4 Cybercab:** "moves a car … from a company fleet to private ownership" is interpretation. Sales are to "select" buyers.
11. **#12 iVerify:** "Readers only had to open a trusted news page" is too simple: Chrome users were shown a prompt to reopen the page in Safari.
12. **#13 Kernel:** "Best-known" is unsourced. Write "one of them".
13. **#15 SkyMall:** "No date seen on the page" is wrong; the post is dated 23 December 2026. "How scarce IPv4 addresses" are is unsourced.
14. **#10 Anthropic:** "next to the maintainer complaints covered this week" is the scout's link, not Anthropic's. Do not present it as a response to them.

## Notes for the run record
- ⚠️ Suspicious instruction: the scout reported text in The Hacker News page headers telling readers' tools to use a search API. It was not followed. We confirmed it in the page source (a meta tag named `agent:instructions`). ISC's page also carries a standard notice pointing AI tools to an index file (`llms.txt`); it is site navigation and was not followed.
- Read failures: xenospectrum.com 403; NHTSA's document address 404; ubitus.net did not resolve (ubitus.ai works).
