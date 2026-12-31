/** What the market lists. Platforms, license and files come from the registry, see scripts/generate-market.ts. */
export interface Collection {
  id: string;
  name: string;
  /** One sentence: what holds it together. */
  summary: string;
  /** Attributes of the area its components are shown in. */
  stage: Record<`data-${string}`, string>;
}

export interface MarketEntry {
  slug: string;
  name: string;
  /** One sentence: what it is for. */
  summary: string;
  purpose: keyof typeof purposes;
  /** Id of its collection. Leave out when it stands alone. */
  collection?: string;
  /** Who wrote it, or what it is based on. */
  origin: string;
  /** Width in pixels that its picture shows, at 4 to 3. 320 when left out. */
  frame?: number;
}

export const purposes = {
  media: 'Media',
  actions: 'Buttons',
};

export const collections: Collection[] = [
  {
    id: 'nocturne',
    name: 'Nocturne',
    summary: 'Graphite panels, thin lit edges and colored light, for music and other media.',
    stage: { 'data-mk-design': 'nocturne', 'data-mk-preset': 'amber', 'data-mk-mode': 'dark' },
  },
];

const written = 'Written for Monok UI';

export const market: MarketEntry[] = [
  { slug: 'player-card', name: 'PlayerCard', summary: 'A music player that fits the width it gets.', purpose: 'media', collection: 'nocturne', origin: written, frame: 640 },
  { slug: 'waveform', name: 'Waveform', summary: 'A seek bar drawn as the sound itself.', purpose: 'media', collection: 'nocturne', origin: written },
  { slug: 'track-list', name: 'TrackList', summary: 'Tracks to choose from, with moving bars on the one that plays.', purpose: 'media', collection: 'nocturne', origin: written, frame: 400 },
  { slug: 'glow-tile', name: 'GlowTile', summary: 'An icon button lit in its own color.', purpose: 'actions', collection: 'nocturne', origin: written, frame: 500 },
];
