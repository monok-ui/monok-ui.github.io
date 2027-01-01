import { Component } from '@angular/core';
import { RadioGroup } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [RadioGroup],
  template: `
    <mk-solid-radio-group label="Size" orientation="horizontal" [items]="sizes" defaultValue="m" />
  `,
})
export class ExampleComponent {
  readonly sizes = [
    { value: 's', label: 'Small' },
    { value: 'm', label: 'Medium' },
    { value: 'l', label: 'Large' },
  ];
}
