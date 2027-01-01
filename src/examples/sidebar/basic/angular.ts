import { Component } from '@angular/core';
import { Button, Sidebar, type SidebarGroup } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Sidebar, Button],
  template: `
    <mk-solid-sidebar label="Mailboxes" [groups]="groups" [(value)]="page" [(open)]="open">
      <mk-solid-button variant="surface" size="sm" (click)="open = !open">
        {{ open ? 'Hide menu' : 'Show menu' }}
      </mk-solid-button>
    </mk-solid-sidebar>
  `,
})
export class ExampleComponent {
  page = 'inbox';
  open = true;
  readonly groups: SidebarGroup[] = [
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
