import { Component, signal } from '@angular/core';
import { MkFileUploadComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkFileUploadComponent],
  template: `
    <mk-file-upload
      label="Attachments"
      [maxFiles]="5"
      (filesChange)="files.set($event)"
      [description]="files().length > 0 ? files().length + ' of 5 files' : 'Up to five files.'"
    />
  `,
})
export class ExampleComponent {
  readonly files = signal<File[]>([]);
}
