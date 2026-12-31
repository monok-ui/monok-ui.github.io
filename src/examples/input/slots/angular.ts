import { Component } from '@angular/core';
import { MkInputComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkInputComponent],
  template: `
    <div style="display: grid; gap: 16px">
      <mk-input label="Amount" inputMode="decimal" defaultValue="48.00">
        <span mkStart>$</span>
        <span mkEnd>USD</span>
      </mk-input>
      <mk-input label="Filter" defaultValue="invoices" clearable />
      <mk-input label="Workspace" defaultValue="acme" disabled />
    </div>
  `,
})
export class ExampleComponent {}
