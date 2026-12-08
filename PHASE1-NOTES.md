# Phase 1 notes, 7 Dec 2026

Built and verified locally. Not deployed. No GitHub repo, no Vercel project yet.
Phil's instruction for this chat: Phase 1 only, King of the Hill only.

## What was built
- Schemas in src/content.config.ts: episodes (with era: original / revival, runtimeNote, and link lists characters, locations, businesses, products, gags, arc, concepts), library (categories character, location, business, product, gag, arc, concept; voicedBy and voiceNote for the voice layer), people (charactersPlayed as an uncapped list, deathNote), interviews with embedded moments (formats Said It Show It, Claim Check, Story Behind the Scene, and the new Origin Story; hookIsQuote separates verified quotes from labelled paraphrases; interviews carry url OR sourceNote, for print and DVD sources).
- Validator additions: every character library entry must carry voicedBy or a voiceNote explaining why not; interviews must have a source URL or a source note; library counts must match episode files (SG-1 rule, kept).
- Count rule fixed: 279 episodes (259 original plus revival Seasons 14 and 15), era tagged, Seasons 16 and 17 announced only. Written in README, the plan and the site footer.
- Test episode 1: S01E01 Pilot. Facts checked in Wikipedia, the King of the Hill Wiki and TVMaze: aired 12 January 1997, Judge and Daniels, Wes Archer, production code 4E01, TVMaze rating 8.3, TVMaze still. TVMaze runtime 30 is the broadcast slot and is labelled as such on the page; TVMaze's plot summary and Season 1 cast data conflict with the other sources and those conflicts are logged in phase1-research/episode-facts.md (C1 to C6), not hidden. One conflict is stated in the Pilot's own trivia.
- Test episode 2: S01E02 Square Peg, the empty case. Aired 19 January 1997, Joe Stillman, Gary McCarver, production code 4E02, TVMaze rating 8.0. No interview moments, and the rendered page correctly shows no As told in interviews section, and its download sheet has no interview section either.
- Exemplar interview set, 5 moments, all on S01E01:
  - Texas Monthly, August 2025 (3 moments, verified article locations, short quotes): Judge on treating the characters with dignity (Claim Check, verdict CONFIRMED, Tella ask and Facebook draft written); Daniels on observational and relatable (Said It Show It, Tella ask and Facebook draft written); Daniels on Peggy as a Texan woman, not a Southern woman (Origin Story, Tella ask and Facebook draft written).
  - The Making of King of the Hill, 2003 (2 moments, UNVERIFIED): Daniels on the show already existing in Judge's head and the Austin drive (Story Behind the Scene, paraphrase hook); Daniels on Dale's paranoia as his addition (Origin Story, paraphrase hook). The documentary was not viewed in the research session, only secondary reporting (SlashFilm, 5 Feb 2023) was read, so no timestamps were invented and both moments are flagged on the page. Moment 2 is the weakest sourced item in the set; the file itself names the follow up: watch the documentary and confirm, or drop it and promote the verified alternate logged in phase1-research/interview-moments.md (Daniels, Texas Monthly, on Hank as a deliberate break from the fat dummy TV dad).
- Library: 24 curated entries linked from the two test episodes (13 characters, 5 locations, 1 business, 1 product, 2 gags, 2 concepts), with voice notes where the credit needs care: Joseph (Murphy, not Adlon), Cotton (appears, speaking unconfirmed), Anthony Page (voice unconfirmed, note instead of a credit), John Redcorn (Aaron, then Joss).
- People: 10 entries. Judge carries 3 charactersPlayed (Hank, Boomhauer, Dooley). Gardner and Victor Aaron were added to the seed's 8 because Nancy and John Redcorn appear in the Pilot and the voice layer needs a person behind each character.
- Pages built: home (opens at S01E01), episode pages, episodes index, library index and entries, people index and entries, interviews index and entries, moments index, downloads, start here, study room, timeline, AI Studio with the Make the clip lane.
- Scripts: validate.mjs, generate-downloads.mjs (episode sheets gain an As told in interviews section, plus season packs and an interviews pack), generate-search-index.mjs (episodes, library with zero counts suppressed, people, interviews).

## Correction found by Phase 1 research, applied everywhere
PLAN.md originally credited Joseph Gribble to Pamela Adlon in the original run. Wrong. Joseph was voiced by Brittany Murphy in Seasons 1 to 4, then Breckin Meyer from Season 5, then Tai Leclaire in the revival. Adlon's other Season 1 role is Clark Peters, who is in neither test episode. Fixed in PLAN.md (with the correction noted in the plan), in the library entry, and in the people entries.

## Verification, run 7 Dec 2026
- npm run build passes: validation passed (2 episodes, 5 moments, library counts match), downloads generated (2 sheets, 1 season pack, 5 moments in pack), search index 38 entries, Astro built 49 pages.
- Rendered Pilot page and home page contain the As told in interviews section with all 5 moments, the 3 verified quotes shown as quotes, the 2 Making Of hooks shown as labelled paraphrases with unverified flags, the CONFIRMED verdict, and the Tella asks.
- Rendered Square Peg page contains no interview section. That is the empty case working as designed.
- S01E01 download sheet contains its interview section. S01E02 sheet does not.
- Cotton's character page carries the speaking unconfirmed voice note. Joseph's page credits Murphy. Judge's people page lists all 3 voices.
- No Star Trek or Stargate branding left in the built site.
- Known test set artefact: Prev and Next in the test set jump between S01E01 and S01E02 only, because only two episodes exist yet. This resolves in Phase 2 when all 279 episodes exist in order.

## Open items carried forward, honestly
1. Watch The Making of King of the Hill in full and time moments 1 and 2, or replace moment 2 with the verified alternate.
2. Cotton speaking in Pilot and Square Peg: unconfirmed, flagged on the page.
3. Anthony Page's voice: unconfirmed, note on the entry instead of a credit.
4. Exact content runtime (about 22 minutes) is not verified in any source checked; pages show TVMaze's 30 minute slot, labelled.

## Gate
Phil to approve the two test pages (design, interview section, unverified flagging, voice layer treatment) before Phase 2 bulk work starts. Phase 2 is the verified master episode list for all 279 episodes.
