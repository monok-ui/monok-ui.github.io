import { Component } from '@angular/core';
import { MkCheckboxComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkCheckboxComponent],
  template: `
    <mk-checkbox
      name="updates"
      label="Email me product updates"
      description="About once a month."
      [defaultChecked]="true"
    />
  `,
})
export class ExampleComponent {}
