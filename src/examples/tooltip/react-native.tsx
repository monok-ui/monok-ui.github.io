import { Button, Tooltip } from '@monok-ui/react-native';

export default function Example() {
  return (
    <Tooltip content="Copies the link">
      <Button variant="surface">Copy</Button>
    </Tooltip>
  );
}
