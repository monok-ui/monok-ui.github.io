import { Component } from '@angular/core';
import { MkButtonComponent, MkNotificationComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent, MkNotificationComponent],
  template: `
    <mk-button variant="surface" (click)="open = true">Show notification</mk-button>
    <mk-notification
      [(open)]="open"
      title="Dana"
      time="now"
      description="The draft looks ready to send."
      (press)="open = false"
    />
  `,
})
export class ExampleComponent {
  open = false;
}
