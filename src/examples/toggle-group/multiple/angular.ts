import { Component } from '@angular/core';
import { MkToggleGroupComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkToggleGroupComponent],
  template: `
    <mk-toggle-group label="Text style" multiple [items]="styles" [defaultValue]="['bold']" />
  `,
})
export class ExampleComponent {
  readonly styles = [
    { value: 'bold', label: 'B', ariaLabel: 'Bold' },
    { value: 'italic', label: 'I', ariaLabel: 'Italic' },
    { value: 'underline', label: 'U', ariaLabel: 'Underline' },
  ];
}
