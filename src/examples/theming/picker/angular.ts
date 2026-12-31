import { Component, signal } from '@angular/core';
import {
  MkButtonComponent,
  MkCheckboxComponent,
  MkInputComponent,
  MkSelectComponent,
  MkSwitchComponent,
  MonokProviderDirective,
} from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [
    MkButtonComponent,
    MkCheckboxComponent,
    MkInputComponent,
    MkSelectComponent,
    MkSwitchComponent,
    MonokProviderDirective,
  ],
  template: `
    <div
      monokProvider
      [preset]="preset()"
      [mode]="dark() ? 'dark' : 'light'"
      style="
        display: grid;
        gap: 18px;
        width: min(100%, 340px);
        padding: 24px;
        border-radius: var(--mk-solid-radius-card);
        background: var(--mk-solid-surface);
        color: var(--mk-solid-fg-primary);
      "
    >
      <mk-select label="Preset" [items]="presets" [value]="preset()" (valueChange)="preset.set($event)" />
      <mk-switch label="Dark" [checked]="dark()" (checkedChange)="dark.set($event)" />
      <mk-input label="Table for" defaultValue="Sam" />
      <mk-checkbox label="Window seat" [defaultChecked]="true" />
      <mk-button>Reserve</mk-button>
    </div>
  `,
})
export class ExampleComponent {
  readonly preset = signal('warm');
  readonly dark = signal(false);
  readonly presets = [
    { value: 'crisp', label: 'Crisp' },
    { value: 'matte', label: 'Matte' },
    { value: 'warm', label: 'Warm' },
  ];
}
