import { Component } from '@angular/core';
import { type SwipeActionRef, SwipeActions } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [SwipeActions],
  template: `
    <div role="list" aria-label="Messages">
      <div role="listitem">
        <mk-solid-swipe-actions [leading]="leading" [trailing]="trailing">
          <div style="padding: 14px 16px">Quarterly budget</div>
        </mk-solid-swipe-actions>
      </div>
    </div>
  `,
})
export class ExampleComponent {
  readonly leading: SwipeActionRef[] = [{ id: 'pin', label: 'Pin', onAction: () => console.log('Pinned') }];
  readonly trailing: SwipeActionRef[] = [
    { id: 'archive', label: 'Archive', onAction: () => console.log('Archived') },
    { id: 'delete', label: 'Delete', destructive: true, onAction: () => console.log('Deleted') },
  ];
}
