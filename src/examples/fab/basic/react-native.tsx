import { useState } from 'react';
import { Text, View } from 'react-native';
import { Fab, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

function NoteIcon({ color }: { color?: string }) {
  return (
    <View aria-hidden style={{ width: 16, height: 16, alignItems: 'center', justifyContent: 'center' }}>
      <View
        style={{
          width: 11,
          height: 13,
          borderWidth: 1.6,
          borderRadius: 2,
          borderColor: color,
          paddingTop: 3,
          paddingHorizontal: 2,
          gap: 2,
        }}
      >
        <View style={{ height: 1.5, width: 5, backgroundColor: color, borderRadius: 1 }} />
        <View style={{ height: 1.5, width: 4, backgroundColor: color, borderRadius: 1 }} />
      </View>
    </View>
  );
}

function PhotoIcon({ color }: { color?: string }) {
  return (
    <View aria-hidden style={{ width: 16, height: 16, alignItems: 'center', justifyContent: 'center' }}>
      <View
        style={{
          width: 14,
          height: 11,
          borderWidth: 1.6,
          borderRadius: 2,
          borderColor: color,
          overflow: 'hidden',
        }}
      >
        <View
          style={{
            position: 'absolute',
            top: 1.5,
            left: 2,
            width: 2.5,
            height: 2.5,
            borderRadius: 2,
            backgroundColor: color,
          }}
        />
        <View
          style={{
            position: 'absolute',
            bottom: -4,
            left: 1,
            width: 7,
            height: 7,
            borderTopWidth: 1.6,
            borderLeftWidth: 1.6,
            borderColor: color,
            transform: [{ rotate: '45deg' }],
          }}
        />
        <View
          style={{
            position: 'absolute',
            bottom: -5,
            right: 0,
            width: 6,
            height: 6,
            borderTopWidth: 1.6,
            borderLeftWidth: 1.6,
            borderColor: color,
            transform: [{ rotate: '45deg' }],
          }}
        />
      </View>
    </View>
  );
}

export default function Example() {
  const { tokens } = useMonokNative();
  const color = tokens.colors.fgPrimary;
  const [last, setLast] = useState('None yet');

  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 16, alignItems: 'flex-end', minHeight: 150 }}>
      <Fab label="New draft" extended onPress={() => setLast('New draft')} />
      <Fab
        label="Create"
        items={[
          { id: 'note', label: 'Note', icon: <NoteIcon color={color} />, onSelect: () => setLast('Note') },
          { id: 'photo', label: 'Photo', icon: <PhotoIcon color={color} />, onSelect: () => setLast('Photo') },
        ]}
      />
      <Text style={{ fontSize: 13, color }}>Last action: {last}</Text>
    </View>
  );
}
