import { Component } from '@angular/core';
import { Avatar, Button, Skeleton } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Avatar, Button, Skeleton],
  template: `
    <div style="display: grid; gap: 20px; justify-items: start; width: 280px">
      <div [attr.aria-busy]="loading" style="display: flex; align-items: center; gap: 12px; min-height: 48px">
        @if (loading) {
          <mk-solid-skeleton shape="circle" [width]="40" [height]="40" />
          <mk-solid-skeleton shape="text" [lines]="2" [width]="160" />
        } @else {
          <mk-solid-avatar name="Ada Lovelace" />
          <span>Ada Lovelace joined the team.</span>
        }
      </div>
      <mk-solid-button variant="surface" (press)="loading = !loading">
        {{ loading ? 'Finish loading' : 'Load again' }}
      </mk-solid-button>
    </div>
  `,
})
export class ExampleComponent {
  loading = true;
}
