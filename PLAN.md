# The King of the Hill Companion
## Comprehensive Build Plan
Created: 7 December 2026, for Phil Alcock
Status: PLAN ONLY. No site built yet. Awaiting Phil's go on Phase 1.
Live SG-1 reference: https://stargate-sg1-companion.vercel.app/
Proposed live address: king-of-the-hill-companion.vercel.app
Proposed repo: phillipalcock/king-of-the-hill-companion

This is the third Companion. It follows the same pattern as The Stargate SG-1 Companion (live) and The Star Trek: The Next Generation Companion (Phase 1 built, awaiting your approval of its 2 test pages). It also carries over the TNG plan's new interview layer, adapted for an animated show. Where this plan differs from TNG, the difference is because King of the Hill is different, and each difference is stated.

---

## 1. What you built for SG-1, analysed from the live site and the code

Checked live on 7 Dec 2026 and in ~/workspace/stargate-sg1-study-database/.

### Stack that worked, to reuse exactly
- Framework: Astro 5, static site, no paid database
- Code and data: GitHub, free public repo (828 files pushed in 4 batches for SG-1)
- Hosting: Vercel Hobby, free, Astro preset, build `npm run build`, output `dist`, every push to main redeploys
- Build pipeline: `node scripts/validate.mjs && node scripts/generate-downloads.mjs && node scripts/generate-search-index.mjs && astro build`
- Content: Markdown files in `src/content/episodes/` and `src/content/library/`, typed by Zod schemas in `src/content.config.ts`
- One big export JSON in `data/` as the single source the pages read for plot, quotes, trivia and guest cast
- Images: TVMaze stills, hotlinked, credited on the page. No images stored in the repo

### Scale of SG-1, checked
- 213 episodes, 10 seasons, 588 to 589 pages built
- 370 library entries in the export, 350 shown after zero-episode entries are suppressed
- 3,444 episode to library links
- 639 preset study questions, 3 per episode
- 213 Markdown study sheets plus 10 season packs, generated on every build so they cannot drift

### Page system, checked live
1. `/` Opens straight at S01E01 Children of the Gods. No landing page, no Mission Board. Locked in for King of the Hill too: it opens straight at S01E01 Pilot.
2. `/episodes/[code]` EpisodeView: facts line, still, Summary, Plot in short collapsible chunks, Quotes, Trivia, Guest cast with library links, Study questions, Download study sheet button, Recreate it with AI section, Prev and Next.
3. `/episodes/` All episodes grouped by season, with season arcs, highest rated in the season, season pack download, and a card per episode. Filters by season, arc and character.
4. `/library/` and `/library/[slug]` Categories in SG-1: Characters, Story arcs, Races and factions, Planets, Technology, Philosophy concepts, Locations. Each entry: short description, longer note, first and last episode, episode count, full episode list, all cross linked.
5. `/study-room/` Watched and questions counts, per season progress. On the static Vercel version this is a read out from the files, not a live tracker.
6. `/timeline/` Season premiere, finale and episode counts table.
7. `/downloads/` Every episode sheet and season pack as .md, free.
8. `/start-here/` The 20 essential episodes, chosen from the site's own data only.
9. `/ai-studio/` Per episode AI prompts: images, NotebookLM deck, audio overview, video overview, shorts pack.
10. Header on every page: search (from generated search-index.json), large text toggle, reading progress bar.

### Lessons from the SG-1 diagnostics, designed out from day 1
- An episode is only marked enriched when plot, appearances and production code are all present. The validator fails the build otherwise.
- No raw wiki string becomes a library entry without a check. Curated allow list only. SG-1 had a planet called Planet and a race called The Trust. King of the Hill's equivalent risk is worse, see Section 8: one-off neighbours, one-line businesses and every background kid in Bobby's class.
- Production codes cross checked against a second source. King of the Hill production codes and air order do not always match, especially Seasons 12 and 13, so this rule matters more here, not less.
- Links carry a type, appears vs mentioned vs voice-only / heard on phone, and only appears counts in episodeCount.
- Lazy load stills, group episode cards by season, keep the search index small.
- Validator runs first in the build and stops it on any malformed file.

