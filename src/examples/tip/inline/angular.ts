import { Component, signal } from '@angular/core';
import { MkButtonComponent, MkSlotDirective, MkTipComponent, type MkTipAction } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent, MkSlotDirective, MkTipComponent],
  template: `
    @if (open()) {
      <div style="max-width: 280px">
        <mk-tip
          inline
          [open]="open()"
          (openChange)="open.set($event)"
          title="Pin frequent lists"
          description="Drag a list to the top of the sidebar to keep it in view."
          [actions]="actions"
        >
          <ng-template mkSlot="icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M10 2.5v3m0 9v3M2.5 10h3m9 0h3m-2.8-5.2-2.1 2.1M7.4 12.6l-2.1 2.1m0-9.9 2.1 2.1m5.2 5.2 2.1 2.1" />
            </svg>
          </ng-template>
        </mk-tip>
      </div>
    } @else {
      <mk-button variant="surface" (click)="open.set(true)">Show tip again</mk-button>
    }
  `,
})
export class ExampleComponent {
  readonly open = signal(true);
  readonly actions: MkTipAction[] = [
    { id: 'dismiss', label: 'Dismiss', onSelect: () => this.open.set(false) },
  ];
}
