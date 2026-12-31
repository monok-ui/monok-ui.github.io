import { Component, signal } from '@angular/core';
import { MkButtonComponent, MkChipComponent } from '@monok-ui/angular';

const initialTopics = ['Design', 'Motion', 'Layout'];

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkButtonComponent, MkChipComponent],
  template: `
    <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center">
      <mk-chip>Read-only</mk-chip>
      @for (topic of topics(); track topic) {
        <mk-chip
          [selected]="selected().includes(topic)"
          (selectedChange)="select(topic, $event)"
          (remove)="remove(topic)"
        >
          {{ topic }}
        </mk-chip>
      }
      @if (topics().length < initialTopics.length) {
        <mk-button variant="ghost" (click)="topics.set(initialTopics)">Reset</mk-button>
      }
    </div>
  `,
})
export class ExampleComponent {
  readonly initialTopics = initialTopics;
  readonly topics = signal(initialTopics);
  readonly selected = signal(['Design']);

  select(topic: string, on: boolean): void {
    this.selected.update((all) => (on ? [...all, topic] : all.filter((item) => item !== topic)));
  }

  remove(topic: string): void {
    this.topics.update((all) => all.filter((item) => item !== topic));
  }
}
