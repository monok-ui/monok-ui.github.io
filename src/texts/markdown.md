Pass the whole text so far in `text`, and `streaming` while more is coming. Marks that are half written are completed or held back, so that no stray `**` appears, and finished parts are not drawn again.

It reads headings, lists, tasks, tables, quotes, links and code. Code is shown in colors, as in [CodeBlock](code-block). HTML in the text is shown as text.

`[1]` becomes a link when `sources` has that number. See [Sources](sources) for the list below an answer.

## Safety

Addresses that could run a script are dropped. Pictures are links unless you set `images`: a picture loads by itself, so an address that someone slipped into the text could send what was said to a stranger.

## Accessibility

- Set `headingLevel` to the level that fits your page.
- Wide tables and code scroll on their own and take the focus, so the keyboard can reach all of them.
