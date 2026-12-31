import { Component } from '@angular/core';
import { MkButtonComponent, MkEmptyStateComponent, MkSlotDirective } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent, MkEmptyStateComponent, MkSlotDirective],
  template: `
    <mk-empty-state
      title="No projects yet"
      description="Projects keep the files and people of one job together."
      [headingLevel]="2"
    >
      <ng-template mkSlot="icon">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
          <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </svg>
      </ng-template>
      <ng-template mkSlot="action"><mk-button>New project</mk-button></ng-template>
    </mk-empty-state>
  `,
})
export class ExampleComponent {}
