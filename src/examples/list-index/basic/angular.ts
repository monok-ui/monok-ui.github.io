import { Component, signal } from '@angular/core';
import { MkListIndexComponent, type MkListIndexItem } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkListIndexComponent],
  template: `
    <div style="display: flex; align-items: center; justify-content: space-between; width: 100%; height: 180px">
      <p style="margin: 0">Section: {{ active().toUpperCase() }}</p>
      <div style="display: flex; height: 160px">
        <mk-list-index
          aria-label="Contact sections"
          [items]="sections"
          [activeId]="active()"
          (select)="active.set($event)"
        />
      </div>
    </div>
  `,
})
export class ExampleComponent {
  readonly active = signal('a');
  readonly sections: MkListIndexItem[] = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].map((letter) => ({
    id: letter.toLowerCase(),
    label: letter,
  }));
}
