/**
 * How a prop, event or component of React is called on each platform. The names come from the API
 * tables, so a paragraph can never mention something a platform does not have.
 */
import api from '../generated/api.json' with { type: 'json' };
import { platforms } from './platforms.ts';

interface Row {
  name: string;
}
interface Entry {
  name: string;
  tables: Array<{ title: string; rows: Row[] }>;
}
const all = api as Record<string, Record<string, Entry>>;

const kebab = (name: string) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
const lower = (name: string) => name.charAt(0).toLowerCase() + name.slice(1);

/** Angular directives that mark an element. They belong to no single component. */
const directives = new Set(['mkTrigger']);

/** Pairs that no rule covers: `<type>.<React name>`, then the name on each platform. */
const exceptions: Record<string, Partial<Record<string, string>>> = {
  'ButtonProps.onPress': { vue: 'action', angular: 'action', 'uni-app': 'action', wc: 'mk-press' },
  'AlertDialogProps.onConfirm': { vue: 'action', angular: 'action', 'uni-app': 'action' },
  'AlertDialogProps.onError': { 'uni-app': '@error' },
  'AlertProps.onClose': { vue: '@close', angular: '(close)', 'uni-app': '@dismiss' },
  'DialogProps.onOpenChange': { vue: '@openChange', angular: '(closed)', wc: 'mk-open-change' },
  'DialogProps.trigger': { angular: 'mkTrigger' },
  'PopoverProps.initialFocusRef': { vue: 'initialFocus', angular: 'initialFocus' },
  'InputProps.startSlot': { vue: '#start', angular: 'mkStart' },
  'InputProps.endSlot': { vue: '#end', angular: 'mkEnd' },
  'StepperProps.onStepClick': { angular: '(stepClick)', 'uni-app': '@select' },
  'SliderProps.onValueCommit': { vue: '@commit', angular: '(valueCommit)', 'uni-app': '@commit' },
  'FileUploadProps.onFilesChange': { vue: '@change', 'uni-app': '@change' },
  'SearchFieldProps.onSubmit': { angular: '(submitted)' },
  'SearchFieldProps.onCancel': { angular: '(cancelled)' },
  'CardProps.actions': { 'uni-app': '#extra' },
  'TableProps.onSelectionChange': { vue: '@update:selectedKeys', angular: '(selectedKeysChange)', 'uni-app': '@update:selectedKeys' },
};

function names(entry: Entry | undefined, titles: string[]): string[] {
  return entry?.tables.filter((table) => titles.includes(table.title)).flatMap((table) => table.rows.map((row) => row.name)) ?? [];
}

/** The event of a platform that does what `onValueChange` does in React. */
function eventName(platform: string, entry: Entry | undefined, react: string): string | null {
  const base = lower(react.replace(/^on/, ''));
  const events = names(entry, ['Events', 'Outputs']);
  const model = base.replace(/Change$/, '');
  const candidates =
    platform === 'angular'
      ? [base, `${model}Change`, `item${react.slice(2)}`]
      : [base, kebab(base), `update:${model}`, ...(model === 'value' ? ['update:modelValue', 'change'] : []), kebab(model)];
  const found = candidates.find((name) => events.includes(name));
  if (!found) return null;
  return platform === 'angular' ? `(${found})` : platform === 'wc' ? found : `@${found}`;
}

/** `null` when the platform has nothing like it. */
export function nameOn(platform: string, type: string, react: string): string | null {
  const entry = all[type]?.[platform];
  if (platform === 'react') return names(entry, ['Props']).includes(react) ? react : null;
  if (!entry) return null;
  const exception = exceptions[`${type}.${react}`]?.[platform];
  if (exception) {
    // Written by hand, so make sure it is still true.
    const bare = exception.replace(/^v-model:|^[@#([]+|[)\]]+$/g, '');
    const known = entry.tables.flatMap((table) => table.rows.map((row) => row.name));
    if (!known.includes(bare) && !directives.has(bare)) throw new Error(`${platform} has no ${exception}, which names.ts gives for ${type}.${react}`);
    return exception;
  }
  const props = names(entry, ['Props', 'Inputs', 'Attributes']);
  const events = names(entry, ['Events', 'Outputs']);
  if (platform === 'vue' || platform === 'uni-app') {
    if ((react === 'value' || react === 'checked') && props.includes('modelValue')) return 'v-model';
    if (/^on(Value|Checked)Change$/.test(react) && events.includes('update:modelValue')) return 'v-model';
    if (events.includes(`update:${react}`)) return `v-model:${react}`;
  }
  if (platform === 'angular' && events.includes(`${react}Change`)) return `[(${react})]`;
  if (props.includes(react)) return react;
  if (props.includes(`default-${kebab(react)}`)) return `default-${kebab(react)}`;
  if (/^on[A-Z]/.test(react)) return eventName(platform, entry, react);
  const slots = names(entry, ['Slots', 'Templates']);
  if (slots.includes(react)) return platform === 'angular' ? `mkSlot="${react}"` : `#${kebab(react)}`;
  return null;
}

/** How a component is written: `Select`, `MkSelect`, `mk-select`. */
export const componentOn = (platform: string, type: string): string | null => all[type]?.[platform]?.name ?? null;

/** The ways a value is set: `multiple={false}` is `:multiple="false"` in Vue. */
export function writtenOn(platform: string, name: string, value: string | undefined): string {
  if (value === undefined) return name;
  const plain = /^'(.*)'$/.exec(value)?.[1];
  const bare = name.replace(/^v-model:|^[@([]+|[)\]]+$/g, '');
  if (platform === 'react' || platform === 'react-native') return plain !== undefined ? `${name}="${plain}"` : `${name}={${value}}`;
  if (platform === 'angular') return plain !== undefined ? `${bare}="${plain}"` : `[${bare}]="${value}"`;
  if (platform === 'wc') return value === 'true' ? bare : `${bare}="${plain ?? value}"`;
  return plain !== undefined ? `${kebab(bare)}="${plain}"` : `:${kebab(bare)}="${value}"`;
}

export const platformsWith = (type: string, react: string) => platforms.filter(({ id }) => nameOn(id, type, react) !== null).map(({ id }) => id);
