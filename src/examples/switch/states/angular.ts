import { Component } from '@angular/core';
import { MkSwitchComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkSwitchComponent],
  template: `
    <div style="display: grid; gap: 16px">
      <mk-switch label="Sync over Wi-Fi" [defaultChecked]="true" />
      <mk-switch label="Sync over mobile data" />
      <mk-switch label="Managed by your company" [defaultChecked]="true" disabled />
    </div>
  `,
})
export class ExampleComponent {}
