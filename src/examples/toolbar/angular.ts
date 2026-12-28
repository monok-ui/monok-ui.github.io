import { Component } from '@angular/core';
import { MkToolbarComponent, type MkToolbarEntry } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkToolbarComponent],
  template: `<mk-toolbar aria-label="Formatting" [items]="items" (select)="run($event)" />`,
})
export class ExampleComponent {
  readonly items: MkToolbarEntry[] = [
    [
      { id: 'bold', label: 'Bold', pressed: true },
      { id: 'italic', label: 'Italic', pressed: false },
    ],
    'spacer',
    [{ id: 'share', label: 'Share' }],
  ];

  run(id: string): void {
    console.log(id);
  }
}
