import { Component, signal } from '@angular/core';
import { Button, Dialog, Input, Select, SlotDirective, TriggerDirective } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [
    Button,
    Dialog,
    Input,
    Select,
    SlotDirective,
    TriggerDirective,
  ],
  template: `
    <div style="display: grid; gap: 16px; justify-items: center">
      <mk-solid-dialog
        title="Invite a teammate"
        description="They get an email with a link to this project."
        (openChange)="$event && invited.set('')"
      >
        <mk-solid-button mkSolidTrigger>Invite</mk-solid-button>
        <ng-template mkSolidSlot="content" let-close="close">
          <form #form style="display: grid; gap: 16px" (submit)="$event.preventDefault(); invite(form); close()">
            <mk-solid-input label="Email" name="email" type="email" required />
            <mk-solid-select label="Access" name="access" [items]="roles" defaultValue="viewer" />
            <mk-solid-button type="submit">Send invite</mk-solid-button>
          </form>
        </ng-template>
      </mk-solid-dialog>
      <span role="status">{{ invited() ? 'Invited ' + invited() : '' }}</span>
    </div>
  `,
})
export class ExampleComponent {
  readonly invited = signal('');
  readonly roles = [
    { value: 'viewer', label: 'Can view' },
    { value: 'editor', label: 'Can edit' },
  ];

  invite(form: HTMLFormElement): void {
    this.invited.set(String(new FormData(form).get('email')));
  }
}
