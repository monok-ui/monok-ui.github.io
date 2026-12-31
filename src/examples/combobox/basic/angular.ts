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
      description="Local names work too: try Holland."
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
    { value: 'ca', label: 'Canada' },
    { value: 'cn', label: 'China', keywords: ['中国', 'zhongguo'] },
    { value: 'de', label: 'Germany', keywords: ['Deutschland'] },
    { value: 'in', label: 'India', keywords: ['Bharat'] },
    { value: 'jp', label: 'Japan', keywords: ['日本', 'Nippon'] },
    { value: 'mx', label: 'Mexico', keywords: ['México'] },
    { value: 'nl', label: 'Netherlands', keywords: ['Holland'] },
    { value: 'ch', label: 'Switzerland', keywords: ['Schweiz', 'Suisse'] },
  ];
}
