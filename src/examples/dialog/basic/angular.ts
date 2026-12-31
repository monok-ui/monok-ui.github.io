import { Component, signal } from '@angular/core';
import {
  MkButtonComponent,
  MkDialogComponent,
  MkInputComponent,
  MkSelectComponent,
  MkSlotDirective,
  MkTriggerDirective,
} from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [
    MkButtonComponent,
    MkDialogComponent,
    MkInputComponent,
    MkSelectComponent,
    MkSlotDirective,
    MkTriggerDirective,
  ],
  template: `
    <div style="display: grid; gap: 16px; justify-items: center">
      <mk-dialog
        title="Invite a teammate"
        description="They get an email with a link to this project."
        (openChange)="$event && invited.set('')"
      >
        <mk-button mkTrigger>Invite</mk-button>
        <ng-template mkSlot="content" let-close="close">
          <form #form style="display: grid; gap: 16px" (submit)="$event.preventDefault(); invite(form); close()">
            <mk-input label="Email" name="email" type="email" required />
            <mk-select label="Access" name="access" [items]="roles" defaultValue="viewer" />
            <mk-button type="submit">Send invite</mk-button>
          </form>
        </ng-template>
      </mk-dialog>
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
