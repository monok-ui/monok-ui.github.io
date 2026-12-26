# `@monok-ui/core/drawer-mode`

Zero-DOM responsive overlay presentation mode machine switching between bottom `drawer` and centered `dialog` across viewport breakpoints while preserving open state, modality, dismissal callbacks, and reduced-motion preferences.

Learn more in [Headless Core](/learn/headless-core#store-machine).

## `OverlayPresentationMode` {#OverlayPresentationMode}

```ts signature
export type OverlayPresentationMode = 'drawer' | 'dialog';
```

Visual container mode selected from viewport width versus `breakpointPx`.

Learn: [Headless Core](/learn/headless-core#store-machine).

## `OverlayModality` {#OverlayModality}

```ts signature
export type OverlayModality = 'modal' | 'trap-focus' | 'non-modal';
```

Interaction modality controlling scroll lock, focus trapping, and backdrop rendering inside [`DrawerModeSnapshot`](/reference/core-drawer-mode#DrawerModeSnapshot).

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `DrawerModeProps` {#DrawerModeProps}

```ts signature
import type { OverlayModality } from '@monok-ui/core/drawer-mode';
export interface DrawerModeProps {
  open?: boolean;
  viewportWidth?: number;
  breakpointPx?: number;
  modality?: OverlayModality;
  reducedMotion?: boolean;
  onRequestClose?: () => void;
}
```

Props accepted by [`createDrawerModeMachine`](/reference/core-drawer-mode#createDrawerModeMachine). `breakpointPx` defaults to `768` and `viewportWidth` defaults to `1024`.

Learn: [Headless Core](/learn/headless-core#store-machine).

## `DrawerModeState` {#DrawerModeState}

```ts signature
export interface DrawerModeState {
  open: boolean;
}
```

Internal uncontrolled open state retained across viewport resizes inside [`DrawerModeMachine`](/reference/core-drawer-mode#DrawerModeMachine).

Learn: [Headless Core](/learn/headless-core#store-machine).

## `DrawerModeEvent` {#DrawerModeEvent}

```ts signature
export type DrawerModeEvent =
  | { type: 'OPEN' }
  | { type: 'CLOSE' }
  | { type: 'REQUEST_DISMISS' };
```

Events accepted by [`DrawerModeMachine`](/reference/core-drawer-mode#DrawerModeMachine). `OPEN` and `CLOSE` are ignored when `props.open` is controlled; `REQUEST_DISMISS` defers `onRequestClose`.

Learn: [Headless Core](/learn/headless-core#store-machine).

## `DrawerModeSnapshot` {#DrawerModeSnapshot}

```ts signature
import type { OverlayModality, OverlayPresentationMode } from '@monok-ui/core/drawer-mode';
export interface DrawerModeSnapshot {
  open: boolean;
  presentation: OverlayPresentationMode;
  modality: OverlayModality;
  locksScroll: boolean;
  trapsFocus: boolean;
  rendersBackdrop: boolean;
  reducedMotion: boolean;
  animationMode: 'immediate' | 'animated';
}
```

Derived snapshot projected on render. Scroll lock and backdrop are active only when `open` is `true` and `modality === 'modal'`.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `DrawerModeMachine` {#DrawerModeMachine}

```ts signature
import type { Machine } from '@monok-ui/core/kernel';
import type { DrawerModeEvent, DrawerModeProps, DrawerModeSnapshot } from '@monok-ui/core/drawer-mode';
export type DrawerModeMachine = Machine<DrawerModeSnapshot, DrawerModeEvent, DrawerModeProps>;
```

Typed [`Machine`](/reference/core-kernel#Machine) specialization returned by [`createDrawerModeMachine`](/reference/core-drawer-mode#createDrawerModeMachine).

Learn: [Headless Core](/learn/headless-core#store-machine).

## `createDrawerModeMachine` {#createDrawerModeMachine}

```ts signature
import type { DrawerModeMachine, DrawerModeProps } from '@monok-ui/core/drawer-mode';
export declare function createDrawerModeMachine(initialProps?: DrawerModeProps): DrawerModeMachine;
```

Creates a zero-DOM [`DrawerModeMachine`](/reference/core-drawer-mode#DrawerModeMachine) seeded from `initialProps`.

Learn: [Headless Core](/learn/headless-core#store-machine).