### What SG-1 does NOT have, that this site must add
The same two gaps the TNG plan closed, plus one new one for animation:
- No interview layer. No makers, no behind the scenes sources, no link from what a creator or voice actor said to the scene they described.
- No clip layer. The SG-1 AI Studio makes images and decks. It does not make Said It Show It clips or their Facebook posts.
- No voice layer. SG-1's cast are on screen. King of the Hill's cast are voices, several actors play several characters, two central actors have died, and the revival recast two roles. A normal cast field cannot hold that. It is designed in Section 4.5.

---

## 2. What King of the Hill is, in numbers

- Created by Mike Judge and Greg Daniels. Animated sitcom, slice of life, comedy drama.
- Original run: Fox, 12 January 1997 to 13 September 2009, with 4 final episodes first shown in syndication 3 to 6 May 2010.
- Original run total: 259 episodes, 13 seasons.
  S1 12, S2 23, S3 25, S4 24, S5 20, S6 22, S7 23, S8 22, S9 15, S10 15, S11 12, S12 22, S13 24 (20 on Fox plus the 4 syndication episodes).
- Revival: Hulu, Season 14, 10 episodes, all released 4 August 2025. Season 15, 10 episodes, released 20 July 2026. Hulu renewed it for Seasons 16 and 17 on 30 October 2025.
- Current total at the date of this plan: 279 episodes, 15 seasons (259 original plus 20 revival).
- Runtime: about 22 minutes per episode, half the SG-1 and TNG episode length. Plots are shorter, usually one A story and one B story, sometimes one story only.
- Setting: Arlen, Texas, a fictional suburb based in part on Richardson and Garland, Texas. One town, one alley, one propane company, for 15 seasons. That single place is the library's centre in a way no SG-1 planet ever was.
- Core cast: Hank Hill (Mike Judge), Peggy Hill (Kathy Najimy), Bobby Hill (Pamela Adlon), Luanne Platter (Brittany Murphy), Dale Gribble (Johnny Hardwick, then Toby Huss in the revival), Bill Dauterive (Stephen Root), Jeff Boomhauer (Mike Judge), Nancy Gribble (Ashley Gardner), John Redcorn (Victor Aaron, then Jonathan Joss), Kahn and Minh Souphanousinphone (Toby Huss and Lauren Tom), Connie Souphanousinphone (Lauren Tom), Cotton Hill (Toby Huss), Joseph Gribble (Brittany Murphy in Seasons 1 to 4, then Breckin Meyer from Season 5, then Tai Leclaire in the revival), Lucky Kleinschmidt (Tom Petty).

### The count rule, to fix in Phase 1 and print in the footer
Three counts circulate and all three are defensible, which is exactly why SG-1 printed its count rule:
1. 259: the original run only.
2. 269: original run plus Season 14.
3. 279: everything released to date, including Season 15 (2026).
Recommended rule: the site covers 279 and says so, with the original 259 as the main body and the revival as its own clearly marked era. Seasons 16 and 17 are announced, not released, so they get a Coming section on the Timeline page only, no episode pages, until they air. Production order vs air order conflicts (notably the 4 syndication episodes of Season 13, and held-over episodes in Seasons 8, 11 and 12) are resolved in favour of the King of the Hill Wiki and Wikipedia agreeing, logged in the Phase 2 conflict log, never silently averaged.

### Expected site scale, at SG-1 density
- About 279 episode pages, 279 episode sheets plus 15 season packs
- About 340 to 420 library entries (smaller than TNG, larger per episode than it first looks: Arlen is dense with recurring businesses, teachers, neighbours and relatives)
- About 2,800 to 3,400 episode to library links
- 837 study questions at 3 per episode
- About 640 to 720 pages built in total, before the interview layer. This is the biggest Companion so far by episode count.

---

## 3. Sources, and the verification rule

Same rule as your other work: every episode fact checked in at least 2 independent sources, 3 for dates you will post about. No fact from a search snippet alone.

