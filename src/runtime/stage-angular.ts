import { Component } from '@angular/core';

/** Wraps an Angular example of a feature component in a container element of its own. */
@Component({
  selector: 'site-feature-stage',
  standalone: true,
  template: `<div class="mk-feature-stage" data-style-stage="" style="display:block;width:100%"><ng-content /></div>`,
})
export class FeatureStage {}
