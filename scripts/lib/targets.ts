/**
 * The four feature components that belong to no style. They ship React, Vue, Angular and React Native.
 * Styles on this site are for React only and use `styleTargets()` in `styles.ts`.
 */
import path from 'node:path';
import type { Target } from './api.ts';

const worksDir = path.resolve(import.meta.dirname, '../../../monok-ui/components');
const workMap: Record<string, { dir: string; file: string; component: string }> = {
  PlayerCardProps: { dir: 'player-card', file: 'player-card', component: 'PlayerCard' },
  WaveformProps: { dir: 'waveform', file: 'waveform', component: 'Waveform' },
  TrackListProps: { dir: 'track-list', file: 'track-list', component: 'TrackList' },
  Track: { dir: 'track-list', file: 'track-list', component: 'Track' },
  GlowTileProps: { dir: 'glow-tile', file: 'glow-tile', component: 'GlowTile' },
};

export function findTargets(_platformsOf: (name: string) => string[]): Target[] {
  return Object.entries(workMap).map(([name, work]) => {
    const isProps = name.endsWith('Props');
    const base = work.component;
    return {
      name,
      react: { file: path.join(worksDir, `${work.dir}/src/react/${work.file}.tsx`), component: isProps ? base : undefined },
      vue: { file: path.join(worksDir, `${work.dir}/src/vue/${work.file}.ts`), name: isProps ? base : name },
      angular: { file: path.join(worksDir, `${work.dir}/src/angular/${work.file}.ts`), name: isProps ? base : name },
      'react-native': {
        file: path.join(worksDir, `${work.dir}/src/react-native/${work.file}.tsx`),
        name,
        component: isProps ? base : undefined,
      },
    };
  });
}

export const isShared = (_name: string) => false;
