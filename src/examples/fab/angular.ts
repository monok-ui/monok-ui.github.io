import { Component } from '@angular/core';
import { MkFabComponent, type MkFabItem } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkFabComponent],
  template: `<mk-fab label="Create" [items]="items" />`,
})
export class ExampleComponent {
  readonly items: MkFabItem[] = [
    { id: 'note', label: 'Note', onSelect: () => console.log('note') },
    { id: 'photo', label: 'Photo', onSelect: () => console.log('photo') },
  ];
}
