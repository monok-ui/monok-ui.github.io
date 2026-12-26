import { Component } from '@angular/core';
import { MkSeparatorComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkSeparatorComponent],
  template: `
    <mk-separator label="or" />
  `,
})
export class ExampleComponent {}
