import { Button } from '@monok-ui/sculpted-solid/react';

export default function ButtonBasic() {
  async function save() {
    await new Promise((resolve) => setTimeout(resolve, 900));
  }

  return (
    <Button onPress={save} doneLabel="Saved">
      Save changes
    </Button>
  );
}