### Episode and library facts
1. King of the Hill Wiki (king-of-the-hill.fandom.com). Primary for plot, appearances, characters, locations, production notes. This is the Memory Alpha / Stargate Wiki role.
2. TVMaze API. Stills, air dates, runtime, ratings, guest cast. Same source as SG-1, so the image pipeline is identical. Note: TVMaze stills for animation are episode frames, which suits this show better than any poster art.
3. Wikipedia episode lists per season. Air dates, writers, directors, production codes cross check.
4. Episode transcripts, for checking a quoted line and for finding the exact scene an interview describes. King of the Hill lines are quoted constantly and often quoted wrong ("That boy ain't right", "I tell you what", "Pocket sand"). Short verified quotes only, with attribution. No transcript copying into the repo.
5. IMDb, cross check only where a voice credit is disputed. Voice credits are the disputed-credit risk on this show, the equivalent of SG-1's production code risk.

### Interview sources, in priority order
King of the Hill has fewer episode-by-episode interview shows than Star Trek has in The 7th Rule. There is no T7R equivalent that reviews all 279 episodes with the cast. The corpus is built from fewer, bigger sources, each mined for many moments. That changes the shape of Phase 5, see there.
1. The Making of King of the Hill (2003, Season 1 DVD documentary, 24 minutes). Interviews with Mike Judge, Greg Daniels, Johnny Hardwick, Kathy Najimy, Brittany Murphy, Stephen Root, Toby Huss and directors including Wes Archer and Klay Hall. The origin source: where Hank came from, why Arlen, why the show is slow and quiet on purpose.
2. DVD commentaries and featurettes, Seasons 1 to 6 (the seasons released with extras). Cast and writer commentaries, often in character. In-character commentary (Hank, Peggy and Bobby commentating as themselves) is logged as its own interview type, because the moment is performed, not reported. The page must say which it is.
3. Texas Monthly, August 2025, and the TM Out Loud podcast. Sean O'Neal's interviews with Mike Judge, Greg Daniels and revival showrunner Saladin K. Patterson, recorded around ATX TV Festival, May 2025. The single best revival source, and a strong original-run source on what a real Texas the show was trying to show.
4. Revival press, 2025 and 2026: Hulu and Disney+ press, San Diego Comic-Con 2025 panels and interviews (Judge, Daniels, Pamela Adlon, Kathy Najimy, Lauren Tom, Toby Huss), Nightline's Comic-Con segment, and Season 15 press in 2026.
5. Oral histories and long retrospectives: magazine and newspaper oral histories of the show's making and of specific episodes, AV Club and similar episode retrospectives with writer interviews, and Pamela Adlon's many interviews about voicing Bobby for nearly 30 years.
6. Podcasts and long form interviews with cast and writers across the years: Judge, Daniels, Adlon, Stephen Root, Toby Huss, writers including Jim Dauterive (the writer Bill is named for), and showrunners Richard Appel, John Altschuler and Dave Krinsky.
7. Books and academic writing where a claim needs grounding: writing on the show's Texas, its politics, its religion and its food. Used for Concepts entries, never as a moment source unless a maker is quoted in it.

### Rights and quoting rule, applies to every interview item
Carried over unchanged from your Tella Star Trek work:
- Paraphrase by default. Short quotes only, under 25 words, with speaker, interview name and timestamp or page.
- Every interview moment carries a Rights check line: source, what was taken (paraphrase or short quote), and link.
- No transcript dumps, no long extracts, no episode clip hosting on the site. The site links to the interview and describes the scene. Your clips live in Tella and on Facebook, not in this repo.
- Animation note: describing a scene is fine, reproducing frames beyond the credited TVMaze still is not. One still per episode page, as SG-1.
- AI Studio prompts keep the SG-1 rule in adapted form: characters described in universe only, no likeness of any real voice actor, and generated art in an original style, not a copy of the show's animation style for commercial use.

---

## 4. The new parts: interview layer, voice layer

### 4.1 New collection: people
The makers, separate from library characters. A character entry is Hank Hill. A people entry is Mike Judge.
Fields: name, slug, role (creator, voice actor, writer, director, animator, producer, composer, guest musician), charactersPlayed[] (links to library characters, a list, not a single field, see 4.5), birthNote (one line, only if relevant), deathNote (where it matters to the show, see 4.5), firstCredit, lastCredit, creditCount, interviewCount.
Body: short bio in your own words, what they brought to the show, Episodes credited list, Interviews list (auto from links).

