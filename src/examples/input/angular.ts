import { Component, signal } from '@angular/core';
import { MkInputComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkInputComponent],
  template: `
    <mk-input
      label="Work email"
      type="email"
      placeholder="you@company.com"
      description="Used for receipts only."
      [value]="email()"
      (valueChange)="email.set($event)"
    />
  `,
})
export class ExampleComponent {
  readonly email = signal('');
}
