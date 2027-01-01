import { Component, signal } from '@angular/core';
import { ToggleGroup } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [ToggleGroup],
  template: `
    <mk-solid-toggle-group label="View" required [items]="views" [value]="view()" (valueChange)="view.set($event)" />
  `,
})
export class ExampleComponent {
  readonly view = signal(['board']);
  readonly views = [
    { value: 'list', label: 'List' },
    { value: 'board', label: 'Board' },
  ];
}
