import { Component, signal } from '@angular/core';
import { PageControl } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [PageControl],
  template: `
    <div style="display: grid; gap: 12px; justify-items: center; width: 100%">
      <p style="margin: 0">Slide {{ page() + 1 }}: {{ slides[page()] }}</p>
      <mk-solid-page-control
        aria-label="Onboarding slides"
        [count]="slides.length"
        [page]="page()"
        (pageChange)="page.set($event)"
      />
    </div>
  `,
})
export class ExampleComponent {
  readonly page = signal(0);
  readonly slides = ['Welcome', 'Sync across devices', 'Keyboard shortcuts', 'Offline mode', 'Ready'];
}
