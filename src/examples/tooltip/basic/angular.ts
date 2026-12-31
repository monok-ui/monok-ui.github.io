import { Component } from '@angular/core';
import { MkButtonComponent, MkTooltipDirective } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent, MkTooltipDirective],
  template: `
    <mk-button variant="surface" mkTooltip="Copies the link">Copy</mk-button>
  `,
})
export class ExampleComponent {}
