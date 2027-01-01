import { RadioGroup } from '@monok-ui/sculpted-solid/react';

const sizes = [
  { value: 's', label: 'Small' },
  { value: 'm', label: 'Medium' },
  { value: 'l', label: 'Large' },
];

export default function RadioGroupRow() {
  return <RadioGroup label="Size" orientation="horizontal" items={sizes} defaultValue="m" />;
}
