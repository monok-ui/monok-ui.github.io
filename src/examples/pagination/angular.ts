import { Component, signal } from '@angular/core';
import { MkPaginationComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkPaginationComponent],
  template: `
    <mk-pagination [totalItems]="236" [pageSize]="20" [page]="page()" (pageChange)="page.set($event)" />
  `,
})
export class ExampleComponent {
  readonly page = signal(2);
}
