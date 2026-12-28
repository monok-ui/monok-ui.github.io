import { Component } from '@angular/core';
import { MkAlertDialogComponent, MkButtonComponent, MkTriggerDirective } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkAlertDialogComponent, MkButtonComponent, MkTriggerDirective],
  template: `
    <mk-alert-dialog
      title="Delete this project?"
      description="Its 14 files go too. This cannot be undone."
      confirmLabel="Delete"
      destructive
      [action]="remove"
    >
      <mk-button mkTrigger variant="surface">Delete project</mk-button>
    </mk-alert-dialog>
  `,
})
export class ExampleComponent {
  readonly remove = async () => {
    await fetch('/api/projects/14', { method: 'DELETE' });
  };
}
