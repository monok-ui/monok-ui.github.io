import { Button, EmptyState } from '@monok-ui/react-native';

export default function Example() {
  return (
    <EmptyState
      title="No projects yet"
      description="Projects keep the files and people of one job together."
      action={<Button>New project</Button>}
    />
  );
}
