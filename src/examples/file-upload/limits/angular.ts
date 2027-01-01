import { Component } from '@angular/core';
import { FileUpload } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [FileUpload],
  template: `
    <mk-solid-file-upload
      label="Profile picture"
      [accept]="['.png', '.jpg']"
      [maxSize]="2_000_000"
      description="PNG or JPG, up to 2 MB."
    />
  `,
})
export class ExampleComponent {}
