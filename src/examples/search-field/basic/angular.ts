import { Component } from '@angular/core';
import { SearchField } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [SearchField],
  template: `
    <mk-solid-search-field
      [(value)]="query"
      cancelable
      placeholder="Search cities"
      aria-label="Search cities"
      (submitted)="search($event)"
    />
  `,
})
export class ExampleComponent {
  query = '';

  search(text: string): void {
    console.log(text);
  }
}