### 4.2 New collection: interviews
One file per interview, commentary, documentary or oral history used.
Fields: title, slug, series (for example Texas Monthly 2025, DVD Commentary, The Making Of), url or sourceNote (books and DVDs have no URL, they get an edition note instead), platform (YouTube, podcast, DVD, Blu-ray, print, panel), publishedDate, participants[] (people slugs), episodesDiscussed[] (episode codes), momentCount, inCharacter (true where the speaker is performing a character, see Section 3), rightsNote.
Body: one paragraph on what the interview covers, then the moment list, then a Source and rights section.

### 4.3 New collection: interview moments, the heart of the site
One moment is one thing a person said about one scene, one character decision, or one episode. Moments live inside the interview file as a structured list, and are indexed for episode pages.
Fields per moment:
- id (for example making-of-m1)
- speaker (people slug)
- timestamp (in the interview, or page / chapter for print)
- hookLine: the strongest single line, in short quote or close paraphrase. Your hook rule applies unchanged: every Said It Show It clip opens on this line in the first 2 seconds.
- claim: what they said, paraphrased in plain language, 2 to 4 sentences
- format: one of Said It Show It, Claim Check, Story Behind the Scene, plus one new format for this show, Origin Story (a maker explains where a character, catchphrase, place or running gag came from; the clip then shows its first use in the show). Origin Story exists because the richest King of the Hill material is origins: Hank's narrow urethra is not an origin, Hank himself, drawn from Judge's neighbours, is.
- episode: the episode code it is about. For Origin Story moments about a character rather than an episode, the episode is that character's first episode, and the moment carries a character link as well.
- scene: where in the episode, in words, plus episode timestamp if verified
- verdict (Claim Check only): CONFIRMED, NOT QUITE, or EVEN BETTER THAN HE REMEMBERED, with one line of evidence from the episode
- clipStatus: idea, tellaAskReady, made, posted, with the Facebook post link when posted
- facebookPost: the draft post text in your standing format, when drafted

### 4.4 Exemplar to build first, the test data for the whole system
No King of the Hill exemplar exists yet, the way the Crosby interview existed before the TNG plan. Phase 1 creates one, from the strongest single source, before any other interview is processed:
- Source: The Making of King of the Hill (2003) plus the Texas Monthly 2025 Judge and Daniels interviews, treated as one paired exemplar, because together they cover the same ground 22 years apart and the Claim Check format can check the 2003 claims against what the makers say now.
- Episode: S01E01 Pilot.
- Target: 5 moments, on the pattern of the Crosby 5. Candidates, all flagged unverified until an agent checks them against the actual documentary and article in Phase 1: (1) Judge on Hank being built from men he knew growing up and living in Texas, then the pilot's first alley scene as proof; (2) Daniels on the show being deliberately quiet and realistic next to other animated sitcoms, then the pilot's pacing as proof; (3) the writers on Peggy's confidence being greater than her ability, then a pilot Peggy scene; (4) Hardwick on finding Dale's voice and paranoia; (5) Judge in 2025 on returning to these characters, checked against the pilot in a Claim Check.
- These 5 become the test data. If the episode page, people pages, interview page, moments index, download sheet and clip lane all render them correctly, the system is proven and bulk interview work can start.

### 4.5 The voice layer, new for an animated show
Three facts the schema must hold, or the site will state things that are wrong:
1. Many to many voices. Mike Judge is Hank and Boomhauer. Toby Huss is Cotton, Kahn (original run) and Dale (revival). Pamela Adlon is Bobby across both eras. Joseph was voiced by Brittany Murphy in Seasons 1 to 4, then Breckin Meyer from Season 5 after Joseph's on-screen puberty, then Tai Leclaire in the revival. (Corrected 7 Dec 2026 from the Phase 1 seed research, which checked the King of the Hill Wiki, Wikipedia's character list and the Season 1 cast list. The first draft of this plan had Joseph wrong.) Lauren Tom is Minh and Connie. So people files carry charactersPlayed as a list, character files carry voicedBy as a list with season ranges, and episode character links resolve through that, not through a single actor field. SG-1's single `actor` field is dropped.
2. Deaths and recasts, stated plainly and respectfully on the character and people pages, with dates: Brittany Murphy (Luanne) died 2009, which is why Luanne does not return in the revival; Johnny Hardwick (Dale) died 2023, recorded some Season 14 dialogue, and Toby Huss took over Dale; Jonathan Joss (John Redcorn) died 2025, after recording for the revival; Tom Petty (Lucky) died 2017; Victor Aaron (original John Redcorn) died 1996. The revival handles several of these in the story itself, and the episode pages for Season 14 and 15 note where it does. No speculation, no cause of death detail beyond what is widely reported and relevant, nothing ghoulish. A short In memory line is the whole treatment.
3. Children who aged in real time and in the story. Pamela Adlon was an adult voicing 12 year old Bobby in 1997 and voices 21 year old Bobby in the revival. Joseph's voice broke on screen and the show wrote his puberty in, recasting him from Brittany Murphy to Breckin Meyer at Season 5. These are exactly the stories the interview layer exists to tell, so voice changes get their own field on character files: voiceNote, with season ranges.

