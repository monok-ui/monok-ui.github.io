import { Component } from '@angular/core';
import { MkTooltipDirective } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkTooltipDirective],
  template: `
    <p>
      Deployed
      <span tabindex="0" mkTooltip="26 December 2026, 14:05 UTC" tooltipSide="bottom">20 minutes ago</span>
      by Dana.
    </p>
  `,
})
export class ExampleComponent {}
