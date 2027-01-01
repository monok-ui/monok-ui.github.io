import { Combobox, Select, Theme } from '@monok-ui/sculpted-solid/react';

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

export default function German() {
  return (
    <Theme messages={german}>
      <div style={{ display: 'grid', gap: 16, width: 'min(100%, 320px)' }}>
        <Select label="Stadt" items={cities} />
        <Combobox label="Reiseziel" items={cities} />
      </div>
    </Theme>
  );
}
