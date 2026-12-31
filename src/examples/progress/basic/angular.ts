import { Component, signal } from '@angular/core';
import { MkButtonComponent, MkProgressComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent, MkProgressComponent],
  template: `
    <div style="display: grid; gap: 20px; justify-items: start; width: 280px">
      <mk-progress
        label="Uploading"
        [value]="done()"
        [max]="8"
        [valueText]="done() + ' of 8 files'"
        style="width: 100%"
      />
      <mk-button variant="surface" (click)="done.set((done() + 1) % 9)">Next file</mk-button>
    </div>
  `,
})
export class ExampleComponent {
  readonly done = signal(3);
}
