import { Component } from '@angular/core';
import { MkButtonComponent, MkTooltipDirective } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent, MkTooltipDirective],
  template: `
    <mk-button
      variant="surface"
      aria-label="Favorite"
      [mkTooltip]="starred ? 'Remove from favorites' : 'Add to favorites'"
      (press)="starred = !starred"
    >
      {{ starred ? '★' : '☆' }}
    </mk-button>
  `,
})
export class ExampleComponent {
  starred = false;
}
