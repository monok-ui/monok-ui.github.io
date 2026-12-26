import { Component, signal } from '@angular/core';
import { MkComboboxComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkComboboxComponent],
  template: `
    <mk-combobox
      label="Country"
      placeholder="Type to search"
      [items]="countries"
      [value]="country()"
      (valueChange)="country.set($event)"
    />
  `,
})
export class ExampleComponent {
  readonly country = signal('');
  readonly countries = [
    { value: 'br', label: 'Brazil', keywords: ['Brasil'] },
    { value: 'de', label: 'Germany', keywords: ['Deutschland'] },
    { value: 'nl', label: 'Netherlands', keywords: ['Holland'] },
  ];
}
