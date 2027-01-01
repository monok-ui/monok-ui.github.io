import { Component } from '@angular/core';
import { Spinner } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Spinner],
  template: `
    <div style="display: flex; align-items: center; gap: 20px">
      <mk-solid-spinner size="sm" label="Loading comments" />
      <mk-solid-spinner label="Loading messages" />
      <mk-solid-spinner size="lg" label="Loading the map" />
    </div>
  `,
})
export class ExampleComponent {}
