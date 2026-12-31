import { Component, signal } from '@angular/core';
import { MkListComponent, MkListItemComponent, MkSlotDirective, MkSwitchComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkListComponent, MkListItemComponent, MkSwitchComponent, MkSlotDirective],
  template: `
    <div style="display: grid; gap: 12px; width: 100%">
      <mk-list header="Settings" footer="Synced two minutes ago">
        <li mk-list-item title="Wi-Fi" value="Studio" [chevron]="true" pressable (press)="status.set('Opened Wi-Fi')"></li>
        <li mk-list-item title="Quiet hours" description="Silence alerts overnight">
          <ng-template mkSlot="action">
            <mk-switch aria-label="Quiet hours" [checked]="quiet()" (checkedChange)="quiet.set($event)" />
          </ng-template>
        </li>
        <li mk-list-item title="Sign out" destructive pressable (press)="status.set('Signed out')"></li>
      </mk-list>
      <p style="margin: 0">{{ status() }}</p>
    </div>
  `,
})
export class ExampleComponent {
  readonly quiet = signal(true);
  readonly status = signal('Settings');
}
