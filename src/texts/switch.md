The change should happen the moment the switch moves. If people have to press Save afterwards, use a [Checkbox](checkbox).

Control it with `checked` and `onChange`, or start with `defaultChecked`. `size` sets its size, `loading` shows a spinner inside while a change is applying, and `checkedChildren` / `unCheckedChildren` put short text inside the track.

## Accessibility

- The control is a native button with `role="switch"` and `aria-checked`.
- Name the setting, not the state: pass `aria-label` or `aria-labelledby` ("Quiet hours", not "Quiet hours on").
