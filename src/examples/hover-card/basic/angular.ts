import { Component } from '@angular/core';
import { MkAvatarComponent, MkHoverCardComponent, MkSlotDirective, MkTriggerDirective } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkAvatarComponent, MkHoverCardComponent, MkSlotDirective, MkTriggerDirective],
  template: `
    <p>
      Reviewed by
      <mk-hover-card>
        <a mkTrigger href="/components/avatar/">Ada Lovelace</a>
        <ng-template mkSlot="content">
          <div style="display: flex; gap: 12px">
            <mk-avatar name="Ada Lovelace" />
            <div>
              <strong>Ada Lovelace</strong>
              <div>Mathematician, London. Wrote 38 reviews this year.</div>
            </div>
          </div>
        </ng-template>
      </mk-hover-card>
    </p>
  `,
})
export class ExampleComponent {}
