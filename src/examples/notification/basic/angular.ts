import { Component, signal } from '@angular/core';
import { MkButtonComponent, MkNotificationComponent, MkSlotDirective } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent, MkNotificationComponent, MkSlotDirective],
  template: `
    <mk-button variant="surface" (click)="open.set(true)">Show notification</mk-button>
    <mk-notification
      [open]="open()"
      (openChange)="open.set($event)"
      title="Dana"
      time="now"
      description="The draft looks ready to send."
      [durationMs]="4000"
      (press)="open.set(false)"
    >
      <ng-template mkSlot="icon">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="2" y="3.5" width="14" height="11" rx="2" />
          <path d="m2.5 4.5 6.5 5 6.5-5" />
        </svg>
      </ng-template>
    </mk-notification>
  `,
})
export class ExampleComponent {
  readonly open = signal(false);
}
