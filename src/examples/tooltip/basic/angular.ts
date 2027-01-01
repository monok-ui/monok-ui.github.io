import { Component } from '@angular/core';
import { Button, TooltipDirective } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Button, TooltipDirective],
  template: `
    <mk-solid-button
      variant="surface"
      aria-label="Favorite"
      [mkSolidTooltip]="starred ? 'Remove from favorites' : 'Add to favorites'"
      (press)="starred = !starred"
    >
      {{ starred ? '★' : '☆' }}
    </mk-solid-button>
  `,
})
export class ExampleComponent {
  starred = false;
}
