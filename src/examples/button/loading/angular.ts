import { Component, signal } from '@angular/core';
import { Button, Switch } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Button, Switch],
  template: `
    <div style="display: grid; gap: 16px; justify-items: start">
      <mk-solid-switch label="Loading" [checked]="loading()" (checkedChange)="loading.set($event)" />
      <div style="display: flex; flex-wrap: wrap; gap: 12px">
        <mk-solid-button [loading]="loading()">Export</mk-solid-button>
        <mk-solid-button [loading]="loading()" loadingLabel="Exporting" variant="surface">Export</mk-solid-button>
      </div>
    </div>
  `,
})
export class ExampleComponent {
  readonly loading = signal(true);
}
