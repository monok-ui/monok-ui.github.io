import { Component } from '@angular/core';
import { MkButtonComponent, MkEmptyStateComponent, MkSlotDirective } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent, MkEmptyStateComponent, MkSlotDirective],
  template: `
    <mk-empty-state title="No projects yet" description="Projects keep the files and people of one job together." [headingLevel]="2">
      <ng-template mkSlot="action"><mk-button>New project</mk-button></ng-template>
    </mk-empty-state>
  `,
})
export class ExampleComponent {}
