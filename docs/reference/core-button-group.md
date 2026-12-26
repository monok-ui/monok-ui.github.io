# `@monok-ui/core/button-group`

Zero-DOM button group state machine enforcing WCAG 2.2 SC 2.5.8 target size (`>= 24px`), `role="group"` semantics, orientation, disabled propagation, and roving focus index.

Learn more in [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `ButtonGroupOrientation` {#ButtonGroupOrientation}

```ts signature
export type ButtonGroupOrientation = 'horizontal' | 'vertical';
```

Layout axis reported inside [`ButtonGroupSnapshot`](/reference/core-button-group#ButtonGroupSnapshot).

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `ButtonGroupProps` {#ButtonGroupProps}

```ts signature
import type { ButtonGroupOrientation } from '@monok-ui/core/button-group';
export interface ButtonGroupProps {
  orientation?: ButtonGroupOrientation;
  attached?: boolean;
  disabled?: boolean;
  itemCount?: number;
  minTargetPx?: number;
  activeIndex?: number;
  onActiveIndexChange?: (index: number) => void;
}
```

Props accepted by [`createButtonGroupMachine`](/reference/core-button-group#createButtonGroupMachine). Passing `minTargetPx` below `24` clamps up to `24`.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `ButtonGroupState` {#ButtonGroupState}

```ts signature
export interface ButtonGroupState {
  activeIndex: number;
}
```

Internal committed focus index stored inside [`ButtonGroupMachine`](/reference/core-button-group#ButtonGroupMachine).

Learn: [Headless Core](/learn/headless-core#store-machine).

## `ButtonGroupEvent` {#ButtonGroupEvent}

```ts signature
export type ButtonGroupEvent =
  | { type: 'FOCUS_ITEM'; index: number }
  | { type: 'MOVE_NEXT'; rtl?: boolean }
  | { type: 'MOVE_PREV'; rtl?: boolean }
  | { type: 'MOVE_FIRST' }
  | { type: 'MOVE_LAST' };
```

Keyboard and pointer roving events accepted by [`ButtonGroupMachine`](/reference/core-button-group#ButtonGroupMachine). Ignored while `disabled` is `true` or `itemCount <= 0`.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `ButtonGroupSnapshot` {#ButtonGroupSnapshot}

```ts signature
import type { ButtonGroupOrientation } from '@monok-ui/core/button-group';
export interface ButtonGroupSnapshot {
  orientation: ButtonGroupOrientation;
  attached: boolean;
  disabled: boolean;
  itemCount: number;
  activeIndex: number;
  minTargetPx: number;
  role: 'group';
}
```

Derived snapshot projected on render. Always emits `role: 'group'` and `minTargetPx >= 24`.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `ButtonGroupMachine` {#ButtonGroupMachine}

```ts signature
import type { Machine } from '@monok-ui/core/kernel';
import type { ButtonGroupEvent, ButtonGroupProps, ButtonGroupSnapshot } from '@monok-ui/core/button-group';
export type ButtonGroupMachine = Machine<ButtonGroupSnapshot, ButtonGroupEvent, ButtonGroupProps>;
```

Typed [`Machine`](/reference/core-kernel#Machine) specialization returned by [`createButtonGroupMachine`](/reference/core-button-group#createButtonGroupMachine).

Learn: [Headless Core](/learn/headless-core#store-machine).

## `createButtonGroupMachine` {#createButtonGroupMachine}

```ts signature
import type { ButtonGroupMachine, ButtonGroupProps } from '@monok-ui/core/button-group';
export declare function createButtonGroupMachine(initialProps?: ButtonGroupProps): ButtonGroupMachine;
```

Creates a zero-DOM [`ButtonGroupMachine`](/reference/core-button-group#ButtonGroupMachine) seeded from `initialProps`. Defers `onActiveIndexChange` strictly after state commit.

Learn: [Headless Core](/learn/headless-core#store-machine).
