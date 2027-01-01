import { useState } from 'react';
import { Image } from 'react-native';
import { TrackList } from '@monok-ui/track-list/react-native';

const tracks = [
  { id: 'ember', title: 'Slow Ember', artist: 'Mira Vale', duration: 184, cover: <Image source={{ uri: '/market/ember.jpg' }} style={{ width: '100%', height: '100%' }} /> },
  { id: 'tidal', title: 'Tidal Room', artist: 'North Pier', duration: 142, cover: <Image source={{ uri: '/market/tidal.jpg' }} style={{ width: '100%', height: '100%' }} /> },
  { id: 'jade', title: 'Jade Hour', artist: 'Low Lantern', duration: 120, cover: <Image source={{ uri: '/market/jade.jpg' }} style={{ width: '100%', height: '100%' }} /> },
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

  return <TrackList accessibilityLabel="Album tracks" tracks={tracks} currentId={currentId} playing={playing} onTrackPress={handlePress} />;
}
