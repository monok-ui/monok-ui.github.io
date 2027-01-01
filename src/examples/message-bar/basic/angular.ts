import { Component, signal } from '@angular/core';
import { MessageBar } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MessageBar],
  template: `
    <div style="display: grid; gap: 10px; max-width: 280px; width: 100%">
      <mk-solid-message-bar placeholder="Write a message" (send)="lastSent.set($event)" />
      <span style="font-size: 13px">Last sent: {{ lastSent() }}</span>
    </div>
  `,
})
export class ExampleComponent {
  readonly lastSent = signal('Nothing sent yet');
}
