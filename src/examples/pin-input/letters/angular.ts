import { Component } from '@angular/core';
import { PinInput } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [PinInput],
  template: `
    <mk-solid-pin-input label="Door code" [length]="4" [numericOnly]="false" mask />
  `,
})
export class ExampleComponent {}
