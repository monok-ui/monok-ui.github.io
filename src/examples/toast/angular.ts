import { Component } from '@angular/core';
import { MkButtonComponent, MkToasterComponent, toast } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent, MkToasterComponent],
  template: `
    <mk-button (click)="archive()">Archive message</mk-button>
    <mk-toaster />
  `,
})
export class ExampleComponent {
  archive(): void {
    toast('Message archived', {
      action: { label: 'Undo', onClick: () => toast.success('Message restored') },
    });
  }
}