### 4.6 Where interview material shows on the site
1. On each episode page, a new section under Trivia: **As told in interviews**. Speaker, hook line, claim in brief, interview name and timestamp, link to the interview page, clip status if made. An episode with no moments shows nothing, not a placeholder.
2. On each people page: **Interviews** list and **Moments** list.
3. On each character page: a **Voices** block (who voiced them, in which seasons, what changed and why) and any Origin Story moments about that character.
4. New top level page `/interviews/` All interviews grouped by series (The Making Of and DVD commentaries first, then print and oral histories, then revival press).
5. New top level page `/interviews/[slug]` The full moment list for that interview, each moment linked to its episode, with the ready to paste Tella ask for Said It Show It and Origin Story moments.
6. New top level page `/moments/` A searchable index of every moment, filterable by speaker, episode, season, character and format. This is the clip factory queue: filter to tellaAskReady and you have the next clips to make.
7. Study sheets and downloads: interview moments for that episode are added to its .md sheet, in their own section, so a NotebookLM deck can use them.
8. AI Studio, King of the Hill version: the SG-1 lanes plus the fourth lane from the TNG plan, **Make the clip**. From a moment: the Tella ask, the hook line, the end card line draft, and the Facebook post draft, all copy ready.

### 4.7 How an interview gets in, the standing workflow
Your Said It Show It workflow, widened to feed the site as well as Tella:
1. Pick the interview. Log it (title, source, participants, episodes discussed) before watching or reading.
2. Extract moments: note timestamp or page, speaker, hook line and claim for each. 3 to 5 moments per interview is the target. For the big sources (The Making Of, a full commentary track, the Texas Monthly package) the target is 8 to 12, split by episode.
3. Verify each moment against the episode: find the scene, confirm the claim, set the verdict for Claim Check moments. Two sources for any production fact claimed.
4. Write the interview file and its moments. Run the validator.
5. The episode page, people page, character page, moments index and download sheet update automatically on the next build.
6. For each Said It Show It or Origin Story moment, generate the Tella ask and the Facebook post draft, hook line first.
Nothing is published to Facebook or Tella from the site build. The site prepares, you make and post.

---

## 5. Site design changes from SG-1

