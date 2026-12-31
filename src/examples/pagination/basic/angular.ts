import { Component, computed, signal } from '@angular/core';
import { MkPaginationComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkPaginationComponent],
  template: `
    <div style="display: grid; gap: 16px; justify-items: center">
      <span>Orders {{ (page() - 1) * 20 + 1 }} to {{ last() }} of 236</span>
      <mk-pagination [totalItems]="236" [pageSize]="20" [page]="page()" (pageChange)="page.set($event)" />
    </div>
  `,
})
export class ExampleComponent {
  readonly page = signal(2);
  readonly last = computed(() => Math.min(this.page() * 20, 236));
}
