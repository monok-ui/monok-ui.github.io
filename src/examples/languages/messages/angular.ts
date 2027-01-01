import { Component } from '@angular/core';
import { Combobox, Select, Theme } from '@monok-ui/sculpted-solid/angular';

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

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Combobox, Select, Theme],
  template: `
    <mk-solid-theme [messages]="german">
      <div style="display: grid; gap: 16px; width: min(100%, 320px)">
        <mk-solid-select label="Stadt" [items]="cities" />
        <mk-solid-combobox label="Reiseziel" [items]="cities" />
      </div>
    </mk-solid-theme>
  `,
})
export class ExampleComponent {
  readonly german = german;
  readonly cities = [
    { value: 'berlin', label: 'Berlin' },
    { value: 'wien', label: 'Wien' },
  ];
}
