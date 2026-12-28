import { Component } from '@angular/core';
import { MkScrollEdgeComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkScrollEdgeComponent],
  template: `
    <div role="region" aria-label="Notes" tabindex="0" style="display: flex; flex-direction: column; height: 180px; overflow-y: auto">
      @for (n of rows; track n) {
        <p>Note {{ n }}</p>
      }
      <mk-scroll-edge side="top" [size]="64" />
    </div>
  `,
})
export class ExampleComponent {
  readonly rows = Array.from({ length: 12 }, (_, index) => index + 1);
}
