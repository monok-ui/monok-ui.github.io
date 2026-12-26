import { Component, signal } from '@angular/core';
import { MkPinInputComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkPinInputComponent],
  template: `
    <mk-pin-input label="Code from the text message" [value]="code()" (valueChange)="code.set($event)" (complete)="check($event)" />
  `,
})
export class ExampleComponent {
  readonly code = signal('');

  check(value: string) {
    console.log('Check', value);
  }
}
