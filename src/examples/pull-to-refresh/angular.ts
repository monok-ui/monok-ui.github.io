import { Component } from '@angular/core';
import { MkPullToRefreshComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkPullToRefreshComponent],
  template: `
    <mk-pull-to-refresh [onRefresh]="refresh" style="height: 160px">
      <p>Refreshed {{ count }} time(s)</p>
    </mk-pull-to-refresh>
  `,
})
export class ExampleComponent {
  count = 0;

  readonly refresh = async (): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    this.count += 1;
  };
}
