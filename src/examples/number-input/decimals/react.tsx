import { NumberInput } from '@monok-ui/sculpted-solid/react';

export default function NumberInputDecimals() {
  return (
    <NumberInput label="Price in euros" name="price" min={0} step={0.1} decimalSeparator="," defaultValue={2.5} />
  );
}
