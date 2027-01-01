import { Component } from '@angular/core';
import { ToggleGroup } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [ToggleGroup],
  template: `
    <mk-solid-toggle-group label="Text style" multiple [items]="styles" [defaultValue]="['bold']" />
  `,
})
export class ExampleComponent {
  readonly styles = [
    { value: 'bold', label: 'B', ariaLabel: 'Bold' },
    { value: 'italic', label: 'I', ariaLabel: 'Italic' },
    { value: 'underline', label: 'U', ariaLabel: 'Underline' },
  ];
}
