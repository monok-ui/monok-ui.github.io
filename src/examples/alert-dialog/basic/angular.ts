import { Component, signal } from '@angular/core';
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
      (confirm)="deleted.set(true)"
    >
      <mk-button mkTrigger variant="surface" [disabled]="deleted()">
        {{ deleted() ? 'Project deleted' : 'Delete project' }}
      </mk-button>
    </mk-alert-dialog>
  `,
})
export class ExampleComponent {
  readonly deleted = signal(false);
}
