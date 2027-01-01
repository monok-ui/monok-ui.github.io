import { Component, signal } from '@angular/core';
import { Button, Select } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Button, Select],
  template: `
    <div style="display: grid; gap: 16px; justify-items: start">
      <mk-solid-select
        style="width: 100%"
        label="Billing"
        placeholder="Choose a plan"
        [items]="plans"
        [value]="plan()"
        [error]="error()"
        (valueChange)="plan.set($event); error.set('')"
      />
      <mk-solid-button (click)="error.set(plan() ? '' : 'Choose how you want to pay')">Continue</mk-solid-button>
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
