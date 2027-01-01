import { Component } from '@angular/core';
import { Pagination } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Pagination],
  template: `
    <mk-solid-pagination aria-label="Articles" [totalItems]="48" [getHref]="pageHref" />
  `,
})
export class ExampleComponent {
  readonly pageHref = (page: number) => `?page=${page}`;
}
