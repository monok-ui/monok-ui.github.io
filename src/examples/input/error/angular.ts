import { Component, computed, signal } from '@angular/core';
import { Input } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Input],
  template: `
    <mk-solid-input label="Project name" [value]="name()" (valueChange)="name.set($event)" [error]="error()" />
  `,
})
export class ExampleComponent {
  readonly name = signal('my project');
  readonly error = computed(() =>
    /^[a-z0-9-]+$/.test(this.name()) ? '' : 'Use lowercase letters, numbers and dashes'
  );
}
