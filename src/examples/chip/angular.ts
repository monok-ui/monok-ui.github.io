import { Component } from '@angular/core';
import { MkChipComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkChipComponent],
  template: `
    @if (shown) {
      <mk-chip
        label="Design"
        [selected]="selected"
        (selectedChange)="selected = $event"
        (remove)="shown = false"
      >
        Design
      </mk-chip>
    }
  `,
})
export class ExampleComponent {
  selected = true;
  shown = true;
}
