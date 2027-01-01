import { Component, signal } from '@angular/core';
import { PullToRefresh } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [PullToRefresh],
  template: `
    <mk-solid-pull-to-refresh [onRefresh]="refresh" style="width: 100%; height: 184px">
      <div style="display: grid; gap: 10px; padding: 16px">
        <p style="margin: 0">Refreshed {{ count() }} time(s)</p>
        <p style="margin: 0">Flight LH 1167 — On time</p>
        <p style="margin: 0">Train 204 — Platform 3</p>
        <p style="margin: 0">Bus 42 — Due in 6 min</p>
        <p style="margin: 0">Ferry B — Boarding</p>
      </div>
    </mk-solid-pull-to-refresh>
  `,
})
export class ExampleComponent {
  readonly count = signal(0);

  readonly refresh = async (): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    this.count.update((count) => count + 1);
  };
}
