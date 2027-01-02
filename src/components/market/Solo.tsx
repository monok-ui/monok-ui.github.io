import { useState, type ReactNode } from 'react';
import { GlowTile } from '@monok-ui/glow-tile/react';
import { TrackList } from '@monok-ui/track-list/react';
import { Waveform } from '@monok-ui/waveform/react';
import { Player } from '../HomeShowcase';

// These components follow the system. Here each stands on a ground of one color, so its mode is fixed.

const peaks = [0.53, 0.49, 0.44, 0.46, 0.35, 0.34, 0.73, 0.73, 0.69, 0.66, 0.5, 0.53, 0.65, 0.98, 0.82, 0.64, 0.62, 0.45, 0.38, 0.83, 0.7, 0.59, 0.52, 0.35, 0.37, 0.51, 0.57, 0.53, 0.51, 0.4, 0.39, 0.27, 0.86, 0.71, 0.58, 0.61, 0.47, 0.47, 0.8, 0.81, 0.75, 0.67, 0.49, 0.52, 0.68, 1, 0.85, 0.69];
function Wave() {
  const [position, setPosition] = useState(38);
  return <Waveform mode="light" peaks={peaks} value={position} duration={120} onSeek={setPosition} aria-label="Track position" />;
}

const tools = [
  { label: 'Record', glow: '#1e9be0', path: 'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3ZM6 11a6 6 0 0 0 12 0M12 17v4' },
  { label: 'Library', glow: '#7a5cf0', path: 'M4 4h6v6H4ZM14 4h6v6h-6ZM4 14h6v6H4ZM14 14h6v6h-6Z' },
  { label: 'Listen', glow: '#e0486e', path: 'M3 10v4M7.5 7v10M12 4v16M16.5 7v10M21 10v4' },
  { label: 'History', glow: '#e08c28', path: 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18ZM12 7v5l3 2' },
];
function Tiles() {
  const [tool, setTool] = useState('Listen');
  return (
    <div className="mk-tiles">
      {tools.map(({ label, glow, path }) => (
        <GlowTile key={label} mode="light" label={label} glow={glow} aria-pressed={tool === label} onClick={() => setTool(label)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={path} />
          </svg>
        </GlowTile>
      ))}
    </div>
  );
}

const tracks = [
  { id: 'ember', title: 'Slow Ember', artist: 'Mira Vale', duration: 184, cover: <img src="/market/ember.jpg" alt="" /> },
  { id: 'tidal', title: 'Tidal Room', artist: 'North Pier', duration: 142, cover: <img src="/market/tidal.jpg" alt="" /> },
  { id: 'jade', title: 'Jade Hour', artist: 'Low Lantern', duration: 120, cover: <img src="/market/jade.jpg" alt="" /> },
];
function Tracks() {
  const [current, setCurrent] = useState('ember');
  const [playing, setPlaying] = useState(true);
  const press = (id: string) => {
    setPlaying(id === current ? !playing : true);
    setCurrent(id);
  };
  return <TrackList mode="light" aria-label="Tracks" tracks={tracks} currentId={current} playing={playing} onTrackPress={press} />;
}

const scenes: Record<string, () => ReactNode> = { 'glow-tile': () => <Tiles />, 'player-card': () => <Player />, 'track-list': () => <Tracks />, waveform: () => <Wave /> };

/** A component that belongs to no style, at work. */
export function Solo({ slug }: { slug: string }) {
  const scene = scenes[slug];
  if (!scene) throw new Error(`No scene for ${slug} in the Market`);
  return scene();
}
