import { Component } from '@angular/core';
import { MkGlowTileComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkGlowTileComponent],
  template: `
    <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 16px">
      @for (item of rooms; track item.label) {
        <mk-glow-tile [label]="item.label" [glow]="item.glow" [pressed]="room === item.label" (press)="room = item.label">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path [attr.d]="item.path" />
          </svg>
        </mk-glow-tile>
      }
    </div>
  `,
})
export class ExampleComponent {
  readonly rooms = [
    { label: 'Record', glow: '#1e9be0', path: 'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3ZM6 11a6 6 0 0 0 12 0M12 17v4' },
    { label: 'Library', glow: '#7a5cf0', path: 'M4 4h6v6H4ZM14 4h6v6h-6ZM4 14h6v6H4ZM14 14h6v6h-6Z' },
    { label: 'Listen', glow: '#e0486e', path: 'M3 10v4M7.5 7v10M12 4v16M16.5 7v10M21 10v4' },
    { label: 'History', glow: '#e08c28', path: 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18ZM12 7v5l3 2' },
    { label: 'Mixer', glow: '#26b492', path: 'M3 6h10M17 6h4M15 4v4M3 12h4M11 12h10M9 10v4M3 18h10M17 18h4M15 16v4' },
  ];
  room = 'Listen';
}
