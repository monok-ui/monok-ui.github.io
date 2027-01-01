import { Component } from '@angular/core';
import { Switch } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Switch],
  template: `
    <div style="display: grid; gap: 16px">
      <mk-solid-switch label="Sync over Wi-Fi" [defaultChecked]="true" />
      <mk-solid-switch label="Sync over mobile data" />
      <mk-solid-switch label="Managed by your company" [defaultChecked]="true" disabled />
    </div>
  `,
})
export class ExampleComponent {}
