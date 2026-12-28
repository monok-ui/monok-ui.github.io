import { Text } from 'react-native';
import { Fab } from '@monok-ui/react-native';

export default function Example() {
  return (
    <Fab
      label="Create"
      items={[
        { id: 'note', label: 'Note', icon: <Text>N</Text>, onSelect: () => console.log('note') },
        { id: 'photo', label: 'Photo', icon: <Text>P</Text>, onSelect: () => console.log('photo') },
      ]}
    />
  );
}