Keep: white background, no spoiler blur, opens at S01E01 Pilot, episodes one by one with Prev and Next, same header, search, large text toggle and progress bar, same download system.
Change:
- Name: The King of the Hill Companion
- Colours: keep the SG-1 layout and type system, shift the accent palette to a restrained Arlen set defined as CSS variables in Base.astro: propane blue, Texas sky, and a muted lawn green, with the SG-1 blue kept for links, so the three sites feel like a family. No cartoon styling, no clip art, no character heads in the header. Readability first, the SG-1 lesson. This is a study site about a cartoon, it is not itself a cartoon.
- Era split, new: every episode, card, timeline row and download carries an era tag, Original (1997 to 2010) or Revival (2025 onward). Season filters gain an era filter. The Timeline page is split at the 15 year gap, drawn as a gap, not compressed away, because the gap and the aged-up characters are the revival's whole premise.
- Library categories for King of the Hill: Characters, Locations in Arlen (the alley, Rainey Street, Strickland Propane, Tom Landry Middle School, Arlen High, the Mega Lo Mart, Sugarfoot's, and the rest), Businesses and workplaces, Propane and products (Strickland lines, grills, accessories, Alamo Beer as its own heavily recurring entry), Foods and drinks, Vehicles, Running gags and catchphrases, Story arcs, Concepts (Hank's Code, Fatherhood, Work and providing, Texas and small town life, Masculinity, Religion in Arlen, Neighbours and loyalty, Change and staying the same).
- Story arcs to seed: Hank and Bobby, Peggy's Ambition, Dale's Conspiracies (and the Joseph secret the audience knows and Dale never does), Bill's Loneliness, Luanne Growing Up, Kahn and the Hills (assimilation and one-upmanship), Cotton and Hank, Boomhauer's Hidden Depths, The Revival: Bobby Grown Up, Arlen 15 Years Later.
- Start Here: the 20 essential episodes, same selection method from the site's own data (premiere and finale always in, best rated per arc, then highest rated overall, back in series order). Expect the list to fight over the same names every fan list fights over, which is why it is built from the site's ratings and arc data, not copied from a listicle.
- Study questions, adapted: SG-1 asks about plot, character and philosophy. This show rewards a different third question. Per episode: one on what actually happened and why it mattered to the characters, one on character (what Hank, or whoever leads, wanted and what it cost), one on the episode's small moral, what the show thinks about the subject, stated as a question the viewer answers from the episode. Never preachy, never a lecture. The show itself never lectures, so the questions do not either.
- Footer count note explaining the 279 count, the 259 original run, and the syndication episodes.

---

## 6. Data model summary

