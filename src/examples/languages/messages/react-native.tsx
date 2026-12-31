import type { ReactNode } from 'react';
import { MonokNativeProvider } from '@monok-ui/react-native';

const german = {
  close: 'Schließen',
  clear: 'Löschen',
  dismiss: 'Ausblenden',
  selectPlaceholder: 'Bitte wählen',
  comboboxPlaceholder: 'Suchen',
  noResults: 'Keine Treffer',
};

export default function Example({ children }: { children: ReactNode }) {
  return (
    <MonokNativeProvider locale="de" messages={german}>
      {children}
    </MonokNativeProvider>
  );
}
