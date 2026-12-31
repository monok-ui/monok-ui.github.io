import { Component } from '@angular/core';
import { MkInputComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkInputComponent],
  template: `
    <mk-input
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
