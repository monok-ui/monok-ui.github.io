import { Checkbox } from '@monok-ui/react';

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
