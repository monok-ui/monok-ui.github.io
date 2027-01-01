import { Component, signal } from '@angular/core';
import { BackButton, Button, NavigationBar, SlotDirective } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [NavigationBar, BackButton, Button, SlotDirective],
  template: `
    <div style="height: 220px; overflow-y: auto; width: 100%">
      <mk-solid-navigation-bar title="Inbox" subtitle="3 unread" largeTitle>
        <ng-template mkSolidSlot="leading">
          <mk-solid-back-button label="Mailboxes" (click)="status.set('Went back to Mailboxes')" />
        </ng-template>
        <ng-template mkSolidSlot="trailing">
          <mk-solid-button variant="ghost" size="sm" (press)="status.set('Opened Edit mode')">Edit</mk-solid-button>
        </ng-template>
      </mk-solid-navigation-bar>
      <div style="display: grid; gap: 12px; padding: 16px">
        <p style="margin: 0">{{ status() }}</p>
        <p style="margin: 0">Quarterly budget review</p>
        <p style="margin: 0">Flight confirmation to Lisbon</p>
        <p style="margin: 0">Design review notes</p>
        <p style="margin: 0">Invoice 2048 paid</p>
        <p style="margin: 0">Team lunch on Friday</p>
      </div>
    </div>
  `,
})
export class ExampleComponent {
  readonly status = signal('Scroll to collapse the title');
}
