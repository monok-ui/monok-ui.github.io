import { Component, signal } from '@angular/core';
import { Switch } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Switch],
  template: `
    <mk-solid-switch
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
