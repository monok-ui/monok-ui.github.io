import { Component, signal } from '@angular/core';
import { ColorWell } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [ColorWell],
  template: `
    <div style="display: flex; align-items: center; gap: 12px">
      <mk-solid-color-well label="Accent color" [value]="color()" (valueChange)="color.set($event)" />
      <span style="font-size: 13px">Accent: {{ color() }}</span>
    </div>
  `,
})
export class ExampleComponent {
  readonly color = signal('#007AFF');
}
