import { Component } from '@angular/core';
import { MkSpinnerComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkSpinnerComponent],
  template: `
    <div style="display: flex; align-items: center; gap: 20px">
      <mk-spinner size="sm" label="Loading comments" />
      <mk-spinner label="Loading messages" />
      <mk-spinner size="lg" label="Loading the map" />
    </div>
  `,
})
export class ExampleComponent {}
