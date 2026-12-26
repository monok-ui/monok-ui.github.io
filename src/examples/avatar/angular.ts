import { Component } from '@angular/core';
import { MkAvatarComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkAvatarComponent],
  template: `
    <mk-avatar name="Grace Hopper" src="/avatar.svg" />
  `,
})
export class ExampleComponent {}
