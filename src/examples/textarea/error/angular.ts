import { Component, signal } from '@angular/core';
import { MkButtonComponent, MkTextareaComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent, MkTextareaComponent],
  template: `
    <div style="display: grid; gap: 12px">
      <mk-textarea
        label="Why are you leaving?"
        [value]="reason()"
        (valueChange)="reason.set($event); error.set('')"
        [error]="error()"
      />
      <div>
        <mk-button (click)="error.set(reason() ? '' : 'Write a few words')">Send</mk-button>
      </div>
    </div>
  `,
})
export class ExampleComponent {
  readonly reason = signal('');
  readonly error = signal('');
}
