import { Component } from '@angular/core';
import { AlertDialog, Button, toast, Toaster, TriggerDirective } from '@monok-ui/sculpted-solid/angular';

const leaveTeam = () => new Promise<void>((resolve) => setTimeout(resolve, 1500));

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [AlertDialog, Button, Toaster, TriggerDirective],
  template: `
    <mk-solid-alert-dialog
      title="Leave the design team?"
      description="You need a new invitation to come back."
      confirmLabel="Leave"
      [action]="leave"
      [onError]="report"
    >
      <mk-solid-button mkSolidTrigger variant="surface">Leave team</mk-solid-button>
    </mk-solid-alert-dialog>
    <mk-solid-toaster />
  `,
})
export class ExampleComponent {
  readonly leave = async () => {
    await leaveTeam();
    toast('You left the team');
  };
  readonly report = () => toast.error('That did not work. Try again.');
}
