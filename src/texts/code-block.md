Use `CodeBlock` to show read-only JSX, TypeScript, or shell snippets with a built-in copy button. For animated typed text, use [Typewriter](typewriter).

Pass the source string through `code`. When a line starts with a recognized shell command (such as `npm`, `yarn`, `pnpm`, `npx`, `node`, `git`, `cd`, `ls`, `mkdir`, `rm`, `cp`, `mv`, or `skills`), the block switches to shell highlighting; otherwise it uses JSX highlighting.

## Copy button

By default `copyable` is `true` and shows a copy button in the corner. It tries `navigator.clipboard.writeText` first and falls back to a temporary `textarea` with `document.execCommand('copy')`. After copying or failing, the button text updates for 2 seconds and `onCopy` fires on success. Replace the labels through `messages`.

## Accessibility

- The wrapper sets `dir="ltr"` so code always reads left to right, even inside right-to-left pages.
- The copy button uses `type="button"` and updates its `aria-label` across `"Copy code"`, `"Code copied"`, and `"Code could not be copied"`.
- Code is rendered inside a `pre` element without a `code` tag.
