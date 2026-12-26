import { Component, signal } from '@angular/core';
import { MkTextareaComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkTextareaComponent],
  template: `
    <mk-textarea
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
