import { useState } from 'react';
import { TrackList } from '@monok-ui/track-list/react';

const tracks = [
  { id: 'ember', title: 'Slow Ember', artist: 'Mira Vale', duration: 184, cover: <img src="/market/ember.jpg" alt="" /> },
  { id: 'tidal', title: 'Tidal Room', artist: 'North Pier', duration: 142, cover: <img src="/market/tidal.jpg" alt="" /> },
  { id: 'jade', title: 'Jade Hour', artist: 'Low Lantern', duration: 120, cover: <img src="/market/jade.jpg" alt="" /> },
];

export default function TrackListBasic() {
  const [currentId, setCurrentId] = useState('ember');
  const [playing, setPlaying] = useState(true);

  const handlePress = (id: string) => {
    if (id === currentId) {
      setPlaying((now) => !now);
    } else {
      setCurrentId(id);
      setPlaying(true);
    }
  };

  return <TrackList aria-label="Album tracks" tracks={tracks} currentId={currentId} playing={playing} onTrackPress={handlePress} />;
}
