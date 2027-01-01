import { afterNextRender, Component, DestroyRef, inject, signal } from '@angular/core';
import { Theme as GlassTheme } from '@monok-ui/liquid-glass/angular';
import { Theme as SolidTheme } from '@monok-ui/sculpted-solid/angular';
import { readMode, subscribeToMode } from './design';

/** The color mode of the site. What the server draws follows the system. */
export function siteMode() {
  const mode = signal<'light' | 'dark' | 'system'>('system');
  const destroyed = inject(DestroyRef);
  afterNextRender(() => {
    mode.set(readMode());
    destroyed.onDestroy(subscribeToMode(() => mode.set(readMode())));
  });
  return mode.asReadonly();
}

/** Give an Angular example the color mode of the site. */
@Component({
  selector: 'site-solid-stage',
  standalone: true,
  imports: [SolidTheme],
  template: `<mk-solid-theme [mode]="mode()"><ng-content /></mk-solid-theme>`,
})
export class SolidStage {
  readonly mode = siteMode();
}

@Component({
  selector: 'site-glass-stage',
  standalone: true,
  imports: [GlassTheme],
  template: `<mk-glass-theme [mode]="mode()"><ng-content /></mk-glass-theme>`,
})
export class GlassStage {
  readonly mode = siteMode();
}
