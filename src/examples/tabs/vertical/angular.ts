import { Component } from '@angular/core';
import { MkTabsComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkTabsComponent],
  template: `
    <mk-tabs
      label="Settings"
      orientation="vertical"
      activationMode="manual"
      style="width: min(100%, 460px)"
      [items]="items"
    />
  `,
})
export class ExampleComponent {
  readonly items = [
    { value: 'profile', label: 'Profile', content: 'Your name and photo, as others see them.' },
    { value: 'security', label: 'Security', content: 'Password, passkeys and active sessions.' },
    { value: 'billing', label: 'Billing', content: 'Only owners can change billing.', disabled: true },
  ];
}
