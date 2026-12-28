import { Component } from '@angular/core';
import { MkToolbarComponent, type MkToolbarEntry } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkToolbarComponent],
  template: `<mk-toolbar aria-label="Formatting" [items]="items" (select)="run($event)" />`,
})
export class ExampleComponent {
  private pressed = ['bold'];
  items = this.build();

  run(id: string): void {
    if (id === 'share') return;
    this.pressed = this.pressed.includes(id) ? this.pressed.filter((it) => it !== id) : [...this.pressed, id];
    this.items = this.build();
  }

  private build(): MkToolbarEntry[] {
    return [
      [
        { id: 'bold', label: 'Bold', pressed: this.pressed.includes('bold') },
        { id: 'italic', label: 'Italic', pressed: this.pressed.includes('italic') },
      ],
      'spacer',
      [{ id: 'share', label: 'Share' }],
    ];
  }
}
