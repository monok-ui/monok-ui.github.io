# `@monok-ui/core/number-field`

Zero-DOM numeric input state machine modeled after React Aria, Base UI v1, and Ark UI. Projects `role: 'textbox'` with `inputMode` to avoid iOS VoiceOver `spinbutton` quirks, parses localized decimal/group separators and Unicode minus, and snaps steps cleanly to avoid IEEE-754 drift.

Learn more in [Headless Core](/learn/headless-core#store-machine).

## `NumberFieldProps` {#NumberFieldProps}

```ts signature
export interface NumberFieldProps {
  value?: number | null;
  defaultValue?: number | null;
  min?: number;
  max?: number;
  step?: number;
  decimalSeparator?: string;
  groupSeparator?: string;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  invalid?: boolean;
  onValueChange?: (value: number | null) => void;
}
```

Props accepted by [`createNumberFieldMachine`](/reference/core-number-field#createNumberFieldMachine). Pass `value` for controlled mode or `defaultValue` for uncontrolled seeding.

Learn: [Headless Core](/learn/headless-core#store-machine).

## `NumberFieldState` {#NumberFieldState}

```ts signature
export interface NumberFieldState {
  value: number | null;
  draft: string;
  isEditing: boolean;
}
```

Internal committed value and active typing buffer held inside [`NumberFieldMachine`](/reference/core-number-field#NumberFieldMachine).

Learn: [Headless Core](/learn/headless-core#store-machine).

## `NumberFieldEvent` {#NumberFieldEvent}

```ts signature
export type NumberFieldEvent =
  | { type: 'INCREMENT' }
  | { type: 'DECREMENT' }
  | { type: 'STEP_BY'; steps: number }
  | { type: 'SET_INPUT'; raw: string }
  | { type: 'COMMIT' }
  | { type: 'SET_MIN' }
  | { type: 'SET_MAX' };
```

Events accepted by [`NumberFieldMachine`](/reference/core-number-field#NumberFieldMachine). Step events advance to the next grid multiple strictly above or below the current value (matching HTML5 `stepUp()` / `stepDown()`).

Learn: [Headless Core](/learn/headless-core#store-machine).

## `NumberFieldSnapshot` {#NumberFieldSnapshot}

```ts signature
export interface NumberFieldSnapshot {
  value: number | null;
  inputValue: string;
  role: 'textbox';
  inputMode: 'decimal' | 'numeric';
  min: number | undefined;
  max: number | undefined;
  step: number;
  canIncrement: boolean;
  canDecrement: boolean;
  disabled: boolean;
  readOnly: boolean;
  required: boolean;
  invalid: boolean;
  ariaValueNow: number | undefined;
  ariaValueMin: number | undefined;
  ariaValueMax: number | undefined;
  ariaValueText: string | undefined;
}
```

Derived snapshot projected on render. Sets `inputMode: 'numeric'` for non-negative integer ranges and `'decimal'` otherwise.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `NumberFieldMachine` {#NumberFieldMachine}

```ts signature
import type { Machine } from '@monok-ui/core/kernel';
import type { NumberFieldEvent, NumberFieldProps, NumberFieldSnapshot } from '@monok-ui/core/number-field';
export type NumberFieldMachine = Machine<NumberFieldSnapshot, NumberFieldEvent, NumberFieldProps>;
```

Typed [`Machine`](/reference/core-kernel#Machine) specialization returned by [`createNumberFieldMachine`](/reference/core-number-field#createNumberFieldMachine).

Learn: [Headless Core](/learn/headless-core#store-machine).

## `parseLocalizedNumber` {#parseLocalizedNumber}

```ts signature
export declare function parseLocalizedNumber(
  raw: string,
  options?: { decimalSeparator?: string; groupSeparator?: string },
): number | null;
```

Parses formatted numbers with configurable decimal/grouping separators, non-breaking spaces, and Unicode minus (`\u2212`). Returns `null` on invalid or non-finite strings.

Learn: [Headless Core](/learn/headless-core#store-machine).

## `createNumberFieldMachine` {#createNumberFieldMachine}

```ts signature
import type { NumberFieldMachine, NumberFieldProps } from '@monok-ui/core/number-field';
export declare function createNumberFieldMachine(initialProps?: NumberFieldProps): NumberFieldMachine;
```

Creates a zero-DOM [`NumberFieldMachine`](/reference/core-number-field#NumberFieldMachine) seeded from `initialProps`. Defers `onValueChange` strictly after state commit.

Learn: [Headless Core](/learn/headless-core#store-machine).
