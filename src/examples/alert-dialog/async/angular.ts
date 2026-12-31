import { Component } from '@angular/core';
import {
  MkAlertDialogComponent,
  MkButtonComponent,
  MkToasterComponent,
  MkTriggerDirective,
  toast,
} from '@monok-ui/angular';

const leaveTeam = () => new Promise<void>((resolve) => setTimeout(resolve, 1500));

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkAlertDialogComponent, MkButtonComponent, MkToasterComponent, MkTriggerDirective],
  template: `
    <mk-alert-dialog
      title="Leave the design team?"
      description="You need a new invitation to come back."
      confirmLabel="Leave"
      [action]="leave"
      [onError]="report"
    >
      <mk-button mkTrigger variant="surface">Leave team</mk-button>
    </mk-alert-dialog>
    <mk-toaster />
  `,
})
export class ExampleComponent {
  readonly leave = async () => {
    await leaveTeam();
    toast('You left the team');
  };
  readonly report = () => toast.error('That did not work. Try again.');
}
