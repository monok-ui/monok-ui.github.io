import { Button, Popover } from '@monok-ui/react-native';

export default function Example() {
  return (
    <Popover trigger={<Button variant="surface">Details</Button>}>
      Created on 26 December by Dana.
    </Popover>
  );
}
