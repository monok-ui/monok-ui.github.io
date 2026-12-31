import { Component } from '@angular/core';
import { provideMonokI18n } from '@monok-ui/angular';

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
  providers: [provideMonokI18n('de', german)],
  template: `<ng-content />`,
})
export class ExampleComponent {}
