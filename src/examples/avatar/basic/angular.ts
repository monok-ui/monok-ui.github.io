import { Component } from '@angular/core';
import { MkAvatarComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkAvatarComponent],
  template: `
    <div style="display: flex; align-items: center; gap: 12px">
      <mk-avatar name="Ada Lovelace" size="sm" />
      <mk-avatar name="Grace Hopper" src="/avatar.svg" />
      <mk-avatar name="Alan Turing" size="lg" />
    </div>
  `,
})
export class ExampleComponent {}
