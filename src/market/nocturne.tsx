import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { GlowTile } from './components/monok/nocturne/GlowTile';
import { PlayerCard } from './components/monok/nocturne/PlayerCard';
import { TrackList } from './components/monok/nocturne/TrackList';
import { tracks } from './tracks';

const lights = [
  { preset: 'azure', label: 'Azure light', glow: '#4c78ff' },
  { preset: 'amber', label: 'Amber light', glow: '#d98522' },
  { preset: 'jade', label: 'Jade light', glow: '#1fa888' },
];

const icon = (path: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={path} />
  </svg>
);

export default function Nocturne() {
  const audio = useRef<HTMLAudioElement>(null);
  const [preset, setPreset] = useState('amber');
  const [dark, setDark] = useState(true);
  const [id, setId] = useState('ember');
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const index = tracks.findIndex((item) => item.id === id);
  const track = tracks[index]!;

  // The browser may refuse to play, or stop because the track changed.
  const start = () => audio.current!.play().catch(() => setPlaying(!audio.current?.paused));
  const change = (next: string, play: boolean) => {
    // The audio element needs its new address before it can play.
    flushSync(() => {
      setId(next);
      setPosition(0);
    });
    if (play) start();
  };
  const skip = (step: number) => change(tracks[(index + step + tracks.length) % tracks.length]!.id, playing);

  return (
    <div
      data-mk-design="nocturne"
      data-mk-preset={preset}
      data-mk-mode={dark ? 'dark' : 'light'}
      style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', justifyItems: 'center', gap: 32, width: '100%', padding: '40px 16px', background: 'var(--mk-nocturne-canvas)' }}
    >
      <PlayerCard
        title={track.title}
        subtitle={track.artist}
        cover={<img src={track.image} alt="" />}
        peaks={track.peaks}
        duration={track.duration}
        position={position}
        onSeek={(seconds) => {
          audio.current!.currentTime = seconds;
          setPosition(seconds);
        }}
        playing={playing}
        onPlayingChange={(play) => (play ? start() : audio.current!.pause())}
        onPrevious={() => skip(-1)}
        onNext={() => skip(1)}
      />
      <TrackList
        aria-label="Queue"
        tracks={tracks.map((item) => ({ ...item, cover: <img src={item.image} alt="" /> }))}
        currentId={id}
        playing={playing}
        onTrackPress={(next) => {
          if (next !== id) change(next, true);
          else if (playing) audio.current!.pause();
          else start();
        }}
      />
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 16 }}>
        {lights.map((light) => (
          <GlowTile key={light.preset} label={light.label} glow={light.glow} aria-pressed={preset === light.preset} onClick={() => setPreset(light.preset)}>
            {icon('M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z')}
          </GlowTile>
        ))}
        <GlowTile label="Dark mode" aria-pressed={dark} onClick={() => setDark(!dark)}>
          {icon('M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z')}
        </GlowTile>
      </div>
      <audio
        ref={audio}
        src={track.src}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(event) => setPosition(event.currentTarget.currentTime)}
      />
    </div>
  );
}
