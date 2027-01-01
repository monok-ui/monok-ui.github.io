import { Component } from '@angular/core';
import { MkAvatarComponent, MkButtonComponent, MkSkeletonComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkAvatarComponent, MkButtonComponent, MkSkeletonComponent],
  template: `
    <div style="display: grid; gap: 20px; justify-items: start; width: 280px">
      <div [attr.aria-busy]="loading" style="display: flex; align-items: center; gap: 12px; min-height: 48px">
        @if (loading) {
          <mk-skeleton shape="circle" [width]="40" [height]="40" />
          <mk-skeleton shape="text" [lines]="2" [width]="160" />
        } @else {
          <mk-avatar name="Ada Lovelace" />
          <span>Ada Lovelace joined the team.</span>
        }
      </div>
      <mk-button variant="surface" (press)="loading = !loading">
        {{ loading ? 'Finish loading' : 'Load again' }}
      </mk-button>
    </div>
  `,
})
export class ExampleComponent {
  loading = true;
}
