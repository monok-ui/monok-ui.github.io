import { Select, ThemeProvider } from '@monok-ui/cozy-island/react';

const german = {
  selectPlaceholder: 'Bitte Stadt wählen',
  clear: 'Löschen',
};

const cities = [
  { key: 'berlin', label: 'Berlin' },
  { key: 'wien', label: 'Wien' },
];

export default function German() {
  return (
    <ThemeProvider messages={german}>
      <div style={{ display: 'grid', gap: 16, width: 'min(100%, 320px)' }}>
        <Select aria-label="Stadt" options={cities} />
      </div>
    </ThemeProvider>
  );
}
