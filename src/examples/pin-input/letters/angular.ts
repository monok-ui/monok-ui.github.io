import { Component } from '@angular/core';
import { MkPinInputComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkPinInputComponent],
  template: `
    <mk-pin-input label="Door code" [length]="4" [numericOnly]="false" mask />
  `,
})
export class ExampleComponent {}
