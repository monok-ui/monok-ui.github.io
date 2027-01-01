import { Component, signal } from '@angular/core';
import { Select } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Select],
  template: `
    <mk-solid-select label="Role" [items]="roles" [value]="role()" (valueChange)="role.set($event)" />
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
