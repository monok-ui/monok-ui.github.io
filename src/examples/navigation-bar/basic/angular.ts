import { Component, signal } from '@angular/core';
import {
  MkBackButtonComponent,
  MkButtonComponent,
  MkNavigationBarComponent,
  MkSlotDirective,
} from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkNavigationBarComponent, MkBackButtonComponent, MkButtonComponent, MkSlotDirective],
  template: `
    <div style="height: 220px; overflow-y: auto; width: 100%">
      <mk-navigation-bar title="Inbox" subtitle="3 unread" largeTitle>
        <ng-template mkSlot="leading">
          <mk-back-button label="Mailboxes" (click)="status.set('Went back to Mailboxes')" />
        </ng-template>
        <ng-template mkSlot="trailing">
          <mk-button variant="ghost" size="sm" (press)="status.set('Opened Edit mode')">Edit</mk-button>
        </ng-template>
      </mk-navigation-bar>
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
