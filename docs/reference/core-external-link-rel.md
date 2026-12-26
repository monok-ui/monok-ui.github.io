# `@monok-ui/core/external-link-rel`

Zero-DOM smart `rel` attribute resolver for external HTML anchors. Adds `noopener` for `target="_blank"`, and opts into `noreferrer` or `ugc` explicitly instead of applying a blind global `noreferrer`.

Learn more in [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `ExternalLinkRelOptions` {#ExternalLinkRelOptions}

```ts signature
export interface ExternalLinkRelOptions {
  readonly target?: string;
  readonly existingRel?: string;
  readonly stripReferrer?: boolean;
  readonly ugc?: boolean;
}
```

Input options accepted by [`resolveExternalLinkRel`](/reference/core-external-link-rel#resolveExternalLinkRel).

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## `resolveExternalLinkRel` {#resolveExternalLinkRel}

```ts signature
import type { ExternalLinkRelOptions } from '@monok-ui/core/external-link-rel';
export declare function resolveExternalLinkRel(options?: ExternalLinkRelOptions): string | undefined;
```

Merges existing `rel` tokens without duplicates, appends `noopener` when `target === '_blank'`, and adds `noreferrer` / `ugc` only when requested.

Learn: [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).
