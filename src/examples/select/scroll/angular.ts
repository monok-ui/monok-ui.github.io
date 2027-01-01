import { Component } from '@angular/core';
import { Select } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Select],
  template: `
    <div
      tabindex="0"
      role="region"
      aria-label="Scrolling panel"
      style="height: 130px; overflow: auto; padding: 16px; border: 1px dashed gray"
    >
      <mk-solid-select label="Time zone" [items]="zones" />
      <p style="height: 160px; margin-top: 16px">Scroll this panel while the list is open.</p>
    </div>
  `,
})
export class ExampleComponent {
  readonly zones = ['Auckland', 'Berlin', 'Chicago', 'Dubai', 'Lima', 'Lagos', 'Oslo', 'Seoul', 'Tokyo'].map(
    (city) => ({ value: city.toLowerCase(), label: city })
  );
}
