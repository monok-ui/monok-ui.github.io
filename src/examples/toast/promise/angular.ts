import { Component } from '@angular/core';
import { Button, toast } from '@monok-ui/sculpted-solid/angular';

function upload(): Promise<{ files: number }> {
  return new Promise((resolve) => setTimeout(() => resolve({ files: 3 }), 1500));
}

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Button],
  template: `
    <mk-solid-button variant="surface" (click)="start()">Upload files</mk-solid-button>
  `,
})
export class ExampleComponent {
  start(): void {
    void toast.promise(upload(), {
      loading: 'Uploading',
      success: (result) => `${result.files} files uploaded`,
      error: 'Upload failed',
    });
  }
}
