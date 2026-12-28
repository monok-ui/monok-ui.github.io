import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { PlayerCard } from './components/monok/nocturne/PlayerCard';
import { tracks } from './tracks';

export default function PlayerCardBasic() {
  const audio = useRef<HTMLAudioElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const track = tracks[index]!;

  // The browser may refuse to play, or stop because the track changed.
  const start = () => audio.current!.play().catch(() => setPlaying(!audio.current?.paused));
  const skip = (step: number) => {
    // The audio element needs its new address before it can go on.
    flushSync(() => {
      setIndex((index + step + tracks.length) % tracks.length);
      setPosition(0);
    });
    if (playing) start();
  };

  return (
    <>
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
      <audio
        ref={audio}
        src={track.src}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(event) => setPosition(event.currentTarget.currentTime)}
      />
    </>
  );
}
