import { Component } from '@angular/core';
import { MkRadioGroupComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkRadioGroupComponent],
  template: `
    <mk-radio-group label="Size" orientation="horizontal" [items]="sizes" defaultValue="m" />
  `,
})
export class ExampleComponent {
  readonly sizes = [
    { value: 's', label: 'Small' },
    { value: 'm', label: 'Medium' },
    { value: 'l', label: 'Large' },
  ];
}
