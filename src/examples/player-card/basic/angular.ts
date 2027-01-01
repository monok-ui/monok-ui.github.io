import { Component } from '@angular/core';
import { MkPlayerCardComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkPlayerCardComponent],
  template: `
    <mk-player-card
      [title]="track.title"
      [subtitle]="track.subtitle"
      [cover]="track.image"
      [playing]="playing"
      [position]="position"
      [duration]="track.duration"
      [peaks]="track.peaks"
      showPrevious
      showNext
      (playingChange)="playing = $event"
      (seek)="position = $event"
      (previous)="step(-1)"
      (next)="step(1)"
    />
  `,
})
export class ExampleComponent {
  readonly tracks = [
    {
      title: 'Slow Ember',
      subtitle: 'Mira Vale',
      duration: 184,
      image: '/market/ember.jpg',
      peaks: [0.39, 0.34, 0.29, 0.44, 0.46, 0.43, 0.49, 0.74, 0.64, 0.53, 0.57, 0.45, 0.39, 1, 0.88, 0.75, 0.72, 0.45, 0.5, 0.8, 0.87, 0.71, 0.65, 0.47, 0.79, 0.66, 0.55, 0.89, 0.85, 0.76, 0.69, 0.5, 0.64, 0.92, 0.71, 0.52, 0.35, 0.62, 0.49, 0.38],
    },
    {
      title: 'Tidal Room',
      subtitle: 'North Pier',
      duration: 142,
      image: '/market/tidal.jpg',
      peaks: [0.53, 0.49, 0.44, 0.73, 0.73, 0.69, 0.65, 0.98, 0.82, 0.64, 0.62, 0.45, 0.83, 0.7, 0.59, 0.52, 0.35, 0.51, 0.57, 0.53, 0.4, 0.86, 0.71, 0.58, 0.61, 0.47, 0.8, 0.81, 0.75, 0.67, 0.68, 1, 0.85, 0.69, 0.74, 0.56, 0.82, 0.7, 0.63, 0.43],
    },
  ];
  index = 0;
  playing = false;
  position = 48;

  get track() {
    return this.tracks[this.index]!;
  }

  step(delta: number) {
    this.index = (this.index + delta + this.tracks.length) % this.tracks.length;
    this.position = 0;
  }
}
