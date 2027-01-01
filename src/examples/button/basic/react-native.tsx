import { Button } from '@monok-ui/sculpted-solid/react-native';

const save = () => new Promise<void>((resolve) => setTimeout(resolve, 900));

export default function Example() {
  return (
    <Button onPress={save} doneLabel="Saved">
      Save changes
    </Button>
  );
}
