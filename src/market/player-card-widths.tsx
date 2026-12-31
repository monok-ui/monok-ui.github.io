import { useState } from 'react';
import { PlayerCard } from './components/monok/nocturne/PlayerCard';
import { tracks } from './tracks';

export default function PlayerCardWidths() {
  const [width, setWidth] = useState(200);
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(9);
  const track = tracks[1]!;

  return (
    <div style={{ display: 'grid', justifyItems: 'center', gap: 24, width: '100%' }}>
      <label style={{ display: 'flex', gap: 12, color: 'var(--mk-nocturne-fg-primary)' }}>
        Width
        <input type="range" min={200} max={600} value={width} onChange={(event) => setWidth(Number(event.target.value))} />
      </label>
      <div style={{ width, maxWidth: '100%' }}>
        <PlayerCard
          title={track.title}
          subtitle={track.artist}
          cover={<img src={track.image} alt="" />}
          peaks={track.peaks}
          duration={track.duration}
          position={position}
          onSeek={setPosition}
          playing={playing}
          onPlayingChange={setPlaying}
        />
      </div>
    </div>
  );
}
