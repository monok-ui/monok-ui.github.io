# Headless Core

Interactive widgets break when state updates happen inside framework effects or when destroyed timers fire after a component remounts.

## The problem

Three bugs appear repeatedly in ad-hoc UI hooks:

1. **Controlled-prop lag.** Syncing `props.checked` into local state inside `useEffect` paints one stale frame on every update.
2. **Stale patch retention.** Merging props with `{ ...prev, ...next }` keeps removed attributes (`disabled`, `loading`) stuck forever.
3. **Re-entrant callback races.** Calling `onPress` before committing internal state lets a synchronous event get overwritten when the outer reducer returns.

## The Store Machine {#store-machine}

A **Machine** created by [`createStoreMachine`](/reference/core-kernel#createStoreMachine) separates committed state from live controlled props. It computes the next state, commits it, notifies subscribers, and runs deferred side effects strictly *after* commit through [`MachineEffectApi`](/reference/core-kernel#MachineEffectApi).

```ts
import { createStoreMachine, type StoreConfig } from '@monok-ui/core/kernel';

interface CounterState {
  count: number;
}
type CounterEvent = { type: 'INCREMENT' } | { type: 'RESET' };
interface CounterProps {
  step?: number;
  value?: number;
}

const config: StoreConfig<CounterState, CounterEvent, CounterProps, number> = {
  initialState: { count: 0 },
  initialProps: {},
  reduce(state, event, props, effects) {
    if (event.type === 'RESET') {
      effects.cancelTimer('auto-step');
      return { count: 0 };
    }
    const step = props.step ?? 1;
    effects.defer(() => {
      // Runs only after state commit and subscriber notification.
    });
    return { count: state.count + step };
  },
  projectSnapshot(state, props) {
    return props.value ?? state.count;
  },
};

const machine = createStoreMachine(config);
machine.send({ type: 'INCREMENT' });
machine.replaceProps({ step: 2 });
console.log(machine.deriveSnapshot({ value: 10 }));
```

Every [`Machine`](/reference/core-kernel#Machine) exposes `replaceProps` (clears omitted props), `patchProps` (merges a partial update), `deriveSnapshot` (pure render-time overlay), `destroy`, and `revive`.

## StrictMode recovery & async sequence guards {#strict-mode}

React 18/19 StrictMode mounts, destroys, and immediately remounts components in development. Calling `destroy()` clears timers, removes listeners, and bumps the monotonic operation sequence ID returned by [`MachineEffectApi`](/reference/core-kernel#MachineEffectApi). Calling `revive()` reactivates the store while keeping every earlier in-flight async sequence invalid.

<details class="mk-aside">
<summary>Aside: Memoize projected object arrays</summary>
<div>
<p>Snapshot equality compares top-level array elements by <code>Object.is</code>. When a <code>projectSnapshot</code> function returns a freshly allocated array of objects on every call, React <code>useSyncExternalStore</code> or <code>useLayoutEffect</code> can loop infinitely. Cache array projections by primitive key inside the machine.</p>
</div>
</details>

## Deterministic SSR IDs & Presence {#presence}

- Never generate `id` or `aria-labelledby` attributes with `Math.random()`. Use framework `useId()` or deterministic module counters so SSR markup matches hydration.
- Track overlay exit animations with `Presence` keyed by a transition ID so reopening a dialog mid-exit cancels the old unmount callback.

## What this unlocks

With framework-free behavior established, continue to [Tokens & Design Packs](/learn/tokens-and-design-packs) to style components without coupling visual rules into state machines.
