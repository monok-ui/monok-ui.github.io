import { Component } from '@angular/core';
import { MkAccordionComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkAccordionComponent],
  template: `
    <mk-accordion [headingLevel]="2" [defaultValue]="['shipping']" [items]="items" />
  `,
})
export class ExampleComponent {
  readonly items = [
    { value: 'shipping', title: 'When does my order arrive?', content: 'Within two working days.' },
    { value: 'returns', title: 'Can I send it back?', content: 'Yes, for 30 days. The label is in the box.' },
    { value: 'warranty', title: 'How long is the warranty?', content: 'Two years, from the day it arrives.' },
  ];
}
