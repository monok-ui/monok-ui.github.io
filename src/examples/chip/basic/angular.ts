import { Component, signal } from '@angular/core';
import { Button, Chip } from '@monok-ui/sculpted-solid/angular';

const initialTopics = ['Design', 'Motion', 'Layout'];

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Button, Chip],
  template: `
    <div style="display: flex; flex-wrap: wrap; gap: 8px; align-items: center">
      <mk-solid-chip>Read-only</mk-solid-chip>
      @for (topic of topics(); track topic) {
        <mk-solid-chip
          [selected]="selected().includes(topic)"
          (selectedChange)="select(topic, $event)"
          (remove)="remove(topic)"
        >
          {{ topic }}
        </mk-solid-chip>
      }
      @if (topics().length < initialTopics.length) {
        <mk-solid-button variant="ghost" (click)="topics.set(initialTopics)">Reset</mk-solid-button>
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
