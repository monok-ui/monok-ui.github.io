import { Component, signal } from '@angular/core';
import { Fab, type FabItem, SlotDirective } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Fab, SlotDirective],
  template: `
    <div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-end; min-height: 150px">
      <mk-solid-fab label="New draft" extended [position]="null" (press)="last.set('New draft')" />
      <mk-solid-fab label="Create" [position]="null" [items]="items">
        <ng-template mkSolidSlot="item-icon" let-item="item">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            @if (item.id === 'note') {
              <path d="M4 2.5h6l2.5 2.5v8.5H4z" />
              <path d="M10 2.5V5h2.5" />
            } @else {
              <rect x="2" y="3" width="12" height="10" rx="2" />
              <circle cx="5.5" cy="6.5" r="1" />
              <path d="m2.5 11.5 3.5-3 2.5 2 2-1.5 3 2.5" />
            }
          </svg>
        </ng-template>
      </mk-solid-fab>
      <span style="font-size: 13px">Last action: {{ last() }}</span>
    </div>
  `,
})
export class ExampleComponent {
  readonly last = signal('None yet');
  readonly items: FabItem[] = [
    { id: 'note', label: 'Note', icon: true, onSelect: () => this.last.set('Note') },
    { id: 'photo', label: 'Photo', icon: true, onSelect: () => this.last.set('Photo') },
  ];
}
