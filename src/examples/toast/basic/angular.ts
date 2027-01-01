import { Component } from '@angular/core';
import { Button, toast, Toaster } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Button, Toaster],
  template: `
    <mk-solid-button (click)="archive()">Archive message</mk-solid-button>
    <mk-solid-toaster />
  `,
})
export class ExampleComponent {
  archive(): void {
    toast('Message archived', {
      action: { label: 'Undo', onClick: () => toast.success('Message restored') },
    });
  }
}
