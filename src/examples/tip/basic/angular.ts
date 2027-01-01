import { Component } from '@angular/core';
import {
  MkButtonComponent,
  MkSlotDirective,
  MkTipComponent,
  MkTriggerDirective,
  type MkTipAction,
} from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent, MkSlotDirective, MkTipComponent, MkTriggerDirective],
  template: `
    <mk-tip
      [(open)]="open"
      title="Filter with one key"
      description="Press slash anywhere on the page to jump to the search field."
      [actions]="actions"
    >
      <mk-button mkTrigger variant="surface">Quick filter</mk-button>
      <ng-template mkSlot="icon">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M11 2 4 11h5l-1 7 8-9h-5z" />
        </svg>
      </ng-template>
    </mk-tip>
  `,
})
export class ExampleComponent {
  open = false;
  readonly actions: MkTipAction[] = [
    { id: 'got-it', label: 'Got it', onSelect: () => (this.open = false) },
  ];
}
