# `@monok-ui/core/fieldset`

Zero-DOM grouping and contextual state propagation machine that avoids native `<fieldset>` flex/grid browser bugs while cascading `disabled`, `readOnly`, `required`, `invalid`, `aria-labelledby`, and `aria-describedby`.

Learn more in [Headless Core](/learn/headless-core#store-machine).

## `FieldsetProps` {#FieldsetProps}

```ts signature
export interface FieldsetProps {
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  invalid?: boolean;
  legendId?: string;
  errorId?: string;
  descriptionId?: string;
}
```

Props accepted by [`createFieldsetMachine`](/reference/core-fieldset#createFieldsetMachine). `errorId` is appended to `ariaDescribedBy` only when `invalid` is `true`.

Learn: [Headless Core](/learn/headless-core#store-machine).

## `FieldsetState` {#FieldsetState}

```ts signature
export interface FieldsetState {
  touched: boolean;
}
```

Internal interaction flag held inside [`FieldsetMachine`](/reference/core-fieldset#FieldsetMachine).

Learn: [Headless Core](/learn/headless-core#store-machine).

## `FieldsetEvent` {#FieldsetEvent}

```ts signature
export type FieldsetEvent = { type: 'TOUCH' } | { type: 'RESET_TOUCH' };
```

Events accepted by [`FieldsetMachine`](/reference/core-fieldset#FieldsetMachine).

Learn: [Headless Core](/learn/headless-core#store-machine).

## `FieldsetSnapshot` {#FieldsetSnapshot}

```ts signature
export interface FieldsetSnapshot {
  role: 'group';
  disabled: boolean;
  readOnly: boolean;
  required: boolean;
  invalid: boolean;
  touched: boolean;
  ariaLabelledBy: string | undefined;
  ariaDescribedBy: string | undefined;
  ariaInvalid: 'true' | undefined;
  ariaDisabled: 'true' | undefined;
}
```

Derived snapshot projected without allocating intermediate arrays. Always emits `role: 'group'`.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `FieldsetMachine` {#FieldsetMachine}

```ts signature
import type { Machine } from '@monok-ui/core/kernel';
import type { FieldsetEvent, FieldsetProps, FieldsetSnapshot } from '@monok-ui/core/fieldset';
export type FieldsetMachine = Machine<FieldsetSnapshot, FieldsetEvent, FieldsetProps>;
```

Typed [`Machine`](/reference/core-kernel#Machine) specialization returned by [`createFieldsetMachine`](/reference/core-fieldset#createFieldsetMachine).

Learn: [Headless Core](/learn/headless-core#store-machine).

## `createFieldsetMachine` {#createFieldsetMachine}

```ts signature
import type { FieldsetMachine, FieldsetProps } from '@monok-ui/core/fieldset';
export declare function createFieldsetMachine(initialProps?: FieldsetProps): FieldsetMachine;
```

Creates a zero-DOM [`FieldsetMachine`](/reference/core-fieldset#FieldsetMachine) seeded from `initialProps`.

Learn: [Headless Core](/learn/headless-core#store-machine).
