import { PinInput } from '@monok-ui/sculpted-solid/react';

export default function PinInputLetters() {
  return <PinInput label="Door code" length={4} numericOnly={false} mask />;
}
