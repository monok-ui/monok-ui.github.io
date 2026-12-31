import { Component, signal } from '@angular/core';
import { MkEditMenuComponent, type MkEditMenuItem } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkEditMenuComponent],
  template: `
    <div style="display: grid; gap: 10px; max-width: 280px">
      <mk-edit-menu [items]="items">
        <p style="margin: 0; line-height: 1.5">
          Release notes for version two include shorter menus, faster wheels and cleaner contrast in dark mode.
        </p>
      </mk-edit-menu>
      <span style="font-size: 13px">{{ last() }}</span>
    </div>
  `,
})
export class ExampleComponent {
  readonly last = signal('Select some text above');
  readonly items: MkEditMenuItem[] = [
    { id: 'copy', label: 'Copy', onSelect: () => this.last.set('Copied') },
    { id: 'highlight', label: 'Highlight', onSelect: () => this.last.set('Highlighted') },
    { id: 'comment', label: 'Comment', onSelect: () => this.last.set('Comment added') },
    { id: 'translate', label: 'Translate', onSelect: () => this.last.set('Translated') },
  ];
}
