import { useRef, useState } from 'react';
import { PlayerCard } from './components/monok/nocturne/PlayerCard';
import { tracks } from './tracks';

export default function PlayerCardBasic() {
  const audio = useRef<HTMLAudioElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const track = tracks[index]!;

  const skip = (step: number) => {
    setIndex((index + step + tracks.length) % tracks.length);
    setPosition(0);
  };
  const seek = (seconds: number) => {
    audio.current!.currentTime = seconds;
    setPosition(seconds);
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
        onSeek={seek}
        playing={playing}
        onPlayingChange={(play) => (play ? audio.current!.play() : audio.current!.pause())}
        onPrevious={() => skip(-1)}
        onNext={() => skip(1)}
      />
      <audio
        ref={audio}
        src={track.src}
        preload="none"
        autoPlay={playing}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(event) => setPosition(event.currentTarget.currentTime)}
      />
    </>
  );
}
