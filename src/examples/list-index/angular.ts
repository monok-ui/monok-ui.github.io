import { Component } from '@angular/core';
import { MkListIndexComponent, type MkListIndexItem } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkListIndexComponent],
  template: `
    <mk-list-index aria-label="Contact sections" [items]="items" [activeId]="active" (select)="active = $event" />
  `,
})
export class ExampleComponent {
  active = 'a';
  readonly items: MkListIndexItem[] = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].map((letter) => ({
    id: letter.toLowerCase(),
    label: letter,
  }));
}
