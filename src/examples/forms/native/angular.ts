import { Component, signal } from '@angular/core';
import { FormsModule, type NgForm } from '@angular/forms';
import { Button, Checkbox, Input, Select, Switch } from '@monok-ui/sculpted-solid/angular';

const initial = { name: '', topic: 'bug', reply: true, read: false };

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [
    FormsModule,
    Button,
    Checkbox,
    Input,
    Select,
    Switch,
  ],
  template: `
    <form #form="ngForm" ngNativeValidate style="display: grid; gap: 16px" (ngSubmit)="send()">
      <mk-solid-input label="Name" name="name" required [(ngModel)]="values.name" />
      <mk-solid-select label="Topic" name="topic" [items]="topics" [(ngModel)]="values.topic" />
      <mk-solid-switch label="Reply by email" name="reply" [(ngModel)]="values.reply" />
      <mk-solid-checkbox label="I read the help page" name="read" required [(ngModel)]="values.read" />
      <div style="display: flex; flex-wrap: wrap; gap: 12px">
        <mk-solid-button type="submit">Send</mk-solid-button>
        <mk-solid-button variant="ghost" (click)="reset(form)">Reset</mk-solid-button>
      </div>
      <output style="white-space: pre-wrap">{{ sent() }}</output>
    </form>
  `,
})
export class ExampleComponent {
  readonly sent = signal('');
  readonly topics = [
    { value: 'billing', label: 'Billing' },
    { value: 'bug', label: 'Something is broken' },
  ];
  values = { ...initial };

  send(): void {
    this.sent.set(JSON.stringify(this.values, null, 2));
  }

  reset(form: NgForm): void {
    form.resetForm(initial);
    this.sent.set('');
  }
}
