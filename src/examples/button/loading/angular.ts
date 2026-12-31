import { Component, signal } from '@angular/core';
import { MkButtonComponent, MkSwitchComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent, MkSwitchComponent],
  template: `
    <div style="display: grid; gap: 16px; justify-items: start">
      <mk-switch label="Loading" [checked]="loading()" (checkedChange)="loading.set($event)" />
      <div style="display: flex; flex-wrap: wrap; gap: 12px">
        <mk-button [loading]="loading()">Export</mk-button>
        <mk-button [loading]="loading()" loadingLabel="Exporting" variant="surface">Export</mk-button>
      </div>
    </div>
  `,
})
export class ExampleComponent {
  readonly loading = signal(true);
}
