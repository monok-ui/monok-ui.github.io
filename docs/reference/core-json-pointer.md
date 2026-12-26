# `@monok-ui/core/json-pointer`

Strict zero-DOM RFC 6901 JSON Pointer parser, escaper, compiler, and prototype-pollution-safe lookup helper.

Learn more in [Headless Core](/learn/headless-core#store-machine).

## `escapeJsonPointerToken` {#escapeJsonPointerToken}

```ts signature
export declare function escapeJsonPointerToken(token: string): string;
```

Encodes `~` as `~0` and `/` as `~1` in the required RFC 6901 order.

Learn: [Headless Core](/learn/headless-core#store-machine).

## `unescapeJsonPointerToken` {#unescapeJsonPointerToken}

```ts signature
export declare function unescapeJsonPointerToken(token: string): string;
```

Decodes `~1` to `/` before `~0` to `~` (so `~01` becomes `~1`). Throws an `Error` on invalid escape sequences such as `~2` or trailing `~`.

Learn: [Headless Core](/learn/headless-core#store-machine).

## `parseJsonPointer` {#parseJsonPointer}

```ts signature
export declare function parseJsonPointer(pointer: string): string[] | null;
```

Splits and unescapes an RFC 6901 pointer into reference tokens. Returns `[]` for `""`, or `null` for missing leading `/`, invalid `~` escapes, or prototype-pollution segments (`__proto__`, `constructor`, `prototype`).

Learn: [Headless Core](/learn/headless-core#store-machine).

## `compileJsonPointer` {#compileJsonPointer}

```ts signature
export declare function compileJsonPointer(tokens: ReadonlyArray<string>): string;
```

Joins escaped reference tokens into an RFC 6901 JSON Pointer string (`""` when empty).

Learn: [Headless Core](/learn/headless-core#store-machine).

## `getByJsonPointer` {#getByJsonPointer}

```ts signature
export declare function getByJsonPointer(root: unknown, pointer: string): unknown;
```

Safely reads own properties along [`parseJsonPointer`](/reference/core-json-pointer#parseJsonPointer)`(pointer)`. Returns `undefined` when the pointer is invalid or any segment is missing.

Learn: [Headless Core](/learn/headless-core#store-machine).
