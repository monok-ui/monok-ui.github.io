import { Component, signal } from '@angular/core';
import { Button, Card, Checkbox, Input, Select, Switch, Theme } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Button, Card, Checkbox, Input, Select, Switch, Theme],
  template: `
    <mk-solid-theme [preset]="preset()" [mode]="dark() ? 'dark' : 'light'">
      <mk-solid-card title="Reserve a table" [headingLevel]="2" style="width: min(100%, 340px)">
        <div style="display: grid; gap: 18px">
          <mk-solid-select label="Preset" [items]="presets" [value]="preset()" (valueChange)="preset.set($event)" />
          <mk-solid-switch label="Dark" [checked]="dark()" (checkedChange)="dark.set($event)" />
          <mk-solid-input label="Table for" defaultValue="Sam" />
          <mk-solid-checkbox label="Window seat" [defaultChecked]="true" />
          <mk-solid-button>Reserve</mk-solid-button>
        </div>
      </mk-solid-card>
    </mk-solid-theme>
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
