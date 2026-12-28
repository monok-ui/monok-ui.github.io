import { Component } from '@angular/core';
import { MkEditMenuComponent, type MkEditMenuItem } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkEditMenuComponent],
  template: `
    <mk-edit-menu [items]="items">
      <p>Release notes for version two include shorter menus and cleaner contrast.</p>
    </mk-edit-menu>
  `,
})
export class ExampleComponent {
  readonly items: MkEditMenuItem[] = [
    { id: 'copy', label: 'Copy', onSelect: () => console.log('copy') },
    { id: 'highlight', label: 'Highlight', onSelect: () => console.log('highlight') },
    { id: 'comment', label: 'Comment', onSelect: () => console.log('comment') },
    { id: 'translate', label: 'Translate', onSelect: () => console.log('translate') },
  ];
}
