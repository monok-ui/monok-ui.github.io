import { Component } from '@angular/core';
import { MkButtonComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent],
  template: `
    <div style="display: flex; flex-wrap: wrap; gap: 12px">
      <mk-button size="sm">Small</mk-button>
      <mk-button>Medium</mk-button>
      <mk-button size="lg">Large</mk-button>
    </div>
  `,
})
export class ExampleComponent {}
