import { useState } from 'react';
import { Text, View } from 'react-native';
import { GlowTile } from '@monok-ui/glow-tile/react-native';

const rooms = [
  { label: 'Record', glow: '#1e9be0', glyph: 'R' },
  { label: 'Library', glow: '#7a5cf0', glyph: 'L' },
  { label: 'Listen', glow: '#e0486e', glyph: 'A' },
  { label: 'Mixer', glow: '#26b492', glyph: 'M' },
];

export default function GlowTileBasic() {
  const [room, setRoom] = useState('Listen');

  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 16 }}>
      {rooms.map(({ label, glow, glyph }) => (
        <GlowTile key={label} label={label} glow={glow} pressed={room === label} onPress={() => setRoom(label)}>
          <Text style={{ fontSize: 18, fontWeight: '700' }}>{glyph}</Text>
        </GlowTile>
      ))}
    </View>
  );
}
