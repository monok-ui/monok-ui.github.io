import { Component } from '@angular/core';
import { MkProgressComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkProgressComponent],
  template: `
    <mk-progress label="Looking for updates" />
  `,
})
export class ExampleComponent {}
