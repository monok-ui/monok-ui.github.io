import { Component, signal } from '@angular/core';
import { MkButtonComponent, MkSelectComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent, MkSelectComponent],
  template: `
    <div style="display: grid; gap: 16px; justify-items: start">
      <mk-select
        style="width: 100%"
        label="Billing"
        placeholder="Choose a plan"
        [items]="plans"
        [value]="plan()"
        [error]="error()"
        (valueChange)="plan.set($event); error.set('')"
      />
      <mk-button (click)="error.set(plan() ? '' : 'Choose how you want to pay')">Continue</mk-button>
    </div>
  `,
})
export class ExampleComponent {
  readonly plan = signal('');
  readonly error = signal('');
  readonly plans = [
    { value: 'monthly', label: 'Monthly' },
    { value: 'yearly', label: 'Yearly' },
  ];
}
