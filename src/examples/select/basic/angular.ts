import { Component, signal } from '@angular/core';
import { MkSelectComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkSelectComponent],
  template: `
    <mk-select label="Role" [items]="roles" [value]="role()" (valueChange)="role.set($event)" />
  `,
})
export class ExampleComponent {
  readonly role = signal('editor');
  readonly roles = [
    { value: 'viewer', label: 'Viewer' },
    { value: 'editor', label: 'Editor' },
    { value: 'admin', label: 'Admin' },
  ];
}
