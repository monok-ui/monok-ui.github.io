import { Component } from '@angular/core';
import { Button, EmptyState, SlotDirective } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Button, EmptyState, SlotDirective],
  template: `
    <mk-solid-empty-state
      title="No projects yet"
      description="Projects keep the files and people of one job together."
      [headingLevel]="2"
    >
      <ng-template mkSolidSlot="icon">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
          <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </svg>
      </ng-template>
      <ng-template mkSolidSlot="action"><mk-solid-button>New project</mk-solid-button></ng-template>
    </mk-solid-empty-state>
  `,
})
export class ExampleComponent {}
