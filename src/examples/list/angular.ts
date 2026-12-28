import { Component } from '@angular/core';
import { MkListComponent, MkListItemComponent, MkSlotDirective, MkSwitchComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkListComponent, MkListItemComponent, MkSwitchComponent, MkSlotDirective],
  template: `
    <mk-list header="Settings" footer="Synced two minutes ago">
      <li mk-list-item title="Wi-Fi" value="Studio" [chevron]="true" pressable (press)="openWifi()"></li>
      <li mk-list-item title="Quiet hours" description="Silence alerts overnight">
        <ng-template mkSlot="action"><mk-switch aria-label="Quiet hours" [(checked)]="quiet" /></ng-template>
      </li>
      <li mk-list-item title="Sign out" destructive pressable (press)="signOut()"></li>
    </mk-list>
  `,
})
export class ExampleComponent {
  quiet = true;

  openWifi(): void {
    console.log('Wi-Fi');
  }

  signOut(): void {
    console.log('Sign out');
  }
}
