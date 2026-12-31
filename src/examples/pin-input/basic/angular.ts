import { Component, signal } from '@angular/core';
import { MkPinInputComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkPinInputComponent],
  template: `
    <mk-pin-input
      label="Code from the text message"
      name="code"
      description="Try 123456."
      [error]="error()"
      (valueChange)="error.set('')"
      (complete)="error.set($event === '123456' ? '' : 'This code is not right.')"
    />
  `,
})
export class ExampleComponent {
  readonly error = signal('');
}
