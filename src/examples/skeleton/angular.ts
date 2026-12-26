import { Component } from '@angular/core';
import { MkSkeletonComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkSkeletonComponent],
  template: `
    <div aria-busy="true">
      <mk-skeleton shape="circle" [width]="40" [height]="40" />
      <mk-skeleton shape="text" [lines]="2" />
    </div>
  `,
})
export class ExampleComponent {}
