import { Component } from '@angular/core';
import { MkSearchFieldComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkSearchFieldComponent],
  template: `
    <mk-search-field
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
