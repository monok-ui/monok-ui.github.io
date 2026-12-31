import { Component } from '@angular/core';
import { MkFileUploadComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkFileUploadComponent],
  template: `
    <mk-file-upload
      label="Profile picture"
      [accept]="['.png', '.jpg']"
      [maxSize]="2_000_000"
      description="PNG or JPG, up to 2 MB."
    />
  `,
})
export class ExampleComponent {}
