import { Component, signal } from '@angular/core';
import { MkRadioGroupComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkRadioGroupComponent],
  template: `
    <mk-radio-group label="Plan" [items]="plans" [value]="plan()" (valueChange)="plan.set($event)" />
  `,
})
export class ExampleComponent {
  readonly plan = signal('free');
  readonly plans = [
    { value: 'free', label: 'Free', description: 'One project' },
    { value: 'team', label: 'Team', description: 'Up to ten people' },
    { value: 'company', label: 'Company', description: 'Ask us first', disabled: true },
  ];
}
