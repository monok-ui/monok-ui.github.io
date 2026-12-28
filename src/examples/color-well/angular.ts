import { Component } from '@angular/core';
import { MkColorWellComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkColorWellComponent],
  template: `<mk-color-well label="Accent color" [(value)]="color" />`,
})
export class ExampleComponent {
  color = '#007AFF';
}
