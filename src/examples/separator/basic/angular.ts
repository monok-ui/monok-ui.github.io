import { Component } from '@angular/core';
import { Separator } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Separator],
  template: `
    <mk-solid-separator label="or" />
  `,
})
export class ExampleComponent {}
