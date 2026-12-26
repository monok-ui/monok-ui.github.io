import { PinInput } from '@monok-ui/react';

export default function PinInputLetters() {
  return <PinInput label="Door code" length={4} numericOnly={false} mask />;
}
