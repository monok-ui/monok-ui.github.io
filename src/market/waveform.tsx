import { useState } from 'react';
import { Waveform } from './components/monok/nocturne/Waveform';
import { tracks } from './tracks';

export default function WaveformBasic() {
  const track = tracks[1]!;
  const [position, setPosition] = useState(9);

  return (
    <Waveform
      aria-label={`Position in ${track.title}`}
      peaks={track.peaks}
      duration={track.duration}
      value={position}
      onSeek={setPosition}
      style={{ maxWidth: 320 }}
    />
  );
}
