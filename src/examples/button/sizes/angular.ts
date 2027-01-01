import { Component } from '@angular/core';
import { Button } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Button],
  template: `
    <div style="display: flex; flex-wrap: wrap; gap: 12px">
      <mk-solid-button size="sm">Small</mk-solid-button>
      <mk-solid-button>Medium</mk-solid-button>
      <mk-solid-button size="lg">Large</mk-solid-button>
    </div>
  `,
})
export class ExampleComponent {}
