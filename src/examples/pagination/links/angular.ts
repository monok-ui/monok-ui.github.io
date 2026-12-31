import { Component } from '@angular/core';
import { MkPaginationComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkPaginationComponent],
  template: `
    <mk-pagination aria-label="Articles" [totalItems]="48" [getHref]="pageHref" />
  `,
})
export class ExampleComponent {
  readonly pageHref = (page: number) => `?page=${page}`;
}
