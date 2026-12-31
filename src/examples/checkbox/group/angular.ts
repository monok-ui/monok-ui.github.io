import { Component, computed, signal } from '@angular/core';
import { MkCheckboxComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkCheckboxComponent],
  template: `
    <fieldset style="display: grid; gap: 16px; border: 0; margin: 0; padding: 0">
      <mk-checkbox
        label="All files"
        [checked]="all() ? true : chosen().length > 0 ? 'indeterminate' : false"
        (checkedChange)="chosen.set(all() ? [] : files)"
      />
      <div style="display: grid; gap: 16px; padding-inline-start: 30px">
        @for (file of files; track file) {
          <mk-checkbox
            [label]="file"
            [checked]="chosen().includes(file)"
            (checkedChange)="choose(file, $event === true)"
          />
        }
      </div>
    </fieldset>
  `,
})
export class ExampleComponent {
  readonly files = ['Contract.pdf', 'Budget.xlsx', 'Notes.md'];
  readonly chosen = signal(['Budget.xlsx']);
  readonly all = computed(() => this.chosen().length === this.files.length);

  choose(file: string, checked: boolean): void {
    this.chosen.update((chosen) => (checked ? [...chosen, file] : chosen.filter((name) => name !== file)));
  }
}
