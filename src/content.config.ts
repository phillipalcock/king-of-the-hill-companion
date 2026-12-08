import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Phase 1 schemas for The King of the Hill Companion.
// Design rules carried from the SG-1 diagnostics and the TNG Phase 1:
// - An episode is only enriched when plot, appearances and production code are present (enforced in scripts/validate.mjs).
// - Library names come from a curated list, never raw wiki strings.
// - Episode links carry a type in the export layer: appears vs mentioned. Only appears counts.
// Voice layer rules, new for an animated show:
// - A person can voice many characters and a character can have many voices over time.
//   people.charactersPlayed is a list with no cap. library.voicedBy holds the voice credit
//   for the episodes in the set, voiceNote holds season ranges and changes.
// - Deaths and recasts are data (deathNote), stated plainly, never speculation.

const episodes = defineCollection({
  loader: glob({ pattern: '**/[!_]*.md', base: './src/content/episodes' }),
  schema: z.object({
    title: z.string(),
    code: z.string(),
    season: z.number(),
    episode: z.number(),
    overall: z.number().default(0),
    era: z.enum(['original', 'revival']).default('original'),
    airDate: z.string().default(''),
    writer: z.string().default(''),
    director: z.string().default(''),
    productionCode: z.string().default(''),
    runtime: z.number().default(0),
    runtimeNote: z.string().default(''),
    tvmazeRating: z.number().default(0),
    image: z.string().default(''),
    watched: z.boolean().default(false),
    watchedDate: z.string().default(''),
    rating: z.number().default(0),
    characters: z.array(z.string()).default([]),
    locations: z.array(z.string()).default([]),
    businesses: z.array(z.string()).default([]),
    products: z.array(z.string()).default([]),
    gags: z.array(z.string()).default([]),
    arc: z.array(z.string()).default([]),
    concepts: z.array(z.string()).default([]),
  }),
});

const library = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/library' }),
  schema: z.object({
    name: z.string(),
    slug: z.string(),
    category: z.enum(['character', 'location', 'business', 'product', 'gag', 'arc', 'concept']),
    voicedBy: z.string().default(''),
    voiceNote: z.string().default(''),
    firstEpisode: z.string().default(''),
    lastEpisode: z.string().default(''),
    episodeCount: z.number().default(0),
  }),
});

const people = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/people' }),
  schema: z.object({
    name: z.string(),
    slug: z.string(),
    role: z.string(),
    charactersPlayed: z.array(z.string()).default([]),
    deathNote: z.string().default(''),
    firstCredit: z.string().default(''),
    lastCredit: z.string().default(''),
    creditCount: z.number().default(0),
    interviewCount: z.number().default(0),
  }),
});

const moment = z.object({
  id: z.string(),
  speaker: z.string(),
  speakerSlug: z.string(),
  timestamp: z.string(),
  timestampVerified: z.boolean().default(false),
  hookLine: z.string(),
  hookIsQuote: z.boolean().default(false),
  claim: z.string(),
  format: z.enum(['Said It Show It', 'Claim Check', 'Story Behind the Scene', 'Origin Story']),
  episode: z.string(),
  scene: z.string(),
  verdict: z.string().default(''),
  verdictEvidence: z.string().default(''),
  clipStatus: z.enum(['idea', 'tellaAskReady', 'made', 'posted']).default('idea'),
  endCard: z.string().default(''),
  tellaAsk: z.string().default(''),
  facebookPost: z.string().default(''),
});

const interviews = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/interviews' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    series: z.string(),
    seriesEpisode: z.string().default(''),
    url: z.string().default(''),
    sourceNote: z.string().default(''),
    platform: z.string().default(''),
    inCharacter: z.boolean().default(false),
    publishedDate: z.string().default(''),
    participants: z.array(z.string()).default([]),
    episodesDiscussed: z.array(z.string()).default([]),
    rightsNote: z.string().default(''),
    moments: z.array(moment).default([]),
  }),
});

export const collections = { episodes, library, people, interviews };
export type Moment = z.infer<typeof moment>;
