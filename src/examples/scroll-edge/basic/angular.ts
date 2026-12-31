import { Component } from '@angular/core';
import { MkScrollEdgeComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkScrollEdgeComponent],
  template: `
    <div
      role="region"
      aria-label="Notes"
      tabindex="0"
      style="display: flex; flex-direction: column; width: 100%; height: 180px; overflow-y: auto"
    >
      <div style="display: grid; gap: 12px; padding: 16px">
        @for (row of rows; track row) {
          <p style="margin: 0">{{ row }}</p>
        }
      </div>
      <mk-scroll-edge side="top" [size]="64" />
    </div>
  `,
})
export class ExampleComponent {
  readonly rows = Array.from({ length: 12 }, (_, index) => `Note ${index + 1}`);
}
