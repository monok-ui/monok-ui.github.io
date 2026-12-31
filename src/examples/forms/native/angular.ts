import { Component, signal } from '@angular/core';
import { FormsModule, type NgForm } from '@angular/forms';
import {
  MkButtonComponent,
  MkCheckboxComponent,
  MkInputComponent,
  MkSelectComponent,
  MkSwitchComponent,
} from '@monok-ui/angular';

const initial = { name: '', topic: 'bug', reply: true, read: false };

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [
    FormsModule,
    MkButtonComponent,
    MkCheckboxComponent,
    MkInputComponent,
    MkSelectComponent,
    MkSwitchComponent,
  ],
  template: `
    <form #form="ngForm" ngNativeValidate style="display: grid; gap: 16px" (ngSubmit)="send()">
      <mk-input label="Name" name="name" required [(ngModel)]="values.name" />
      <mk-select label="Topic" name="topic" [items]="topics" [(ngModel)]="values.topic" />
      <mk-switch label="Reply by email" name="reply" [(ngModel)]="values.reply" />
      <mk-checkbox label="I read the help page" name="read" required [(ngModel)]="values.read" />
      <div style="display: flex; flex-wrap: wrap; gap: 12px">
        <mk-button type="submit">Send</mk-button>
        <mk-button variant="ghost" (click)="reset(form)">Reset</mk-button>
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
