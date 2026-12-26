# Angular Quick Start

Mount a standalone Angular 17–19 Signals component from `@monok-ui/angular` styled with `Sculpted Solid`.

## 1. Install packages

```sh
pnpm add @monok-ui/angular @monok-ui/core @monok-ui/dom @monok-ui/styles
```

## 2. Register the stylesheet

Add `node_modules/@monok-ui/styles/dist/monok.css` to your `angular.json` `styles` array or import it in `styles.css`:

```css
@import '@monok-ui/styles/monok.css';
```

## 3. Use `MkButtonComponent` and `MkSwitchComponent`

Import the standalone components directly into your Angular component. `MkSwitchComponent` implements `ControlValueAccessor` for Reactive Forms (see [Angular adapter](/learn/cross-platform-adapters#angular)).

```ts
import { Component } from '@angular/core';
import { MkButtonComponent, MkSwitchComponent } from '@monok-ui/angular';

@Component({
  selector: 'app-quick-start',
  standalone: true,
  imports: [MkButtonComponent, MkSwitchComponent],
  template: `
    <section data-mk-design="solid" data-mk-preset="crisp" data-mk-mode="light">
      <mk-switch [checked]="enabled" (checkedChange)="enabled = $event" label="Auto-save" />
      <mk-button variant="primary" size="md" (press)="save()">Save</mk-button>
    </section>
  `,
})
export class QuickStartComponent {
  enabled = true;
  save(): void {}
}
```
