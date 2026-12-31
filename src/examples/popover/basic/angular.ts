import { Component, signal } from '@angular/core';
import {
  MkButtonComponent,
  MkInputComponent,
  MkPopoverComponent,
  MkSlotDirective,
  MkTriggerDirective,
} from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent, MkInputComponent, MkPopoverComponent, MkSlotDirective, MkTriggerDirective],
  template: `
    <mk-popover aria-label="Rename file">
      <mk-button mkTrigger variant="surface">Rename “{{ name() }}”</mk-button>
      <ng-template mkSlot="content" let-close="close">
        <form
          #form
          style="display: grid; gap: 16px; width: 240px"
          (submit)="$event.preventDefault(); rename(form); close()"
        >
          <mk-input label="File name" name="name" [defaultValue]="name()" />
          <mk-button type="submit">Rename</mk-button>
        </form>
      </ng-template>
    </mk-popover>
  `,
})
export class ExampleComponent {
  readonly name = signal('Untitled');

  rename(form: HTMLFormElement): void {
    this.name.set(String(new FormData(form).get('name')) || 'Untitled');
  }
}
