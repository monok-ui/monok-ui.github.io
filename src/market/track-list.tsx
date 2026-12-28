import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { TrackList } from './components/monok/nocturne/TrackList';
import { tracks } from './tracks';

export default function TrackListBasic() {
  const audio = useRef<HTMLAudioElement>(null);
  const [id, setId] = useState('tidal');
  const [playing, setPlaying] = useState(false);
  const track = tracks.find((item) => item.id === id)!;

  const press = (next: string) => {
    if (next === id && playing) return audio.current!.pause();
    // The audio element needs its new address before it can play.
    flushSync(() => setId(next));
    // The browser may refuse to play, or stop because the track changed.
    audio.current!.play().catch(() => setPlaying(!audio.current?.paused));
  };

  return (
    <>
      <TrackList
        aria-label="Queue"
        tracks={tracks.map((item) => ({ ...item, cover: <img src={item.image} alt="" /> }))}
        currentId={id}
        playing={playing}
        onTrackPress={press}
      />
      <audio ref={audio} src={track.src} preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
    </>
  );
}
