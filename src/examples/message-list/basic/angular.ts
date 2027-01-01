import { Component, signal } from '@angular/core';
import { Avatar, Message, MessageBar, MessageList, SlotDirective } from '@monok-ui/sculpted-solid/angular';

interface Entry {
  id: number;
  from: 'me' | 'other';
  author?: string;
  text: string;
  time?: string;
  status?: string;
}

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Avatar, MessageBar, Message, MessageList, SlotDirective],
  template: `
    <div style="display: grid; gap: 10px; max-width: 280px; width: 100%">
      <mk-solid-message-list aria-label="Project chat" style="display: block; height: 280px">
        @for (entry of entries(); track entry.id) {
          <mk-solid-message [from]="entry.from" [author]="entry.author" [time]="entry.time" [status]="entry.status">
            @if (entry.from === 'other') {
              <ng-template mkSolidSlot="avatar"><mk-solid-avatar name="Ada" size="sm" /></ng-template>
            }
            {{ entry.text }}
          </mk-solid-message>
        }
      </mk-solid-message-list>
      <mk-solid-message-bar [value]="draft()" (valueChange)="draft.set($event)" (send)="send($event)" />
    </div>
  `,
})
export class ExampleComponent {
  readonly draft = signal('');
  readonly entries = signal<Entry[]>([
    { id: 1, from: 'other', author: 'Ada', text: "Did Tuesday's notes arrive?" },
    { id: 2, from: 'other', author: 'Ada', text: 'I updated the schedule.', time: '09:40' },
    { id: 3, from: 'me', text: 'Yes, reading them now.', time: '09:41', status: 'Read' },
  ]);

  send(text: string): void {
    this.entries.update((all) => [...all, { id: all.length + 1, from: 'me', text, status: 'Sent' }]);
    this.draft.set('');
  }
}
