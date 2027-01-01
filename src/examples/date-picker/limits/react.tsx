import { DatePicker } from '@monok-ui/sculpted-solid/react';

const isWeekend = (date: string) => [0, 6].includes(new Date(`${date}T00:00Z`).getUTCDay());

export default function DatePickerLimits() {
  return (
    <DatePicker
      label="Delivery"
      placeholder="Choose a weekday"
      min="2027-01-04"
      max="2027-02-26"
      isDateDisabled={isWeekend}
    />
  );
}
