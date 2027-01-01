import { Component } from '@angular/core';
import { Select, SlotDirective } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Select, SlotDirective],
  template: `
    <mk-solid-select label="Status" [items]="statuses" defaultValue="online">
      <ng-template mkSolidSlot="icon" let-item="item">
        <span
          aria-hidden="true"
          style="width: 10px; height: 10px; border-radius: 10px"
          [style.background]="item.color"
        ></span>
      </ng-template>
    </mk-solid-select>
  `,
})
export class ExampleComponent {
  readonly statuses = [
    { value: 'online', label: 'Online', color: '#24b45a', description: 'Everyone can reach you' },
    { value: 'busy', label: 'Busy', color: '#d97706', description: 'Only mentions get through' },
    { value: 'away', label: 'Away', color: '#868d9b', description: 'Replies may take a while' },
  ];
}
