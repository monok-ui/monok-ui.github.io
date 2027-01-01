import { Component } from '@angular/core';
import { Progress } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Progress],
  template: `
    <mk-solid-progress label="Looking for updates" />
  `,
})
export class ExampleComponent {}
