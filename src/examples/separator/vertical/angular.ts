import { Component } from '@angular/core';
import { MkSeparatorComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkSeparatorComponent],
  template: `
    <div style="display: flex; gap: 12px">
      <span>12 photos</span>
      <mk-separator orientation="vertical" />
      <span>3 videos</span>
    </div>
  `,
})
export class ExampleComponent {}
