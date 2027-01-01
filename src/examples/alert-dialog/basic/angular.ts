import { Component, signal } from '@angular/core';
import { AlertDialog, Button, TriggerDirective } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [AlertDialog, Button, TriggerDirective],
  template: `
    <mk-solid-alert-dialog
      title="Delete this project?"
      description="Its 14 files go too. This cannot be undone."
      confirmLabel="Delete"
      destructive
      (confirm)="deleted.set(true)"
    >
      <mk-solid-button mkSolidTrigger variant="surface" [disabled]="deleted()">
        {{ deleted() ? 'Project deleted' : 'Delete project' }}
      </mk-solid-button>
    </mk-solid-alert-dialog>
  `,
})
export class ExampleComponent {
  readonly deleted = signal(false);
}
