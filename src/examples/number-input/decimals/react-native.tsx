import { NumberInput } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  return <NumberInput label="Price in euros" min={0} step={0.1} decimalSeparator="," defaultValue={2.5} />;
}
