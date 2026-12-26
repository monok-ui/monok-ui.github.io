# `@monok-ui/core/kbd-chord`

Zero-DOM platform-aware `<kbd>` shortcut keycap formatter mapping `Mod`, `Alt`, and `Shift` to macOS symbols (`⌘`, `⌥`, `⇧`) or Windows/Linux labels (`Ctrl`, `Alt`, `Shift`) with accessible ARIA strings.

Learn more in [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `KbdPlatform` {#KbdPlatform}

```ts signature
export type KbdPlatform = 'mac' | 'win' | 'linux';
```

Target platform selector passed to [`formatKbdChord`](/reference/core-kbd-chord#formatKbdChord).

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `FormattedKbdChord` {#FormattedKbdChord}

```ts signature
export interface FormattedKbdChord {
  readonly tokens: readonly string[];
  readonly displayText: string;
  readonly ariaLabel: string;
}
```

Display tokens, joined text, and spoken label returned by [`formatKbdChord`](/reference/core-kbd-chord#formatKbdChord).

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `formatKbdChord` {#formatKbdChord}

```ts signature
import type { FormattedKbdChord, KbdPlatform } from '@monok-ui/core/kbd-chord';
export declare function formatKbdChord(chord: string, platform?: KbdPlatform): FormattedKbdChord;
```

Formats a `+`-separated shortcut string such as `'Mod+Shift+k'` for macOS, Windows, or Linux.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).
