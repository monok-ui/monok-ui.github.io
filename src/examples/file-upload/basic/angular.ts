import { Component, signal } from '@angular/core';
import { FileUpload } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [FileUpload],
  template: `
    <mk-solid-file-upload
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
