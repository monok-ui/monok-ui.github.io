import { Component, signal } from '@angular/core';
import { Button, Input, Popover, SlotDirective, TriggerDirective } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Button, Input, Popover, SlotDirective, TriggerDirective],
  template: `
    <mk-solid-popover aria-label="Rename file">
      <mk-solid-button mkSolidTrigger variant="surface">Rename “{{ name() }}”</mk-solid-button>
      <ng-template mkSolidSlot="content" let-close="close">
        <form
          #form
          style="display: grid; gap: 16px; width: 240px"
          (submit)="$event.preventDefault(); rename(form); close()"
        >
          <mk-solid-input label="File name" name="name" [defaultValue]="name()" />
          <mk-solid-button type="submit">Rename</mk-solid-button>
        </form>
      </ng-template>
    </mk-solid-popover>
  `,
})
export class ExampleComponent {
  readonly name = signal('Untitled');

  rename(form: HTMLFormElement): void {
    this.name.set(String(new FormData(form).get('name')) || 'Untitled');
  }
}
