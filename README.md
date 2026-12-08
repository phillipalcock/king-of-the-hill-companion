# The King of the Hill Companion

A free episode by episode study companion for King of the Hill: plots, characters, Arlen locations, propane, quotes, study questions, interview moments and downloadable Markdown study sheets.

Status: Phase 1 test set only. 2 episodes, 24 library entries, 10 people, 2 interviews, 5 moments. Not deployed. No GitHub repo, no Vercel project yet.

## Count rule
The full site covers 279 episodes: the original run of 259 (13 seasons, Fox, 12 January 1997 to 13 September 2009, plus 4 episodes first shown in syndication in May 2010) plus the Hulu revival, Season 14 (10 episodes, 4 August 2025) and Season 15 (10 episodes, 20 July 2026). Seasons 16 and 17 are announced, not released, and have no episode pages. Production codes do not always run in air order (Season 1: 4E05 aired before 4E04); episodes are ordered by air order, and production order is recorded per episode.

## Stack
Astro 5, static, GitHub plus Vercel, the same stack as The Stargate SG-1 Companion and The Star Trek: The Next Generation Companion. Build: `npm run build` (validate, generate downloads, generate search index, astro build).

## Rules that are not negotiable
- An episode is enriched only when plot, appearances and production code are all present. The validator enforces it.
- Library entries are curated. One appearance figures get a trivia line, not a page.
- Appears vs mentioned: only appears counts in episodeCount.
- Voice layer: a person can voice many characters, a character can have many voices. Deaths and recasts are stated plainly.
- Interviews: paraphrase by default, short quotes under 25 words with speaker, source and timestamp or article location, no transcripts, no hosted clips. Unverified material is flagged on the page, never silent.
