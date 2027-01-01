import { Component } from '@angular/core';
import { Toolbar, type ToolbarEntry } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Toolbar],
  template: `<mk-solid-toolbar aria-label="Formatting" [items]="items" (select)="run($event)" />`,
})
export class ExampleComponent {
  private pressed = ['bold'];
  items = this.build();

  run(id: string): void {
    if (id === 'share') return;
    this.pressed = this.pressed.includes(id) ? this.pressed.filter((it) => it !== id) : [...this.pressed, id];
    this.items = this.build();
  }

  private build(): ToolbarEntry[] {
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
