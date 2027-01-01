import { Checkbox } from '@monok-ui/sculpted-solid/react';

export default function CheckboxBasic() {
  return (
    <Checkbox
      name="updates"
      label="Email me product updates"
      description="About once a month."
      defaultChecked
    />
  );
}
