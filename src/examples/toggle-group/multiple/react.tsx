import { ToggleGroup } from '@monok-ui/sculpted-solid/react';

const styles = [
  { value: 'bold', label: <strong>B</strong>, 'aria-label': 'Bold' },
  { value: 'italic', label: <em>I</em>, 'aria-label': 'Italic' },
  { value: 'underline', label: <u>U</u>, 'aria-label': 'Underline' },
];

export default function ToggleGroupMultiple() {
  return <ToggleGroup label="Text style" multiple items={styles} defaultValue={['bold']} />;
}
