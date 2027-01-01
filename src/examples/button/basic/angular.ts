import { Component } from '@angular/core';
import { Button } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Button],
  template: `
    <mk-solid-button [action]="save" doneLabel="Saved">Save changes</mk-solid-button>
  `,
})
export class ExampleComponent {
  readonly save = () => new Promise<void>((resolve) => setTimeout(resolve, 900));
}
