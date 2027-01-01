import { Component } from '@angular/core';
import { Avatar, HoverCard, SlotDirective, TriggerDirective } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Avatar, HoverCard, SlotDirective, TriggerDirective],
  template: `
    <p>
      Reviewed by
      <mk-solid-hover-card>
        <a mkSolidTrigger href="/market/avatar/">Ada Lovelace</a>
        <ng-template mkSolidSlot="content">
          <div style="display: flex; gap: 12px">
            <mk-solid-avatar name="Ada Lovelace" />
            <div>
              <strong>Ada Lovelace</strong>
              <div>Mathematician, London. Wrote 38 reviews this year.</div>
            </div>
          </div>
        </ng-template>
      </mk-solid-hover-card>
    </p>
  `,
})
export class ExampleComponent {}
