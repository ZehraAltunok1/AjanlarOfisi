## Round 1 — 2026-12-08T12:41:53+03:00
KARAR: red
- [x] 1. Sources present — Brief: all 7 items have a single-line `Source:` with a link and a ✅/🟡 tag. Article: [1]–[4] all linked in a `## Sources` list. Figures traced to 02: Tesla 8-K, CVSS 7.8/9.1, kernel versions, TeamViewer 15.84.7 and CVSS 10.0, HIBP 273.9M, Hex 2.8.0 / rebar3 3.28.1 / 76 s, Copilot $4.13 vs $12.61 and 67%, LG 13 of 15.
- [x] 2. ⛔ claims — none in drafts (02 reports ⛔ 0).
- [ ] 3. New claim not in 02 → `03-ozet.md`, heading `## LG Energy Solution restarts most battery plants after a cyberattack`. 02 item 8 verifies only LG CNS's "potential cyber intrusion signals" (TechCrunch, 🟡). The headline states a cyberattack as fact, without hedging. Body (line 42) hedges correctly ("potential intrusion", "according to TechCrunch"), so headline and body disagree. Fix: change the headline's "after a cyberattack" to a hedged form such as "after a possible cyber intrusion". Check the rest of the file for the same wording (none found besides the Source URL slug, which is a link and stays as is).
- [x] 4. Quotes ≤15 words — the only quoted phrase is "AI-powered cyberattack" (HIBP's own wording, 3 words) in `03-ozet.md`; "potential intrusion" is paraphrase. No long verbatim quotes in the article; "without side effects" (3 words) is fine.
- [x] 5. Hype words — none found (grep for revolution/game-changer/insane/massive/devrim/çılgın etc. returned nothing).
- [x] 6. Frontmatter — brief: title, type brief, date, status draft, tags, summary (153 chars, ≤160), weather (58 chars, ≤80). Article: title (50 chars, ≤70), type article, date, status draft, tags, summary, deck (single sentence, no final period), readingMinutes 5, motif `lock` (valid option).
- [x] 7. Lengths — brief 7 items (5–7). Article ~919 words including the Sources list (700–1100).
- [x] 8. Personal data / keys / suspicious instructions — none found. Leaked personal details and attacker group are not repeated (consistent with 02 notes).
- [x] 9. `<dfn>` rules — article: 3 tags (≤4), each title ≤140 chars (about 82–94), no new figures or names, wording matches the 02 "source-backed term definitions". Brief: 0 tags (≤2).

Notes:
- `03-ozet.md` item 3 (TeamViewer): "limits affected versions to partners that connected before" is a loose paraphrase. 02 says devices on affected versions only accept connections from partners that connected before. Suggest "accepts connections only from partners that connected before". Not a red reason on its own.
- `03-ozet.md` item 1 headline "end merger talks": 02 and the 8-K say "potential business combination". TechCrunch uses "merger" as well, so this is acceptable; keep in mind for future rounds.
- Article: "Two Linux kernel vulnerabilities that sat unnoticed for years" — "unnoticed" is an interpretive word, but it is generic and does not change a verified fact. No change required.
- Ajan tanımı (`bekci.md`) says the English checklist has 8 items; `kurallar.md` has 9 (item 9 is the `<dfn>` check). Round 1 checked all 9.
- Scope: this is the first round. Only the LG headline requires a fix. After the fix, a Round 2 check should confirm the change and make sure no other occurrence was added.

## Round 2 — 2026-12-08T12:42:35+03:00
KARAR: kabul
- [x] 1. Sources present — unchanged from Round 1: brief 7 items with Source lines and links; article [1]–[4] with Sources list.
- [x] 2. ⛔ claims — none.
- [x] 3. New claim not in 02 — resolved. `03-ozet.md` line 40 is now "## LG Energy Solution restarts most battery plants after a possible cyber intrusion", matching 02 #8 ("potential cyber intrusion signals", 🟡) and the body on line 42. The word "cyberattack" remains only in the TechCrunch URL slug (line 43) and in the DoorDash item (line 27), where it is HIBP's own quoted wording ("AI-powered cyberattack"), as 02 #7 allows.
- [x] 4. Quotes ≤15 words — unchanged.
- [x] 5. Hype words — none.
- [x] 6. Frontmatter — unchanged and complete; both drafts `status: draft`.
- [x] 7. Lengths — brief 7 items; article 919 words.
- [x] 8. Personal data / keys / suspicious instructions — none.
- [x] 9. `<dfn>` rules — article 3 tags, brief 0; unchanged.

Notes (not red):
- TeamViewer item (`03-ozet.md` line 22) still reads "limits affected versions to partners that connected before". Loose paraphrase of 02 #4; suggested rewording from Round 1 is still open.
- Round 1 red reason is resolved; no new violations found.

## Translation round 1 — 2026-12-08T12:45:53+03:00
KARAR: kabul
- [x] 1. Content parity — Brief: 7 of 7 items, each with a heading, body and one Source/Kaynaklar line. Article: 30 of 30 body blocks match the English one-to-one (paragraphs, ## headings, 3 bullets, 4-item Sources list). No sentence added or dropped.
- [x] 2. Numbers, dates, names, URLs — all figures (CVSS 7.8 / 9.1 / 10.0, kernel versions, 15.84.7, 273.9M, 2.8.0 / 3.28.1, 76 s, .13 / 2.61, 67%, 13 of 15, Form 8-K date) match. Brief has 11 links and article 4 links, identical URLs and counts in both languages. Decimal commas and time format (08.00 KST) are convention changes only.
- [x] 3. No new claim — no added explanation, opinion or figure. The only addition is the English term "(business combination)" in parentheses in brief item 1, a gloss on an existing term.
- [x] 4. Sources and tags — ✅/🟡 match item by item: items 1-6 ✅, item 7 🟡. Line type matches: Kaynak for single source, Kaynaklar for multiple.
- [x] 5. Hedging kept — "according to TechCrunch" kept in brief items 1 and 7; "olası" (possible) and "bildirdi" (reported) keep the 🟡 item's tone. Article has no 🟡 items.
- [x] 6. Quotes — "AI-powered cyberattack" becomes "yapay zekâ destekli bir siber saldırı" in quote marks; "without side effects" becomes "yan etkisi olmayan" in quote marks. Both are translated, short and attributed. No verbatim quote over 15 words.
- [x] 7. Frontmatter — lang: tr, status: draft, date, tags, readingMinutes (5) and motif (lock) match English. title, summary, deck and weather are translated. Article title is about 64 characters (limit 75). Article deck has no final period, as in English.
- [x] 8. Personal data, keys, suspicious instructions — none found.
- [x] 9. dfn — article 3 tags in EN and 3 in TR with the same terms (SO_REUSEPORT bind cache, conntrack, IPv6 fragment reassembly); titles translated with the same meaning, each under 140 characters. Brief 0 and 0.

Notes (not red):
- Article TR body is 854 words vs EN 982 (excluding sources). That is normal for Turkish, and the block count matches exactly. The 700-1100 limit applies to the English draft.
- Carried over from English: TeamViewer item, "limits affected versions to partners that connected before", is a loose paraphrase. The round 2 English note on it is still open. The Turkish text mirrors it faithfully, so the fix belongs in 03-ozet.md (EN) and the Turkish file would then follow.
- Small wording differences with no change of meaning: brief summary "get fixes" becomes "düzeltildi" (past tense); "(HIBP)" moved from after the number to after the publisher's name; "8 a.m. KST" becomes "08.00 KST".

Notes: Translation round 1 accepted. No change needed to the Turkish drafts.
