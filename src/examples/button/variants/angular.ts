import { Component } from '@angular/core';
import { MkButtonComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent],
  template: `
    <div style="display: flex; flex-wrap: wrap; gap: 12px">
      <mk-button>Publish</mk-button>
      <mk-button variant="ink">Invite</mk-button>
      <mk-button variant="surface">Preview</mk-button>
      <mk-button variant="ghost">Discard</mk-button>
      <mk-button variant="danger">Delete</mk-button>
    </div>
  `,
})
export class ExampleComponent {}
