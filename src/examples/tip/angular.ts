import { Component } from '@angular/core';
import { MkButtonComponent, MkTipComponent, MkTriggerDirective, type MkTipAction } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent, MkTipComponent, MkTriggerDirective],
  template: `
    <mk-tip
      [(open)]="open"
      title="Filter with one key"
      description="Press slash anywhere on the page to jump to the search field."
      [actions]="actions"
    >
      <mk-button mkTrigger variant="surface">Quick filter</mk-button>
    </mk-tip>
  `,
})
export class ExampleComponent {
  open = false;
  readonly actions: MkTipAction[] = [
    { id: 'got-it', label: 'Got it', onSelect: () => (this.open = false) },
  ];
}
