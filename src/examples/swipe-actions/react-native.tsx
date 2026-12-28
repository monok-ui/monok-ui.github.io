import { List, ListItem, SwipeActions } from '@monok-ui/react-native';

export default function Example() {
  return (
    <List aria-label="Messages">
      <SwipeActions
        leading={[{ id: 'pin', label: 'Pin', onAction: () => console.log('Pinned') }]}
        trailing={[
          { id: 'archive', label: 'Archive', onAction: () => console.log('Archived') },
          { id: 'delete', label: 'Delete', destructive: true, onAction: () => console.log('Deleted') },
        ]}
      >
        <ListItem title="Quarterly budget" description="Dana sent a file" />
      </SwipeActions>
    </List>
  );
}
