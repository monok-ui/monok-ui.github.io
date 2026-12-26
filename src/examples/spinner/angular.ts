import { Component } from '@angular/core';
import { MkSpinnerComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkSpinnerComponent],
  template: `
    <mk-spinner label="Loading messages" />
  `,
})
export class ExampleComponent {}
