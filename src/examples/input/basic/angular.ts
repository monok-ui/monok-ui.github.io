import { Component } from '@angular/core';
import { Input } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Input],
  template: `
    <mk-solid-input
      label="Work email"
      type="email"
      name="email"
      autocomplete="email"
      placeholder="you@company.com"
      description="Used for receipts only."
    />
  `,
})
export class ExampleComponent {}
