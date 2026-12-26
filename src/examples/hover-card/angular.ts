import { Component } from '@angular/core';
import { MkHoverCardComponent, MkSlotDirective, MkTriggerDirective } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkHoverCardComponent, MkSlotDirective, MkTriggerDirective],
  template: `
    <mk-hover-card>
      <a mkTrigger href="/people/ada">Ada Lovelace</a>
      <ng-template mkSlot="content">Mathematician, London. Wrote 38 reviews this year.</ng-template>
    </mk-hover-card>
  `,
})
export class ExampleComponent {}
