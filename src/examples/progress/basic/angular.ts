import { Component, signal } from '@angular/core';
import { Button, Progress } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Button, Progress],
  template: `
    <div style="display: grid; gap: 20px; justify-items: start; width: 280px">
      <mk-solid-progress
        label="Uploading"
        [value]="done()"
        [max]="8"
        [valueText]="done() + ' of 8 files'"
        style="width: 100%"
      />
      <mk-solid-button variant="surface" (click)="done.set((done() + 1) % 9)">Next file</mk-solid-button>
    </div>
  `,
})
export class ExampleComponent {
  readonly done = signal(3);
}
