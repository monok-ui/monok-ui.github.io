# `@monok-ui/core/input-group`

Zero-DOM state machine for inputs composed with prefix/suffix addons, focus-within state, disabled/invalid propagation, and clear-action eligibility.

Learn more in [Headless Core](/learn/headless-core#store-machine).

## `InputGroupProps` {#InputGroupProps}

```ts signature
export interface InputGroupProps {
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  readOnly?: boolean;
  invalid?: boolean;
  clearable?: boolean;
  hasPrefix?: boolean;
  hasSuffix?: boolean;
  onValueChange?: (value: string) => void;
  onClear?: () => void;
}
```

Live prop contract passed to [`createInputGroupMachine`](/reference/core-input-group#createInputGroupMachine). Providing `value` switches to controlled mode; omitting `value` uses internal state seeded by `defaultValue`.

Learn: [Headless Core](/learn/headless-core#store-machine).

## `InputGroupState` {#InputGroupState}

```ts signature
export interface InputGroupState {
  value: string;
  focused: boolean;
}
```

Internal committed state held by an [`InputGroupMachine`](/reference/core-input-group#InputGroupMachine).

Learn: [Headless Core](/learn/headless-core#store-machine).

## `InputGroupEvent` {#InputGroupEvent}

```ts signature
export type InputGroupEvent =
  | { type: 'FOCUS' }
  | { type: 'BLUR' }
  | { type: 'SET_VALUE'; value: string }
  | { type: 'CLEAR' };
```

Events dispatched into an [`InputGroupMachine`](/reference/core-input-group#InputGroupMachine). `FOCUS`, `SET_VALUE`, and `CLEAR` are guarded against `disabled` (and `readOnly` for mutations).

Learn: [Headless Core](/learn/headless-core#store-machine).

## `InputGroupSnapshot` {#InputGroupSnapshot}

```ts signature
export interface InputGroupSnapshot {
  value: string;
  focused: boolean;
  disabled: boolean;
  readOnly: boolean;
  invalid: boolean;
  filled: boolean;
  showClear: boolean;
  hasPrefix: boolean;
  hasSuffix: boolean;
}
```

Derived snapshot projected on every render or state commit. `showClear` is `true` only when `clearable`, `filled`, not `disabled`, and not `readOnly`.

Learn: [Headless Core](/learn/headless-core#store-machine).

## `InputGroupMachine` {#InputGroupMachine}

```ts signature
import type { Machine } from '@monok-ui/core/kernel';
import type { InputGroupEvent, InputGroupProps, InputGroupSnapshot } from '@monok-ui/core/input-group';
export type InputGroupMachine = Machine<InputGroupSnapshot, InputGroupEvent, InputGroupProps>;
```

Typed [`Machine`](/reference/core-kernel#Machine) specialization returned by [`createInputGroupMachine`](/reference/core-input-group#createInputGroupMachine).

Learn: [Headless Core](/learn/headless-core#store-machine).

## `createInputGroupMachine` {#createInputGroupMachine}

```ts signature
import type { InputGroupMachine, InputGroupProps } from '@monok-ui/core/input-group';
export declare function createInputGroupMachine(initialProps?: InputGroupProps): InputGroupMachine;
```

Creates a zero-DOM [`InputGroupMachine`](/reference/core-input-group#InputGroupMachine) seeded from `initialProps`. Defers `onValueChange` and `onClear` callbacks strictly until after state commit.

Learn: [Headless Core](/learn/headless-core#store-machine).
