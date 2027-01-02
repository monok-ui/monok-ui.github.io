Use `Form` with `Form.Item` (also exported as `FormItem`) and `useForm` to bind fields, validate input, and handle submit and reset events. Place [Input](input), [Select](select), [DatePicker](date-picker), [TimePicker](time-picker), [Checkbox](checkbox), [Radio](radio), [Rate](rate), or other controls inside `Form.Item`.

A `Form.Item` with `name` injects `value` (or `valuePropName`), `onChange` (or `trigger`), `id`, `size`, `disabled`, and `status` when those props are not already set on the child. Field names accept strings, numbers, dot paths such as `"user.name"`, or arrays. Use `Form.Provider` to share a form instance outside a `form` element.

## Validation and layout

Pass `rules` on `Form.Item` for `required`, `whitespace`, `type` (`string`, `number`, `boolean`, `integer`, `float`, `array`, `object`, `email`, `url`, `date`), `min`, `max`, `len`, `pattern`, or async `validator` functions. Rules can also be functions receiving the `form` instance. Validation errors appear on touched fields or after submitting, and stale async results are discarded with `outOfDate: true` in `onFinishFailed`.

Set `layout` to `"horizontal"` (default), `"vertical"`, or `"inline"`, along with `labelAlign`, `labelCol`, `wrapperCol`, `colon`, `requiredMark`, and `size`. Built-in validation messages can be replaced via `messages` on `Form`.

## Accessibility

- `Form` renders a native `form` element, intercepts `onSubmit` and `onReset`, and forwards ref and standard `form` attributes.
- Each labeled `Form.Item` renders a `label` whose `htmlFor` matches the field key injected as `id` onto the child control (unless you pass your own `id`).
- When a field is in the error state, `Form.Item` links the child control to its help container via `aria-errormessage` unless already set.
