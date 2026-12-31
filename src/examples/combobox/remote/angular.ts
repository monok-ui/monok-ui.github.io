import { Component, effect, signal } from '@angular/core';
import { MkComboboxComponent, type MkComboboxItem } from '@monok-ui/angular';

const people = ['Amara Obi', 'Bruno Costa', 'Chen Wei', 'Dana Levi', 'Elif Kaya', 'Farah Aziz'];

/** Stands in for a request to your server. */
async function searchPeople(text: string): Promise<MkComboboxItem[]> {
  await new Promise((resolve) => setTimeout(resolve, 350));
  return people
    .filter((name) => name.toLowerCase().includes(text.toLowerCase()))
    .map((name) => ({ value: name, label: name }));
}

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkComboboxComponent],
  template: `
    <mk-combobox
      label="Assignee"
      [items]="items()"
      [inputValue]="text()"
      (inputValueChange)="text.set($event); loading.set(true)"
      [emptyLabel]="loading() ? 'Searching' : 'Nobody by that name'"
    />
  `,
})
export class ExampleComponent {
  readonly text = signal('');
  readonly items = signal<MkComboboxItem[]>([]);
  readonly loading = signal(true);

  constructor() {
    effect((onCleanup) => {
      let current = true;
      onCleanup(() => {
        current = false;
      });
      void searchPeople(this.text()).then((found) => {
        if (!current) return;
        this.items.set(found);
        this.loading.set(false);
      });
    });
  }
}
