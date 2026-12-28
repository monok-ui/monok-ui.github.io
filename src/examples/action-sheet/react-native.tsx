import { ActionSheet, Button } from '@monok-ui/react-native';

export default function Example() {
  return (
    <ActionSheet
      trigger={<Button variant="surface">Share note</Button>}
      title="Meeting notes"
      description="Choose what to do with this copy."
      onSelect={(id) => console.log(id)}
      items={[
        { id: 'copy-link', label: 'Copy link' },
        { id: 'duplicate', label: 'Duplicate' },
        { id: 'delete', label: 'Delete note', destructive: true },
      ]}
    />
  );
}
