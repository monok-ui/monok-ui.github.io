# Build localized numeric inputs without `spinbutton` bugs

Collect bounded decimals and localized quantities reliably across desktop keyboards and iOS VoiceOver using zero-DOM helpers and precision-safe stepping.

Assumes [Headless Core](/learn/headless-core#store-machine) and [DOM & Accessibility](/learn/dom-and-accessibility#ime-and-hotkeys).

## 1. Parse localized strings on commit

Call [`parseLocalizedNumber`](/reference/core-number-field#parseLocalizedNumber) to accept grouping separators, comma decimals, and Unicode minus signs (`−`) without pulling in `Intl` globals:

```ts
import { parseLocalizedNumber } from '@monok-ui/core/number-field';

const euro = parseLocalizedNumber('1.234,50', { decimalSeparator: ',', groupSeparator: '.' });
const negative = parseLocalizedNumber('\u221242');
console.log(euro, negative);
```

## 2. Step cleanly without IEEE-754 drift

Instantiate [`createNumberFieldMachine`](/reference/core-number-field#createNumberFieldMachine) to snap increments cleanly to `step` precision while exposing `role: 'textbox'` and an appropriate `inputMode`:

```ts
import { createNumberFieldMachine } from '@monok-ui/core/number-field';

const machine = createNumberFieldMachine({
  defaultValue: 0.1,
  min: 0,
  max: 1,
  step: 0.2,
});

machine.send({ type: 'INCREMENT' });
console.log(machine.getSnapshot().value, machine.getSnapshot().role, machine.getSnapshot().inputMode);
```

## 3. Mount a framework adapter

On the web, prefer `NumberField` from `@monok-ui/react`, `MkNumberField` from `@monok-ui/vue`, or `MkNumberFieldComponent` from `@monok-ui/angular`, all styled with zero-blur logical CSS from `@monok-ui/design-sculpted-solid/number-field.css`.
