import { Component, signal } from '@angular/core';
import { MkToggleGroupComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkToggleGroupComponent],
  template: `
    <mk-toggle-group label="View" required [items]="views" [value]="view()" (valueChange)="view.set($event)" />
  `,
})
export class ExampleComponent {
  readonly view = signal(['board']);
  readonly views = [
    { value: 'list', label: 'List' },
    { value: 'board', label: 'Board' },
  ];
}
