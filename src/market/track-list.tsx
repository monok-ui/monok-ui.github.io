import { useRef, useState } from 'react';
import { TrackList } from './components/monok/nocturne/TrackList';
import { tracks } from './tracks';

export default function TrackListBasic() {
  const audio = useRef<HTMLAudioElement>(null);
  const [id, setId] = useState('tidal');
  const [playing, setPlaying] = useState(false);
  const track = tracks.find((item) => item.id === id)!;

  const press = (next: string) => {
    if (next !== id) {
      setId(next);
      setPlaying(true);
    } else if (playing) audio.current!.pause();
    else audio.current!.play();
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
      <audio
        ref={audio}
        src={track.src}
        preload="none"
        autoPlay={playing}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
    </>
  );
}
