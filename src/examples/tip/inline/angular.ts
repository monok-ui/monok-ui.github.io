import { Component, signal } from '@angular/core';
import { Button, SlotDirective, Tip, type TipAction } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Button, SlotDirective, Tip],
  template: `
    @if (open()) {
      <div style="max-width: 280px">
        <mk-solid-tip
          inline
          [open]="open()"
          (openChange)="open.set($event)"
          title="Pin frequent lists"
          description="Drag a list to the top of the sidebar to keep it in view."
          [actions]="actions"
        >
          <ng-template mkSolidSlot="icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M10 2.5v3m0 9v3M2.5 10h3m9 0h3m-2.8-5.2-2.1 2.1M7.4 12.6l-2.1 2.1m0-9.9 2.1 2.1m5.2 5.2 2.1 2.1" />
            </svg>
          </ng-template>
        </mk-solid-tip>
      </div>
    } @else {
      <mk-solid-button variant="surface" (click)="open.set(true)">Show tip again</mk-solid-button>
    }
  `,
})
export class ExampleComponent {
  readonly open = signal(true);
  readonly actions: TipAction[] = [
    { id: 'dismiss', label: 'Dismiss', onSelect: () => this.open.set(false) },
  ];
}
