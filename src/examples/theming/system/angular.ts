import { Component } from '@angular/core';
import { MonokProviderDirective } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MonokProviderDirective],
  template: `
    <div monokProvider preset="matte" mode="system">
      <ng-content />
    </div>
  `,
})
export class ExampleComponent {}
