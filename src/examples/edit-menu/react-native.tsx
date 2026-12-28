import { Text } from 'react-native';
import { EditMenu } from '@monok-ui/react-native';

export default function Example() {
  return (
    <EditMenu
      items={[
        { id: 'copy', label: 'Copy', onSelect: () => console.log('copy') },
        { id: 'highlight', label: 'Highlight', onSelect: () => console.log('highlight') },
        { id: 'comment', label: 'Comment', onSelect: () => console.log('comment') },
        { id: 'translate', label: 'Translate', onSelect: () => console.log('translate') },
      ]}
    >
      <Text>Press and hold to open edit actions.</Text>
    </EditMenu>
  );
}
