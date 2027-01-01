import { Component, signal } from '@angular/core';
import { Textarea } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Textarea],
  template: `
    <mk-solid-textarea
      label="Delivery note"
      description="The driver sees this."
      [maxLength]="120"
      [value]="note()"
      (valueChange)="note.set($event)"
    />
  `,
})
export class ExampleComponent {
  readonly note = signal('');
}
