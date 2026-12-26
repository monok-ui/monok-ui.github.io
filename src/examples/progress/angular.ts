import { Component } from '@angular/core';
import { MkProgressComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkProgressComponent],
  template: `
    <mk-progress label="Uploading" [value]="3" [max]="8" valueText="3 of 8 files" />
  `,
})
export class ExampleComponent {}
