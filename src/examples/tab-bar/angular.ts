import { Component } from '@angular/core';
import { MkTabBarComponent, type MkTabBarItem } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkTabBarComponent],
  template: `<mk-tab-bar aria-label="App" [items]="items" [(value)]="tab" />`,
})
export class ExampleComponent {
  tab = 'home';
  readonly items: MkTabBarItem[] = [
    { value: 'home', label: 'Home' },
    { value: 'inbox', label: 'Inbox', badge: 3 },
    { value: 'account', label: 'Account' },
  ];
}
