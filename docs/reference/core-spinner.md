# `@monok-ui/core/spinner`

Zero-DOM delayed loading indicator suppressing brief flashes on fast operations via a cancellable timer and polite `role="status"` semantics.

Learn more in [Headless Core](/learn/headless-core#strict-mode).

## `SpinnerPhase` {#SpinnerPhase}

```ts signature
export type SpinnerPhase = 'idle' | 'waiting' | 'visible';
```

Lifecycle phase for a delayed spinner: `idle` (not loading), `waiting` (timer armed), or `visible` (shown and announced).

Learn: [Headless Core](/learn/headless-core#strict-mode).

## `SpinnerProps` {#SpinnerProps}

```ts signature
export interface SpinnerProps {
  loading?: boolean;
  delayMs?: number;
  label?: string;
  reducedMotion?: boolean;
}
```

Live props accepted by [`createSpinnerMachine`](/reference/core-spinner#createSpinnerMachine). Non-positive or non-finite `delayMs` values transition immediately to `visible`.

Learn: [Headless Core](/learn/headless-core#strict-mode).

## `SpinnerState` {#SpinnerState}

```ts signature
import type { SpinnerPhase } from '@monok-ui/core/spinner';
export interface SpinnerState {
  phase: SpinnerPhase;
}
```

Internal committed state storing the current [`SpinnerPhase`](/reference/core-spinner#SpinnerPhase).

Learn: [Headless Core](/learn/headless-core#strict-mode).

## `SpinnerEvent` {#SpinnerEvent}

```ts signature
export type SpinnerEvent =
  | { type: 'SYNC_LOADING' }
  | { type: 'SHOW_TIMER_FIRED'; opSeq: number }
  | { type: 'RESET' };
```

Events accepted by [`SpinnerMachine`](/reference/core-spinner#SpinnerMachine). `SHOW_TIMER_FIRED` ignores stale completions whose `opSeq` no longer matches the active sequence.

Learn: [Headless Core](/learn/headless-core#strict-mode).

## `SpinnerSnapshot` {#SpinnerSnapshot}

```ts signature
import type { SpinnerPhase } from '@monok-ui/core/spinner';
export interface SpinnerSnapshot {
  loading: boolean;
  phase: SpinnerPhase;
  visible: boolean;
  label: string;
  reducedMotion: boolean;
  role: 'status' | undefined;
  ariaLive: 'polite' | undefined;
}
```

Render projection returned by [`SpinnerMachine`](/reference/core-spinner#SpinnerMachine). `role` and `ariaLive` stay `undefined` until `visible` is `true` so screen readers do not announce hidden spinners.

Learn: [Headless Core](/learn/headless-core#strict-mode).

## `SpinnerMachine` {#SpinnerMachine}

```ts signature
import type { Machine } from '@monok-ui/core/kernel';
import type { SpinnerEvent, SpinnerProps, SpinnerSnapshot } from '@monok-ui/core/spinner';
export type SpinnerMachine = Machine<SpinnerSnapshot, SpinnerEvent, SpinnerProps>;
```

Typed [`Machine`](/reference/core-kernel#Machine) specialization returned by [`createSpinnerMachine`](/reference/core-spinner#createSpinnerMachine).

Learn: [Headless Core](/learn/headless-core#strict-mode).

## `createSpinnerMachine` {#createSpinnerMachine}

```ts signature
import type { SpinnerMachine, SpinnerProps } from '@monok-ui/core/spinner';
export declare function createSpinnerMachine(initialProps?: SpinnerProps): SpinnerMachine;
```

Creates a zero-DOM [`SpinnerMachine`](/reference/core-spinner#SpinnerMachine) that arms its named cancellable `spinner-delay` timer when `initialProps.loading` is `true` and `delayMs > 0`.

Learn: [Headless Core](/learn/headless-core#strict-mode).