episodes (279 files): SG-1 fields, with planet[] and races[] dropped, technology[] renamed products[], and added: locations[], businesses[], era (original or revival), voicedCast note held in the export, not the frontmatter. Runtime defaults to 22.
library (estimated 340 to 420 files): SG-1 fields, gateAddress and actor dropped, added: voicedBy[] with season ranges, voiceNote, eraFirstSeen.
people (estimated 50 to 70 files): new, Section 4.1, with charactersPlayed[].
interviews (Phase 1 target 20 interviews and commentary sources, growing): new, Section 4.2, with moments embedded.
Plus the same generated outputs: search-index.json (now including people, interviews, moments and characters' voice data), episode sheets, season packs, and a new interviews pack download (all moments for a season in one .md).

Schemas are enforced in content.config.ts and scripts/validate.mjs, extended from the SG-1 versions. A build with a missing plot, a character with no voice credit, a moment with no episode, or an interview with no source fails validation and does not deploy.

---

## 7. The work plan, in phases

### Phase 0. Audit (DONE, 7 Dec 2026, this plan)
Live SG-1 site read, SG-1 code read, TNG plan and its interview design read and adapted, King of the Hill counts and interview sources checked. No agents needed beyond this analysis.

### Phase 1. Design freeze and exemplar (about 10 agents)
- Fix the episode count rule (279, era split), the schema files including the voice layer, the colour variables, the interview moment format including Origin Story.
- Build the 5 exemplar moments (Section 4.4, Pilot, from The Making Of plus Texas Monthly 2025) as real files, with every timestamp and claim verified against the actual sources in this phase, not carried in as notes. Prove every page type renders them: episode page section, people pages (Judge, Daniels), character page voice block (Hank), interview page, moments index, download sheet, AI Studio clip lane.
- Build 2 test episode pages: S01E01 Pilot with the full interview section, and one episode with no interview material, to prove the empty case shows nothing.
- Write the README, DEPLOY.md and the interview intake checklist.
- Gate: you approve the exemplar episode page with its interview section before any bulk work starts. This is the single most important check in the whole project, the same gate as TNG.

### Phase 2. Episode foundation (about 16 agents)
- Build the verified master episode list: 279 rows, title, season, episode, air date, writer, director, production code, runtime, TVMaze rating and still. Each row checked in the King of the Hill Wiki and Wikipedia or TVMaze, conflicts logged and resolved, not averaged.
- Split: 1 agent per era block for drafting (original run in 4 blocks of about 65, revival 1 block of 20, total 5), matching verification agents (5), 2 agents for the merge and conflict log, 2 for stills and ratings, 2 for the production code vs air order check on Seasons 8, 11, 12 and 13.
- Gate: counts per season match Section 2, era totals 259 and 20, zero unresolved date or production code conflicts.

### Phase 3. Episode enrichment (about 24 agents)
Per episode: summary in own words, plot in short chunks (4 to 8 chunks at 22 minutes, not SG-1's 20 plus), quotes (short, verified against transcripts), trivia, voice and guest cast.
- Split by season blocks: 12 drafting agents, 6 verification agents (checking plots against the Wiki and quotes against transcripts), 3 agents for voice cast linking through the voice layer, 3 agents for trivia sourcing.
- Rule from SG-1: no episode marked enriched until plot, appearances and production code are all present.

### Phase 4. Library build (about 14 agents)
- Characters (about 130 entries), Locations in Arlen (about 70), Businesses (about 40), Propane and products (about 30), Foods and drinks (about 25), Vehicles (about 15), Running gags and catchphrases (about 40), Concepts (about 25), Story arcs (about 10 long entries).
- Split: 7 drafting agents by category, 3 linking agents to build episode to library links and compute counts, 2 agents to kill junk and duplicates (the biggest risk here: one-off neighbours and businesses that appear once and never again; the rule is 2 appearances minimum for a full entry, 1 appearance gets a line in the episode's trivia instead), 2 verification agents sampling every category.
- Gate: zero library entries with 0 episodes shown in public lists or search, every count recomputed from links, not typed by hand, every character carrying at least one voice credit.

### Phase 5. Interview corpus (about 20 agents, and ongoing)
The largest open ended phase. It runs after the site skeleton exists, and keeps growing after launch.
- First tranche, launch set: 20 sources. The Making Of (2003), the Texas Monthly 2025 package, 6 DVD commentary tracks for landmark episodes (Pilot, the pilot's alley introduction; Hank's Got the Willies; Bobby Goes Nuts; The Substitute Spanish Prisoner or a Peggy landmark; Aisle 8A; the two part To Sirloin With Love / The Boy Can't Help It finale block, subject to which commentaries actually exist, verified in this phase, not assumed), the Comic-Con 2025 revival panel, 4 oral history or retrospective pieces, Adlon interviews on Bobby, and Season 14 revival press for the era episodes.
- Split: 9 extraction agents (2 to 3 sources each: timestamps, hook lines, claims), 5 verification agents (check each moment against its episode scene), 3 agents to write Tella asks and Facebook drafts for Said It Show It and Origin Story moments, 2 agents for rights notes and source logging, 1 agent for the in-character commentary flagging check.
- Each later tranche of 8 to 10 sources is about 7 agents. The corpus is smaller than Star Trek's, so the pipeline is built to mine each source fully rather than to process many sources shallowly.

### Phase 6. Site build (about 6 agents)
- Clone the SG-1 Astro project, rename, retheme, extend schemas and validator, add people, interviews and moments pages, add the As told in interviews episode section, add the character Voices block, add era tagging across episodes, cards, timeline and downloads, add the Make the clip AI Studio lane, extend search index and download generators.
- Split: 2 agents on templates and components, 1 on generators and validator, 1 on search and downloads, 1 on Start Here, Timeline and Study Room equivalents, 1 on accessibility and mobile checks.
- Gate: local build passes with the full 279 episodes and the launch interview set, page count and link checks logged.

### Phase 7. QA, the SG-1 diagnostics run, repeated (about 5 agents)
Run the same diagnostic used on SG-1, plus two animation specific checks: persistence and data truth, schema, enrichment honesty, junk entries, link types (appears vs mentioned vs voice only), voice credit accuracy sampled against credits, image loading, search accuracy, download correctness (open 5 sheets and 2 season packs and read them), build log, mobile rendering.
- Output: a numbered fix list, like the 17 SG-1 fixes. Fixes applied, build rerun, live preview checked page by page before deploy.

### Phase 8. Deploy (about 2 agents, plus you for 2 clicks)
- Create GitHub repo phillipalcock/king-of-the-hill-companion in your Chrome (the connector cannot create repos, same as SG-1 and TNG), push in batches with SHA verification, import into Vercel in your Chrome (the connector lacks team access, same as before), Astro preset, build npm run build, output dist.
- Verify live: opens at S01E01, Next loads S01E02, Episodes, Library, Interviews, Moments, Study Room, Timeline, Downloads all load, one episode sheet, one season pack and one interviews pack download return real files.

### Phase 9. Launch extras (about 3 agents)
- Cross links between all three Companions: SG-1, TNG and King of the Hill footers link to each other as sister sites.
- A Facebook launch post draft in your standing format, and the first 5 clip queue surfaced from the Moments page for your Tella work.
- A short note on where this fits your rewatch goal: King of the Hill is a childhood and Melbourne era rewatch candidate as much as a study project, so the Study Room order is series order from the pilot, no skipping list at launch.

### Agent total
Phase 1: 10, Phase 2: 16, Phase 3: 24, Phase 4: 14, Phase 5 launch tranche: 20, Phase 6: 6, Phase 7: 5, Phase 8: 2, Phase 9: 3. Total 100 agent assignments across the whole build, run in waves of 10 to 20 at a time so each wave can be checked. That is exactly your stated limit of 100. Later interview tranches and Seasons 16 and 17, when they air, run as their own small waves outside this total, as with the TNG plan. No wave starts until the previous gate passes.

---

## 8. Risks and honest limits

1. Interview volume is shaped differently here. Star Trek has an episode by episode interview industry. King of the Hill has a handful of rich sources and long silences, especially for the middle seasons (7 to 11), where DVD extras stop and retrospectives rarely go episode by episode. Honest consequence: interview coverage will be thick for Seasons 1 to 6 and for the revival, and thin in the middle, for a long time. The site must never pad a thin episode with a vague moment. Empty is honest, as the Phase 1 empty test page proves.
2. Timestamps and claims from third party summaries are marked unverified until an agent checks them against the actual interview. The validator carries that flag onto the page as a small note.
3. Two central voices cannot be interviewed now. Brittany Murphy and Johnny Hardwick are both gone, and their best material is archival (The Making Of, commentaries, contemporary press). The plan treats archival material as first class, dated clearly, never presented as recent.
4. Copyright: paraphrase first, short quotes only, links and edition notes for sources, no transcripts, no hosted clips, no reproduced animation frames beyond the credited TVMaze still.
5. Count and order traps: the 4 syndication episodes, held-over episodes, and production codes that do not match air order can silently break counts, Prev and Next order and season packs. The Phase 2 conflict log exists for exactly this.
6. Revival canon is still moving. Seasons 16 and 17 are announced. Anything about them is labelled announced, not released, and gets no episode pages until it airs. Season 15 facts in this plan were checked at plan date and get rechecked in Phase 2.
7. GitHub push and Vercel import need you signed in in Chrome for the same two steps as SG-1. Everything else is agent work.
8. The static site's Study Room is a read out, not a live tracker, same as SG-1 and TNG.

---

## 9. Decisions needed from you before Phase 1

1. Name and address: The King of the Hill Companion at king-of-the-hill-companion.vercel.app. Recommended, matches the other two exactly.
2. Scope: all 279 episodes (259 original plus Seasons 14 and 15), era tagged. Recommended. Alternative is original run only, 259, with the revival added later as its own phase. The revival is where most of the new interview material is, so cutting it cuts the interview layer's best current source.
3. Launch interviews: the 20 source launch set in Phase 5, built around The Making Of, the commentaries and Texas Monthly 2025. Alternative is site first with the 5 Pilot exemplar moments only. Recommended: launch set, because interviews are the point of this site, same call as TNG.
4. Order against TNG: the TNG Companion is at its Phase 1 gate, awaiting your approval of its 2 test pages. Recommended: this plan waits behind that approval, and King of the Hill Phase 1 starts once TNG Phase 1 is either approved and in bulk work, or you tell me to swap the order. Building two Companions' bulk phases at once is how counts and schemas get crossed.

---

## 10. What happens next

On your go, and subject to decision 4 above, Phase 1 starts: schemas including the voice layer, the Pilot exemplar as real verified data, and two full test pages (S01E01 Pilot with its interview section, and one episode with no interview section, to prove the empty case) for your approval. Nothing bulk is built until you approve those two pages.
