import { Component } from '@angular/core';
import { MkAccordionComponent, MkSlotDirective } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkAccordionComponent, MkSlotDirective],
  template: `
    <mk-accordion [items]="items" [defaultValue]="['shipping']" [headingLevel]="2">
      <ng-template mkSlot="returns">Yes, for 30 days. <a href="/returns">Print a label</a></ng-template>
    </mk-accordion>
  `,
})
export class ExampleComponent {
  readonly items = [
    { value: 'shipping', title: 'When does my order arrive?', content: 'Within two working days.' },
    { value: 'returns', title: 'Can I send it back?' },
  ];
}
