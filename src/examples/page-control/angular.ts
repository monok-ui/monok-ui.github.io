import { Component } from '@angular/core';
import { MkPageControlComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkPageControlComponent],
  template: `<mk-page-control aria-label="Onboarding slides" [count]="5" [(page)]="page" />`,
})
export class ExampleComponent {
  page = 0;
}
