import { Component } from '@angular/core';
import { Checkbox } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Checkbox],
  template: `
    <mk-solid-checkbox
      name="updates"
      label="Email me product updates"
      description="About once a month."
      [defaultChecked]="true"
    />
  `,
})
export class ExampleComponent {}
