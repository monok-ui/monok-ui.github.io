# DOM & Accessibility

Individual components break document-wide accessibility when each widget attaches its own Escape listener, scroll lock, or screen-reader live region.

## The problem

Nested modals unlock body scrolling when the inner sheet closes. Identical toast messages go silent in VoiceOver. Pressing `Enter` inside a Chinese or Japanese IME session accidentally submits forms.

## Connectors & prop normalization {#connectors}

`@monok-ui/dom` translates zero-DOM snapshots into canonical [`DomPartProps`](/reference/dom#DomPartProps) with framework-specific normalizers [`toReactProps`](/reference/dom#toReactProps) and [`toVueProps`](/reference/dom#toVueProps). Connectors exist for button, async button, switch, dialog, tabs, checkbox, input, accordion, slider, PIN input, and toast viewport.

## Shared Overlay Manager {#overlay-manager}

Call [`getOverlayManager`](/reference/dom#getOverlayManager) or the convenience helper [`bindDialogDocumentEffects`](/reference/dom#bindDialogDocumentEffects) so every dialog and sheet on a page shares:

- Top-of-stack Escape routing.
- Ref-counted body scroll locks.
- Focus trapping and focus restoration.
- Background `inert` toggling.

```ts
import { bindDialogDocumentEffects, getOverlayManager } from '@monok-ui/dom';

const cleanup = bindDialogDocumentEffects({
  id: 'settings-dialog',
  open: true,
  closeOnEscape: true,
  lockScroll: true,
  onEscape: () => undefined,
});

console.log(getOverlayManager().getStackIds());
cleanup();
```

## Live Announcer {#live-announcer}

Screen readers ignore repeated identical strings written to an `aria-live` region. [`announce`](/reference/dom#announce) alternates a trailing zero-width space (`\u200B`) on repeated consecutive announcements so VoiceOver, NVDA, and TalkBack re-read confirmations. Call [`clearAnnouncements`](/reference/dom#clearAnnouncements) or [`destroyLiveAnnouncer`](/reference/dom#destroyLiveAnnouncer) during teardown or tests.

## IME guards, hotkeys & error summaries {#ime-and-hotkeys}

- Always short-circuit keyboard handlers with [`isImeComposing`](/reference/dom#isImeComposing), checking both `isComposing` and legacy `keyCode === 229`.
- Use [`bindHotkeys`](/reference/dom#bindHotkeys) for shortcuts that ignore editable targets ([`isEditableTarget`](/reference/dom#isEditableTarget)), adapt to macOS/Windows ([`detectHotkeyPlatform`](/reference/dom#detectHotkeyPlatform)), and clear stuck keys when `Meta` is released.
- Move focus on invalid form submission with [`focusFirstInvalidField`](/reference/dom#focusFirstInvalidField) and [`focusFieldById`](/reference/dom#focusFieldById).

<details class="mk-aside">
<summary>Aside: SSR-safe media queries and clipboard fallback</summary>
<div>
<p>Helpers <a href="/reference/dom#matchesMediaQuery"><code>matchesMediaQuery</code></a>, <a href="/reference/dom#watchReducedMotion"><code>watchReducedMotion</code></a>, <a href="/reference/dom#watchColorScheme"><code>watchColorScheme</code></a>, and <a href="/reference/dom#watchForcedColors"><code>watchForcedColors</code></a> return deterministic defaults when <code>window.matchMedia</code> is missing. <a href="/reference/dom#copyTextToClipboard"><code>copyTextToClipboard</code></a> falls back cleanly inside restricted WebViews where <code>navigator.clipboard</code> is unavailable.</p>
</div>
</details>

## What this unlocks

Next, see how each framework package wraps these connectors and guards in [Cross-Platform Adapters](/learn/cross-platform-adapters).
