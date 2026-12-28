import { Component } from '@angular/core';
import { MkSwipeActionsComponent, type SwipeActionRef } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkSwipeActionsComponent],
  template: `
    <div role="list" aria-label="Messages">
      <div role="listitem">
        <mk-swipe-actions [leading]="leading" [trailing]="trailing">
          <div style="padding: 14px 16px">Quarterly budget</div>
        </mk-swipe-actions>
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
