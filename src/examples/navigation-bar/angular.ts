import { Component } from '@angular/core';
import {
  MkBackButtonComponent,
  MkButtonComponent,
  MkNavigationBarComponent,
  MkSlotDirective,
} from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkNavigationBarComponent, MkBackButtonComponent, MkButtonComponent, MkSlotDirective],
  template: `
    <mk-navigation-bar title="Inbox" subtitle="3 unread" largeTitle>
      <ng-template mkSlot="leading"><mk-back-button label="Mailboxes" /></ng-template>
      <ng-template mkSlot="trailing"><mk-button variant="ghost" size="sm">Edit</mk-button></ng-template>
    </mk-navigation-bar>
  `,
})
export class ExampleComponent {}
