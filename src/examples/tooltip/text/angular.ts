import { Component } from '@angular/core';
import { TooltipDirective } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [TooltipDirective],
  template: `
    <p>
      Deployed
      <span tabindex="0" mkSolidTooltip="26 December 2026, 14:05 UTC" tooltipSide="bottom">20 minutes ago</span>
      by Dana.
    </p>
  `,
})
export class ExampleComponent {}
