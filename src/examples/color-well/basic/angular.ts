import { Component, signal } from '@angular/core';
import { MkColorWellComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkColorWellComponent],
  template: `
    <div style="display: flex; align-items: center; gap: 12px">
      <mk-color-well label="Accent color" [value]="color()" (valueChange)="color.set($event)" />
      <span style="font-size: 13px">Accent: {{ color() }}</span>
    </div>
  `,
})
export class ExampleComponent {
  readonly color = signal('#007AFF');
}
