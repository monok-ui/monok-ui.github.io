import { Component } from '@angular/core';
import { MkMessageComponent, MkMessageListComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkMessageComponent, MkMessageListComponent],
  template: `
    <mk-message-list aria-label="Project chat">
      <mk-message from="other" author="Ada">Did the notes from Tuesday come through?</mk-message>
      <mk-message from="other" author="Ada" time="09:40">I added the revised schedule.</mk-message>
      <mk-message from="me" time="09:41" status="Read">Yes, reading them now.</mk-message>
    </mk-message-list>
  `,
})
export class ExampleComponent {}
