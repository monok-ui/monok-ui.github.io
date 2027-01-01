import { Stepper } from '@monok-ui/sculpted-solid/react';

export default function StepperVertical() {
  return (
    <Stepper
      aria-label="Delivery"
      orientation="vertical"
      current={1}
      steps={[
        { id: 'packed', label: 'Packed', description: 'Monday, 9:40' },
        { id: 'sent', label: 'On its way', description: 'Arrives tomorrow' },
        { id: 'delivered', label: 'Delivered', description: 'We send you a message' },
      ]}
    />
  );
}
