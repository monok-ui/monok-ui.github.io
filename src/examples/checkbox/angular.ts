import { Component, signal } from '@angular/core';
import { MkCheckboxComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkCheckboxComponent],
  template: `
    <mk-checkbox
      label="Email me product updates"
      description="About once a month."
      [checked]="on()"
      (checkedChange)="on.set($event)"
    />
  `,
})
export class ExampleComponent {
  readonly on = signal<boolean | 'indeterminate'>(true);
}
