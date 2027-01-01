import { Component } from '@angular/core';
import { Button } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Button],
  template: `
    <div style="display: flex; flex-wrap: wrap; gap: 12px">
      <mk-solid-button>Publish</mk-solid-button>
      <mk-solid-button variant="ink">Invite</mk-solid-button>
      <mk-solid-button variant="surface">Preview</mk-solid-button>
      <mk-solid-button variant="ghost">Discard</mk-solid-button>
      <mk-solid-button variant="danger">Delete</mk-solid-button>
    </div>
  `,
})
export class ExampleComponent {}
