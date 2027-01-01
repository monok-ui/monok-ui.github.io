import { Component } from '@angular/core';
import { MkWaveformComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkWaveformComponent],
  template: `
    <div style="width: min(100%, 420px)">
      <mk-waveform [peaks]="peaks" [value]="position" [duration]="120" aria-label="Track position" (seek)="position = $event" />
    </div>
  `,
})
export class ExampleComponent {
  readonly peaks = [0.53, 0.49, 0.44, 0.46, 0.35, 0.34, 0.73, 0.73, 0.69, 0.66, 0.5, 0.53, 0.65, 0.98, 0.82, 0.64, 0.62, 0.45, 0.38, 0.83, 0.7, 0.59, 0.52, 0.35, 0.37, 0.51, 0.57, 0.53, 0.51, 0.4, 0.39, 0.27, 0.86, 0.71, 0.58, 0.61, 0.47, 0.47, 0.8, 0.81, 0.75, 0.67, 0.49, 0.52, 0.68, 1, 0.85, 0.69];
  position = 38;
}
