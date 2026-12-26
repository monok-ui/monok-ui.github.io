# Cross-Platform Adapters

Sharing a state machine still fails if an adapter ignores framework lifecycle rules such as React StrictMode, Vue event mapping, Angular `ControlValueAccessor`, or Light DOM hydration.

## The problem

Naive wrapper layers hit framework-specific bugs: double-firing events in Vue, lost disabled styling in Angular forms, hydration mismatches in Light DOM Web Components, and JS-thread jank on 120Hz React Native drags.

## React (`@monok-ui/react`) {#react}

- Every interactive module ships `'use client'` for Next.js RSC compatibility.
- Subscriptions use `useSyncExternalStore` backed by [`createStoreMachine`](/reference/core-kernel#createStoreMachine).
- Prop spread wrappers capture and chain original connector handlers from [`toReactProps`](/reference/dom#toReactProps) instead of overwriting them.
- All inline styles use logical CSS properties (`marginInline`, `paddingInline`, `insetInlineStart`) for automatic RTL mirroring.

## Vue (`@monok-ui/vue`) {#vue}

- Vue compiles `@press` listeners directly to `props.onPress`. Components never emit `press` while also invoking `props.onPress` in the same handler.
- IDs come from Vue 3.5 `useId()` for deterministic SSR hydration.
- Connectors normalize through [`toVueProps`](/reference/dom#toVueProps).

## Angular (`@monok-ui/angular`) {#angular}

- Ships 112 standalone Angular 17–19 Signals components.
- `ControlValueAccessor.writeValue()` updates the [Machine](/learn/headless-core#store-machine) model-to-view without invoking `onChange`, even while `disabled` is true.
- Machines initialize inside `ngOnInit`, after `@Input` assignment.

## Web Components (`@monok-ui/wc`) {#web-components}

- [Tier 2](/learn/architecture#two-tier-targets) non-destructive Light DOM enhancers (82 elements with `/register` side-effect entries).
- Without Shadow DOM, elements never delete, move, or rewrite framework-owned child nodes inside `connectedCallback`. This preserves Angular, Svelte 5, and SolidJS hydration.

## uni-app & Mini-Programs (`@monok-ui/mp`) {#uni-app}

- 59 pure zero-DOM modules and 138 easycom Vue 3 SFCs.
- Routes every sheet and dialog through a single page-level `OverlayHost` to obey WeChat's hard limit of one `<page-container>` per page.
- Keeps `virtualHost: true` off measured and multi-root components.

## React Native (`@monok-ui/react-native`) {#react-native}

- Continuous gestures run on the UI thread with zero per-frame React `setState` calls.
- Only discrete events (`DRAG_START`, `DISMISS`) reach the core [Machine](/learn/headless-core#store-machine).
- Warns loudly in development if `MonokNativeProvider` is absent so portaled sheets never disappear silently.

## What this unlocks

Next, see how React Native and uni-app share pure Swift and Kotlin OS utilities in [Native Services](/learn/native-services).
