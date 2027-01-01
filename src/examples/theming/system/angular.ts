import { Component } from '@angular/core';
import { Theme } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Theme],
  template: `
    <mk-solid-theme preset="matte" mode="system">
      <ng-content />
    </mk-solid-theme>
  `,
})
export class ExampleComponent {}
