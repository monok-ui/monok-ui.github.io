import { Component } from '@angular/core';
import { Avatar } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Avatar],
  template: `
    <div style="display: flex; align-items: center; gap: 12px">
      <mk-solid-avatar name="Ada Lovelace" size="sm" />
      <mk-solid-avatar name="Grace Hopper" src="/avatar.svg" />
      <mk-solid-avatar name="Alan Turing" size="lg" />
    </div>
  `,
})
export class ExampleComponent {}
