import { Input } from '@monok-ui/sculpted-solid/react';

export default function InputBasic() {
  return (
    <Input
      label="Work email"
      type="email"
      name="email"
      autoComplete="email"
      placeholder="you@company.com"
      description="Used for receipts only."
    />
  );
}
