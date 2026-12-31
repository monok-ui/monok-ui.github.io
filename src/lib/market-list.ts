/** The list behind the market page. The page loads it as one file, so it holds only what a card and the search need. */
import facts from '../generated/market.json';
import { collections, market, purposes } from './market';
import { platforms } from './platforms';

export interface MarketItem {
  slug: string;
  name: string;
  summary: string;
  purpose: string;
  collection?: string;
  platforms: string[];
  frame: number;
}

export interface MarketList {
  purposes: Array<{ id: string; name: string }>;
  platforms: Array<{ id: string; name: string }>;
  collections: Array<{ id: string; name: string; summary: string; stage: Record<string, string> }>;
  items: MarketItem[];
}

export const marketList: MarketList = {
  purposes: Object.entries(purposes).map(([id, name]) => ({ id, name })),
  platforms: platforms.map(({ id, name }) => ({ id, name })),
  collections,
  items: market.map(({ slug, name, summary, purpose, collection, frame = 320 }) => ({
    slug,
    name,
    summary,
    purpose,
    collection,
    platforms: facts[slug as keyof typeof facts].platforms,
    frame,
  })),
};
