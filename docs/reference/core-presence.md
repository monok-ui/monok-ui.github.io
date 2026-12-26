# `@monok-ui/core/primitives/presence`

Interruptible overlay presence reducer preventing stale exit timers from unmounting freshly reopened dialogs and sheets.

Learn more in [Headless Core](/learn/headless-core#presence).

## `PresencePhase` {#PresencePhase}

```ts signature
export type PresencePhase = 'closed' | 'entering' | 'open' | 'exiting';
```

Discrete transition lifecycle phase stored inside [`PresenceState`](/reference/core-presence#PresenceState).

Learn: [Headless Core](/learn/headless-core#presence).

## `PresenceMode` {#PresenceMode}

```ts signature
export type PresenceMode = 'immediate' | 'animated';
```

Controls whether open and close events settle synchronously (`immediate`, suited for reduced motion) or pause in `entering` / `exiting` phases (`animated`).

Learn: [Headless Core](/learn/headless-core#presence).

## `PresenceState` {#PresenceState}

```ts signature
import type { PresencePhase } from '@monok-ui/core/presence';
export interface PresenceState {
  open: boolean;
  present: boolean;
  phase: PresencePhase;
  transitionId: number;
}
```

Snapshot produced by [`createInitialPresence`](/reference/core-presence#createInitialPresence) and [`reducePresence`](/reference/core-presence#reducePresence). `transitionId` increments whenever an active transition starts or reverses.

Learn: [Headless Core](/learn/headless-core#presence).

## `PresenceEvent` {#PresenceEvent}

```ts signature
import type { PresenceMode } from '@monok-ui/core/presence';
export type PresenceEvent =
  | { type: 'OPEN'; mode?: PresenceMode }
  | { type: 'ENTER_COMPLETE'; transitionId?: number }
  | { type: 'CLOSE'; mode?: PresenceMode }
  | { type: 'EXIT_COMPLETE'; transitionId?: number };
```

Events accepted by [`reducePresence`](/reference/core-presence#reducePresence). Completion events carrying a stale `transitionId` are ignored.

Learn: [Headless Core](/learn/headless-core#presence).

## `createInitialPresence` {#createInitialPresence}

```ts signature
import type { PresenceState } from '@monok-ui/core/presence';
export declare function createInitialPresence(open: boolean): PresenceState;
```

Constructs a settled [`PresenceState`](/reference/core-presence#PresenceState) with `transitionId: 0` (`phase: 'open'` when `open` is `true`, else `'closed'`).

Learn: [Headless Core](/learn/headless-core#presence).

## `reducePresence` {#reducePresence}

```ts signature
import type { PresenceEvent, PresenceMode, PresenceState } from '@monok-ui/core/presence';
export declare function reducePresence(
  state: PresenceState,
  event: PresenceEvent,
  defaultMode?: PresenceMode,
): PresenceState;
```

Pure reducer implementing interruptible `entering ↔ exiting` reversals. Opening during `exiting` cancels unmount cleanly and bumps `transitionId`.

Learn: [Headless Core](/learn/headless-core#presence).
