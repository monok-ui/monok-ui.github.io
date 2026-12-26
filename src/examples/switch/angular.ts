import { Component, signal } from '@angular/core';
import { MkSwitchComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkSwitchComponent],
  template: `
    <mk-switch
      label="Quiet hours"
      description="No alerts from 22:00 to 07:00"
      [checked]="on()"
      (checkedChange)="on.set($event)"
    />
  `,
})
export class ExampleComponent {
  readonly on = signal<boolean>(true);
}
