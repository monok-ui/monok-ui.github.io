import { View } from 'react-native';
import { Combobox, Select, Theme, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

const german = {
  close: 'Schließen',
  clear: 'Löschen',
  dismiss: 'Ausblenden',
  notifications: 'Mitteilungen',
  selectPlaceholder: 'Bitte wählen',
  comboboxPlaceholder: 'Suchen',
  showOptions: 'Optionen anzeigen',
  noResults: 'Keine Treffer',
};
const cities = [
  { value: 'berlin', label: 'Berlin' },
  { value: 'wien', label: 'Wien' },
];

export default function Example() {
  // A theme starts again from the defaults, so pass the color mode on.
  const { mode } = useMonokNative();

  return (
    <Theme mode={mode} messages={german}>
      <View style={{ flex: 1, justifyContent: 'center', gap: 16 }}>
        <Select label="Stadt" items={cities} />
        <Combobox label="Reiseziel" items={cities} />
      </View>
    </Theme>
  );
}
