import { Text } from 'react-native';
import { ToggleGroup, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const { tokens } = useMonokNative();
  const color = tokens.colors.fgPrimary;
  const styles = [
    { value: 'bold', label: <Text style={{ color, fontWeight: '700' }}>B</Text>, 'aria-label': 'Bold' },
    { value: 'italic', label: <Text style={{ color, fontStyle: 'italic' }}>I</Text>, 'aria-label': 'Italic' },
    {
      value: 'underline',
      label: <Text style={{ color, textDecorationLine: 'underline' }}>U</Text>,
      'aria-label': 'Underline',
    },
  ];

  return <ToggleGroup label="Text style" multiple items={styles} defaultValue={['bold']} />;
}
