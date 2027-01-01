import { Component } from '@angular/core';
import { Button, SlotDirective, Tip, type TipAction, TriggerDirective } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Button, SlotDirective, Tip, TriggerDirective],
  template: `
    <mk-solid-tip
      [(open)]="open"
      title="Filter with one key"
      description="Press slash anywhere on the page to jump to the search field."
      [actions]="actions"
    >
      <mk-solid-button mkSolidTrigger variant="surface">Quick filter</mk-solid-button>
      <ng-template mkSolidSlot="icon">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M11 2 4 11h5l-1 7 8-9h-5z" />
        </svg>
      </ng-template>
    </mk-solid-tip>
  `,
})
export class ExampleComponent {
  open = false;
  readonly actions: TipAction[] = [
    { id: 'got-it', label: 'Got it', onSelect: () => (this.open = false) },
  ];
}
