import { Component } from '@angular/core';
import { MkButtonComponent, MkDialogComponent, MkInputComponent, MkSlotDirective, MkTriggerDirective } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent, MkDialogComponent, MkInputComponent, MkSlotDirective, MkTriggerDirective],
  template: `
    <mk-dialog title="Invite a teammate" description="They get an email with a link.">
      <mk-button mkTrigger>Invite</mk-button>
      <ng-template mkSlot="content"><mk-input label="Email" type="email" /></ng-template>
      <ng-template mkSlot="footer" let-close="close">
        <mk-button (click)="close()">Send invite</mk-button>
      </ng-template>
    </mk-dialog>
  `,
})
export class ExampleComponent {}
