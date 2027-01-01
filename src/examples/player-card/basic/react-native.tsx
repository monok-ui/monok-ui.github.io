import { useState } from 'react';
import { Image } from 'react-native';
import { PlayerCard } from '@monok-ui/player-card/react-native';

const tracks = [
  {
    title: 'Slow Ember',
    subtitle: 'Mira Vale',
    duration: 184,
    image: '/market/ember.jpg',
    peaks: [0.39, 0.34, 0.29, 0.44, 0.46, 0.43, 0.49, 0.74, 0.64, 0.53, 0.57, 0.45, 0.39, 1, 0.88, 0.75, 0.72, 0.45, 0.5, 0.8, 0.87, 0.71, 0.65, 0.47, 0.79, 0.66, 0.55, 0.89, 0.85, 0.76, 0.69, 0.5, 0.64, 0.92, 0.71, 0.52, 0.35, 0.62, 0.49, 0.38],
  },
  {
    title: 'Tidal Room',
    subtitle: 'North Pier',
    duration: 142,
    image: '/market/tidal.jpg',
    peaks: [0.53, 0.49, 0.44, 0.73, 0.73, 0.69, 0.65, 0.98, 0.82, 0.64, 0.62, 0.45, 0.83, 0.7, 0.59, 0.52, 0.35, 0.51, 0.57, 0.53, 0.4, 0.86, 0.71, 0.58, 0.61, 0.47, 0.8, 0.81, 0.75, 0.67, 0.68, 1, 0.85, 0.69, 0.74, 0.56, 0.82, 0.7, 0.63, 0.43],
  },
];

export default function PlayerCardBasic() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(48);
  const track = tracks[index]!;

  const step = (delta: number) => {
    setIndex((i) => (i + delta + tracks.length) % tracks.length);
    setPosition(0);
  };

  return (
    <PlayerCard
      title={track.title}
      subtitle={track.subtitle}
      cover={<Image source={{ uri: track.image }} style={{ width: '100%', height: '100%' }} />}
      playing={playing}
      onPlayingChange={setPlaying}
      position={position}
      duration={track.duration}
      onSeek={setPosition}
      peaks={track.peaks}
      onPrevious={() => step(-1)}
      onNext={() => step(1)}
    />
  );
}
