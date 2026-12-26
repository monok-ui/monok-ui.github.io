# `@monok-ui/core/kernel`

Zero-DOM finite state store primitives backing every Monok UI behavior machine.

Learn more in [Headless Core](/learn/headless-core#store-machine).

## `createStoreMachine` {#createStoreMachine}

```ts signature
import type { Machine, StoreConfig } from '@monok-ui/core/kernel';
export declare function createStoreMachine<TState, TEvent, TProps, TSnapshot = TState>(
  config: StoreConfig<TState, TEvent, TProps, TSnapshot>,
): Machine<TSnapshot, TEvent, TProps>;
```

Creates a [Machine](/learn/headless-core#store-machine) from `config`. Computes the next state, commits it, notifies subscribers, and then flushes deferred callbacks from `effects`. Throws no errors on `destroy()` or `revive()` repetition.

Learn: [Headless Core](/learn/headless-core#store-machine).

## `Machine` {#Machine}

```ts signature
import type { Listener, Unsubscribe } from '@monok-ui/core/kernel';
export interface Machine<TSnapshot, TEvent, TProps = Record<string, unknown>> {
  getSnapshot(): TSnapshot;
  deriveSnapshot(liveProps?: TProps): TSnapshot;
  subscribe(listener: Listener<TSnapshot>): Unsubscribe;
  send(event: TEvent): void;
  replaceProps(nextProps: TProps): void;
  patchProps(partial: Partial<TProps>): void;
  destroy(): void;
  revive(nextProps?: TProps): void;
  isDestroyed(): boolean;
}
```

Public store handle returned by [`createStoreMachine`](/reference/core-kernel#createStoreMachine). `deriveSnapshot(liveProps)` projects live controlled props without mutating internal state. `replaceProps` clears omitted props whereas `patchProps` merges partials. `destroy` cancels named timers, bumps the operation sequence ID, and clears listeners; `revive` restores operation while leaving earlier async sequences invalid.

Learn: [Headless Core](/learn/headless-core#strict-mode).

## `StoreConfig` {#StoreConfig}

```ts signature
import type { MachineEffectApi } from '@monok-ui/core/kernel';
export interface StoreConfig<TState, TEvent, TProps, TSnapshot = TState> {
  initialState: TState;
  initialProps: TProps;
  reduce: (state: TState, event: TEvent, props: TProps, effects: MachineEffectApi) => TState;
  onPropsChange?: (state: TState, prevProps: TProps, nextProps: TProps, effects: MachineEffectApi) => TState;
  projectSnapshot?: (state: TState, props: TProps) => TSnapshot;
}
```

Configuration passed to [`createStoreMachine`](/reference/core-kernel#createStoreMachine). `reduce` and `onPropsChange` return the next committed state. `projectSnapshot` derives the exposed snapshot and must memoize freshly built arrays of objects.

Learn: [Headless Core](/learn/headless-core#store-machine).

## `MachineEffectApi` {#MachineEffectApi}

```ts signature
export interface MachineEffectApi {
  defer(fn: () => void): void;
  schedule(key: string, fn: () => void, ms: number): void;
  cancelTimer(key: string): void;
  nextOpSeq(): number;
  getOpSeq(): number;
  isDestroyed(): boolean;
}
```

Side-effect scheduler passed to `reduce` and `onPropsChange`. `defer` runs callbacks strictly after state commit and subscriber notification. `schedule` replaces any active timer sharing `key`. `nextOpSeq` returns a monotonic counter used to reject stale async completions.

Learn: [Headless Core](/learn/headless-core#strict-mode).

## `Listener` {#Listener}

```ts signature
export type Listener<TSnapshot> = (snapshot: TSnapshot) => void;
```

Callback invoked with the updated snapshot whenever committed state changes.

Learn: [Headless Core](/learn/headless-core#store-machine).

## `Unsubscribe` {#Unsubscribe}

```ts signature
export type Unsubscribe = () => void;
```

Cleanup function returned by [`Machine`](/reference/core-kernel#Machine)`.subscribe` that removes the registered listener.

Learn: [Headless Core](/learn/headless-core#store-machine).
