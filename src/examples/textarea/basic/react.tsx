import { Textarea } from '@monok-ui/sculpted-solid/react';

export default function TextareaBasic() {
  return (
    <Textarea
      label="Delivery note"
      name="note"
      maxLength={120}
      placeholder="Ring twice"
      description="The driver sees this."
    />
  );
}
