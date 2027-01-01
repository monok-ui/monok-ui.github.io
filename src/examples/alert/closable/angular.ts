import { Component, signal } from '@angular/core';
import { Alert, Button } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Alert, Button],
  template: `
    @if (open()) {
      <mk-solid-alert title="Import finished" tone="success" closable (close)="open.set(false)">
        All 248 contacts are in your list.
      </mk-solid-alert>
    } @else {
      <mk-solid-button variant="surface" (click)="open.set(true)">Show the message again</mk-solid-button>
    }
  `,
})
export class ExampleComponent {
  readonly open = signal(true);
}
