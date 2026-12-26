# `@monok-ui/dom`

Framework-agnostic DOM connectors, shared overlay coordination, screen-reader announcer, hotkeys, and SSR-safe media/clipboard helpers.

Learn more in [DOM & Accessibility](/learn/dom-and-accessibility#connectors).

## `CanonicalAttrs` {#CanonicalAttrs}

```ts signature
export type CanonicalAttrs = Record<string, string | number | boolean | undefined>;
```

Normalized HTML and ARIA attribute map returned inside [`DomPartProps`](/reference/dom#DomPartProps).

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#connectors).

## `CanonicalEvents` {#CanonicalEvents}

```ts signature
export interface CanonicalEvents {
  [key: string]: ((event: any) => void) | undefined;
}
```

Framework-neutral event handler dictionary paired with [`CanonicalAttrs`](/reference/dom#CanonicalAttrs).

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#connectors).

## `DomPartProps` {#DomPartProps}

```ts signature
import type { CanonicalAttrs, CanonicalEvents } from '@monok-ui/dom';
export interface DomPartProps {
  attrs: CanonicalAttrs;
  events?: CanonicalEvents;
}
```

Output contract for every DOM connector, normalized via [`toReactProps`](/reference/dom#toReactProps) or [`toVueProps`](/reference/dom#toVueProps).

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#connectors).

## `isImeComposing` {#isImeComposing}

```ts signature
export declare function isImeComposing(event: {
  isComposing?: boolean;
  keyCode?: number;
  nativeEvent?: { isComposing?: boolean; keyCode?: number };
}): boolean;
```

Returns `true` while a CJK IME composition session is active, checking DOM `isComposing`, React `nativeEvent.isComposing`, and legacy `keyCode === 229`.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `toReactProps` {#toReactProps}

```ts signature
import type { DomPartProps } from '@monok-ui/dom';
export declare function toReactProps(part: DomPartProps): Record<string, unknown>;
```

Converts a [`DomPartProps`](/reference/dom#DomPartProps) record into React JSX props (`onClick`, `onKeyDown`, etc.).

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#connectors).

## `toVueProps` {#toVueProps}

```ts signature
import type { DomPartProps } from '@monok-ui/dom';
export declare function toVueProps(part: DomPartProps): Record<string, unknown>;
```

Converts a [`DomPartProps`](/reference/dom#DomPartProps) record into Vue 3 `h()` / `v-bind` props.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#connectors).

## `OverlayDismissReason` {#OverlayDismissReason}

```ts signature
export type OverlayDismissReason = 'escape' | 'outside-pointer';
```

Reason forwarded to [`OverlayLayerConfig`](/reference/dom#OverlayLayerConfig)`.onRequestClose`.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#overlay-manager).

## `OverlayLayerConfig` {#OverlayLayerConfig}

```ts signature
import type { OverlayDismissReason } from '@monok-ui/dom';
export interface OverlayLayerConfig {
  id: string;
  contentEl?: HTMLElement | null;
  modal?: boolean;
  closeOnEscape?: boolean;
  lockScroll?: boolean;
  trapFocus?: boolean;
  onRequestClose: (reason: OverlayDismissReason) => void;
}
```

Layer registration record accepted by [`OverlayManager`](/reference/dom#OverlayManager)`.register`.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#overlay-manager).

## `OverlayManager` {#OverlayManager}

```ts signature
import type { OverlayLayerConfig } from '@monok-ui/dom';
export interface OverlayManager {
  register(layer: OverlayLayerConfig): () => void;
  updateContentElement(id: string, contentEl: HTMLElement | null): void;
  getStackIds(): string[];
  getScrollLockCount(): number;
}
```

Per-document coordinator returned by [`getOverlayManager`](/reference/dom#getOverlayManager). Routes Escape to the top layer, reference-counts body scroll locks, traps focus, restores focus on close, and marks background elements `inert`.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#overlay-manager).

## `getOverlayManager` {#getOverlayManager}

```ts signature
import type { OverlayManager } from '@monok-ui/dom';
export declare function getOverlayManager(doc?: Document): OverlayManager;
```

Returns the singleton [`OverlayManager`](/reference/dom#OverlayManager) attached to `doc` (defaults to global `document`). Safe to call across multiple Design Packs on one page.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#overlay-manager).

## `connectButtonBehavior` {#connectButtonBehavior}

```ts signature
import type { ButtonBehaviorEvent, ButtonBehaviorSnapshot } from '@monok-ui/core';
import type { DomPartProps } from '@monok-ui/dom';
export declare function connectButtonBehavior(
  snapshot: ButtonBehaviorSnapshot,
  send: (event: ButtonBehaviorEvent) => void,
): { root: DomPartProps; label: DomPartProps };
```

Maps a button snapshot and dispatch callback to `root` and `label` [`DomPartProps`](/reference/dom#DomPartProps).

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#connectors).

## `connectAsyncButton` {#connectAsyncButton}

```ts signature
import type { AsyncActionEvent, AsyncActionSnapshot } from '@monok-ui/core';
import type { DomPartProps } from '@monok-ui/dom';
export declare function connectAsyncButton(
  snapshot: AsyncActionSnapshot,
  send: (event: AsyncActionEvent) => void,
): { root: DomPartProps; label: DomPartProps };
```

Maps an async button snapshot (`idle`, `loading`, `done`, `error`) to `root` and `label` [`DomPartProps`](/reference/dom#DomPartProps).

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#connectors).

## `connectSwitch` {#connectSwitch}

```ts signature
import type { SwitchEvent, SwitchSnapshot } from '@monok-ui/core';
import type { DomPartProps } from '@monok-ui/dom';
export declare function connectSwitch(
  snapshot: SwitchSnapshot,
  send: (event: SwitchEvent) => void,
  options?: { labelId?: string; name?: string; value?: string },
): { root: DomPartProps; track: DomPartProps; thumb: DomPartProps; label: DomPartProps; hiddenInput?: DomPartProps };
```

Connects a switch snapshot to accessible `role="switch"` parts and an optional hidden form input when `name` is supplied.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#connectors).

## `connectDialog` {#connectDialog}

```ts signature
import type { DialogEvent, DialogSnapshot } from '@monok-ui/core';
import type { DomPartProps } from '@monok-ui/dom';
export declare function connectDialog(
  snapshot: DialogSnapshot,
  send: (event: DialogEvent) => void,
  ids?: { titleId?: string; descriptionId?: string },
): { backdrop: DomPartProps; content: DomPartProps; title: DomPartProps; description: DomPartProps; closeTrigger: DomPartProps };
```

Connects a dialog snapshot to `backdrop`, `content`, `title`, `description`, and `closeTrigger` parts with linked `aria-labelledby` and `aria-describedby` IDs.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#connectors).

## `connectTabs` {#connectTabs}

```ts signature
import type { TabsEvent, TabsSnapshot } from '@monok-ui/core';
import type { DomPartProps } from '@monok-ui/dom';
export declare function connectTabs(
  snapshot: TabsSnapshot,
  send: (event: TabsEvent) => void,
  baseId: string,
): {
  root: DomPartProps;
  list: DomPartProps;
  getTriggerProps: (item: { value: string; disabled?: boolean }) => DomPartProps;
  getPanelProps: (value: string) => DomPartProps;
};
```

Connects a tabs snapshot to roving-tabindex trigger and panel parts using deterministic IDs derived from `baseId`.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#connectors).

## `connectCheckbox` {#connectCheckbox}

```ts signature
import type { CheckboxEvent, CheckboxSnapshot } from '@monok-ui/core';
import type { DomPartProps } from '@monok-ui/dom';
export declare function connectCheckbox(
  snapshot: CheckboxSnapshot,
  send: (event: CheckboxEvent) => void,
  options?: { labelId?: string; name?: string; value?: string },
): { root: DomPartProps; control: DomPartProps; indicator: DomPartProps; label: DomPartProps; hiddenInput?: DomPartProps };
```

Connects a checkbox (including indeterminate/tri-state) snapshot to DOM parts and an optional hidden form input.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#connectors).

## `connectInput` {#connectInput}

```ts signature
import type { InputEvent, InputSnapshot } from '@monok-ui/core';
import type { DomPartProps } from '@monok-ui/dom';
export declare function connectInput(
  snapshot: InputSnapshot,
  send: (event: InputEvent) => void,
  options?: { id?: string; labelId?: string; descriptionId?: string; name?: string; type?: string; placeholder?: string },
): { root: DomPartProps; label: DomPartProps; field: DomPartProps; input: DomPartProps; clearTrigger: DomPartProps; description: DomPartProps };
```

Connects a text input snapshot to label, field, input, clear trigger, and description parts.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#connectors).

## `connectAccordion` {#connectAccordion}

```ts signature
import type { AccordionEvent, AccordionSnapshot } from '@monok-ui/core';
import type { DomPartProps } from '@monok-ui/dom';
export declare function connectAccordion(
  snapshot: AccordionSnapshot,
  send: (event: AccordionEvent) => void,
  baseId: string,
): {
  root: DomPartProps;
  getItemProps: (value: string, disabled?: boolean) => DomPartProps;
  getTriggerProps: (item: { value: string; disabled?: boolean }) => DomPartProps;
  getContentProps: (value: string) => DomPartProps;
};
```

Connects an accordion snapshot to item, trigger, and region content parts using deterministic IDs derived from `baseId`.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#connectors).

## `bindDialogDocumentEffects` {#bindDialogDocumentEffects}

```ts signature
export declare function bindDialogDocumentEffects(options: {
  id?: string;
  open: boolean;
  contentEl?: HTMLElement | null;
  closeOnEscape?: boolean;
  lockScroll?: boolean;
  trapFocus?: boolean;
  modal?: boolean;
  document?: Document;
  onEscape: () => void;
}): () => void;
```

Registers a dialog or sheet with [`getOverlayManager`](/reference/dom#getOverlayManager) while `open` is `true` and returns a cleanup function that unregisters the layer.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#overlay-manager).

## `connectSlider` {#connectSlider}

```ts signature
import type { SliderEvent, SliderSnapshot } from '@monok-ui/core';
import type { DomPartProps } from '@monok-ui/dom';
export declare function connectSlider(
  snapshot: SliderSnapshot,
  send: (event: SliderEvent) => void,
  options?: { labelId?: string },
): { root: DomPartProps; track: DomPartProps; range: DomPartProps; thumb: DomPartProps };
```

Connects a slider snapshot to `root`, `track`, `range`, and ARIA `role="slider"` `thumb` parts.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#connectors).

## `connectPinInput` {#connectPinInput}

```ts signature
import type { PinInputEvent, PinInputSnapshot } from '@monok-ui/core';
import type { DomPartProps } from '@monok-ui/dom';
export declare function connectPinInput(
  snapshot: PinInputSnapshot,
  send: (event: PinInputEvent) => void,
): { root: DomPartProps; getCellProps: (index: number) => DomPartProps };
```

Connects an OTP/PIN input snapshot to per-cell inputs supporting paste sanitization and autofill.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#connectors).

## `connectToastViewport` {#connectToastViewport}

```ts signature
import type { ToastQueueEvent, ToastQueueSnapshot } from '@monok-ui/core';
import type { DomPartProps } from '@monok-ui/dom';
export declare function connectToastViewport(
  snapshot: ToastQueueSnapshot,
  send: (event: ToastQueueEvent) => void,
): {
  viewport: DomPartProps;
  getToastProps: (id: string, tone: string) => DomPartProps;
  getDismissProps: (id: string) => DomPartProps;
};
```

Connects a toast queue snapshot to live viewport, individual toast, and dismiss trigger parts.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#connectors).

## `announce` {#announce}

```ts signature
import type { LivePoliteness } from '@monok-ui/core';
export declare function announce(message: string, politeness?: LivePoliteness, doc?: Document | undefined): string;
```

Writes `message` to the per-document live region. Appends alternating trailing zero-width spaces (`\u200B`) when consecutive calls repeat the same text so screen readers re-announce it. Returns the emitted string.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#live-announcer).

## `clearAnnouncements` {#clearAnnouncements}

```ts signature
import type { LivePoliteness } from '@monok-ui/core';
export declare function clearAnnouncements(politeness?: LivePoliteness, doc?: Document | undefined): void;
```

Clears queued announcement text for the requested politeness channel (`polite` or `assertive`, or both when omitted).

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#live-announcer).

## `destroyLiveAnnouncer` {#destroyLiveAnnouncer}

```ts signature
export declare function destroyLiveAnnouncer(doc?: Document | undefined): void;
```

Removes the per-document [Live Announcer](/learn/dom-and-accessibility#live-announcer) DOM nodes and resets cached state for teardown or unit tests.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#live-announcer).

## `HotkeyBinding` {#HotkeyBinding}

```ts signature
export interface HotkeyBinding {
  hotkey: string;
  handler: (event: KeyboardEvent) => void;
  preventDefault?: boolean;
  enableInInputs?: boolean;
  enabled?: boolean;
}
```

Single keyboard shortcut definition accepted by [`bindHotkeys`](/reference/dom#bindHotkeys).

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `BindHotkeysOptions` {#BindHotkeysOptions}

```ts signature
import type { HotkeyPlatform } from '@monok-ui/core';
export interface BindHotkeysOptions {
  platform?: HotkeyPlatform;
}
```

Optional overrides for [`bindHotkeys`](/reference/dom#bindHotkeys). Defaults to [`detectHotkeyPlatform`](/reference/dom#detectHotkeyPlatform).

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `detectHotkeyPlatform` {#detectHotkeyPlatform}

```ts signature
import type { HotkeyPlatform } from '@monok-ui/core';
export declare function detectHotkeyPlatform(): HotkeyPlatform;
```

Detects whether `Mod` resolves to `Meta` (Apple platforms) or `Control` (other platforms), returning a deterministic fallback during SSR.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `isEditableTarget` {#isEditableTarget}

```ts signature
export declare function isEditableTarget(target: EventTarget | null): boolean;
```

Returns `true` when `target` is an `<input>`, `<textarea>`, `<select>`, or `contenteditable` element so shortcuts do not hijack typing.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `bindHotkeys` {#bindHotkeys}

```ts signature
import type { BindHotkeysOptions, HotkeyBinding } from '@monok-ui/dom';
export declare function bindHotkeys(
  target: EventTarget | null | undefined,
  bindings: HotkeyBinding[],
  options?: BindHotkeysOptions,
): () => void;
```

Attaches IME-safe, editable-aware, macOS stuck-key-safe keyboard bindings to `target`. Safely returns a no-op cleanup when `target` is nullish during SSR.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `focusFieldById` {#focusFieldById}

```ts signature
export declare function focusFieldById(fieldId: string, doc?: Document | undefined): boolean;
```

Moves focus to the element matching `fieldId` inside `doc`. Returns `true` when found and focused, or `false` during SSR or when missing.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `focusFirstInvalidField` {#focusFirstInvalidField}

```ts signature
export declare function focusFirstInvalidField(container?: ParentNode | null | undefined): boolean;
```

Focuses the first `[aria-invalid="true"]` control inside `container` (defaults to `document`) for GOV.UK-style error recovery.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `matchesMediaQuery` {#matchesMediaQuery}

```ts signature
export declare function matchesMediaQuery(query: string, defaultMatch?: boolean): boolean;
```

Evaluates `window.matchMedia(query).matches` safely. Returns `defaultMatch` (`false` by default) when `matchMedia` is absent.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `watchMediaQuery` {#watchMediaQuery}

```ts signature
export declare function watchMediaQuery(
  query: string,
  onChange: (matches: boolean) => void,
  defaultMatch?: boolean,
): () => void;
```

Subscribes to media-query changes and returns an unsubscribe cleanup. No-ops safely during SSR.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `watchReducedMotion` {#watchReducedMotion}

```ts signature
export declare function watchReducedMotion(onChange: (reduced: boolean) => void): () => void;
```

Subscribes to `(prefers-reduced-motion: reduce)` changes via [`watchMediaQuery`](/reference/dom#watchMediaQuery).

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `watchColorScheme` {#watchColorScheme}

```ts signature
export declare function watchColorScheme(onChange: (scheme: 'light' | 'dark') => void): () => void;
```

Subscribes to `(prefers-color-scheme: dark)` changes and emits `'light'` or `'dark'`.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `watchForcedColors` {#watchForcedColors}

```ts signature
export declare function watchForcedColors(onChange: (active: boolean) => void): () => void;
```

Subscribes to `(forced-colors: active)` changes for Windows High Contrast mode.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `copyTextToClipboard` {#copyTextToClipboard}

```ts signature
export declare function copyTextToClipboard(text: string): Promise<boolean>;
```

Writes `text` using the async Clipboard API and falls back to a hidden textarea with `execCommand('copy')` inside restricted WebViews or HTTP previews. Never throws; resolves to `true` on success and `false` if blocked.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).
