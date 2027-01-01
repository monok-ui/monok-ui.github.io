import { Component } from '@angular/core';
import { Separator } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Separator],
  template: `
    <div style="display: flex; gap: 12px">
      <span>12 photos</span>
      <mk-solid-separator orientation="vertical" />
      <span>3 videos</span>
    </div>
  `,
})
export class ExampleComponent {}
