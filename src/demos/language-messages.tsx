import type { ReactNode } from 'react';
import { MonokI18nProvider } from '@monok-ui/react';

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

export default function German({ children }: { children: ReactNode }) {
  return (
    <MonokI18nProvider locale="de" messages={german}>
      {children}
    </MonokI18nProvider>
  );
}
