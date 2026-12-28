import { Component } from '@angular/core';
import { MkMessageBarComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkMessageBarComponent],
  template: `<mk-message-bar placeholder="Write a message" (send)="send($event)" />`,
})
export class ExampleComponent {
  send(text: string): void {
    console.log(text);
  }
}
