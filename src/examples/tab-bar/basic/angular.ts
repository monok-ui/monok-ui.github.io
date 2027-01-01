import { Component } from '@angular/core';
import { SlotDirective, TabBar, type TabBarItem } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [SlotDirective, TabBar],
  template: `
    <div style="display: grid; gap: 12px; width: min(100%, 320px)">
      <p style="margin: 0">Current tab: {{ tab }}</p>
      <mk-solid-tab-bar aria-label="App" [items]="items" [(value)]="tab">
        <ng-template mkSolidSlot="icon" let-item="item">
          @switch (item.value) {
            @case ('home') {
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
              </svg>
            }
            @case ('inbox') {
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            }
            @default {
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5" />
              </svg>
            }
          }
        </ng-template>
      </mk-solid-tab-bar>
    </div>
  `,
})
export class ExampleComponent {
  tab = 'home';
  readonly items: TabBarItem[] = [
    { value: 'home', label: 'Home', icon: true },
    { value: 'inbox', label: 'Inbox', badge: 3, icon: true },
    { value: 'account', label: 'Account', icon: true },
  ];
}
