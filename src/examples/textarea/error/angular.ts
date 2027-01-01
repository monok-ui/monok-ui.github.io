import { Component, signal } from '@angular/core';
import { Button, Textarea } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Button, Textarea],
  template: `
    <div style="display: grid; gap: 12px">
      <mk-solid-textarea
        label="Why are you leaving?"
        [value]="reason()"
        (valueChange)="reason.set($event); error.set('')"
        [error]="error()"
      />
      <div>
        <mk-solid-button (click)="error.set(reason() ? '' : 'Write a few words')">Send</mk-solid-button>
      </div>
    </div>
  `,
})
export class ExampleComponent {
  readonly reason = signal('');
  readonly error = signal('');
}
