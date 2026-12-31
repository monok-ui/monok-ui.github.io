import { Component } from '@angular/core';
import { MkButtonComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent],
  template: `
    <mk-button [action]="save" doneLabel="Saved">Save changes</mk-button>
  `,
})
export class ExampleComponent {
  readonly save = () => new Promise<void>((resolve) => setTimeout(resolve, 900));
}
