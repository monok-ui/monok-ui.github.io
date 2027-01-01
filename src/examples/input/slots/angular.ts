import { Component } from '@angular/core';
import { Input } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Input],
  template: `
    <div style="display: grid; gap: 16px">
      <mk-solid-input label="Amount" inputMode="decimal" defaultValue="48.00">
        <span mkStart>$</span>
        <span mkEnd>USD</span>
      </mk-solid-input>
      <mk-solid-input label="Filter" defaultValue="invoices" clearable />
      <mk-solid-input label="Workspace" defaultValue="acme" disabled />
    </div>
  `,
})
export class ExampleComponent {}
