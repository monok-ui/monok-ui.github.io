import { Component } from '@angular/core';
import { MkButtonComponent, MkSidebarComponent, type MkSidebarGroup } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkSidebarComponent, MkButtonComponent],
  template: `
    <mk-sidebar label="Mailboxes" [groups]="groups" [(value)]="page" [(open)]="open">
      <mk-button variant="surface" size="sm" (click)="open = !open">
        {{ open ? 'Hide menu' : 'Show menu' }}
      </mk-button>
    </mk-sidebar>
  `,
})
export class ExampleComponent {
  page = 'inbox';
  open = true;
  readonly groups: MkSidebarGroup[] = [
    {
      label: 'Mailboxes',
      collapsible: true,
      items: [
        { value: 'inbox', label: 'Inbox', badge: 4 },
        { value: 'drafts', label: 'Drafts' },
        { value: 'sent', label: 'Sent' },
      ],
    },
  ];
}
