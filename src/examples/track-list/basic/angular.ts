import { Component } from '@angular/core';
import { TrackList } from '@monok-ui/track-list/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [TrackList],
  template: `
    <mk-track-list
      aria-label="Album tracks"
      [tracks]="tracks"
      [currentId]="currentId"
      [playing]="playing"
      (trackPress)="handlePress($event)"
    />
  `,
})
export class ExampleComponent {
  readonly tracks = [
    { id: 'ember', title: 'Slow Ember', artist: 'Mira Vale', duration: 184, cover: '/market/ember.jpg' },
    { id: 'tidal', title: 'Tidal Room', artist: 'North Pier', duration: 142, cover: '/market/tidal.jpg' },
    { id: 'jade', title: 'Jade Hour', artist: 'Low Lantern', duration: 120, cover: '/market/jade.jpg' },
  ];
  currentId = 'ember';
  playing = true;

  handlePress(id: string) {
    if (id === this.currentId) {
      this.playing = !this.playing;
    } else {
      this.currentId = id;
      this.playing = true;
    }
  }
}
