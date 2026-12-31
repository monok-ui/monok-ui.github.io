import { Component, computed, signal } from '@angular/core';
import { MkInputComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkInputComponent],
  template: `
    <mk-input label="Project name" [value]="name()" (valueChange)="name.set($event)" [error]="error()" />
  `,
})
export class ExampleComponent {
  readonly name = signal('my project');
  readonly error = computed(() =>
    /^[a-z0-9-]+$/.test(this.name()) ? '' : 'Use lowercase letters, numbers and dashes'
  );
}
