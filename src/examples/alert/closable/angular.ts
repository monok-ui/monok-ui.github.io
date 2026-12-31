import { Component, signal } from '@angular/core';
import { MkAlertComponent, MkButtonComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkAlertComponent, MkButtonComponent],
  template: `
    @if (open()) {
      <mk-alert title="Import finished" tone="success" closable (close)="open.set(false)">
        All 248 contacts are in your list.
      </mk-alert>
    } @else {
      <mk-button variant="surface" (click)="open.set(true)">Show the message again</mk-button>
    }
  `,
})
export class ExampleComponent {
  readonly open = signal(true);
}
