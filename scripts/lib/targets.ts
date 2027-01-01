/**
 * The components and types with a table on the site, and where each platform keeps them.
 *
 * Platforms follow one naming scheme: `SelectProps` in React is `MkSelect` in Vue,
 * `MkSelectComponent` in Angular, `NativeSelectProps` or `SelectProps` in React Native and
 * `mk-select` in uni-app. Only names that break it are written down here.
 */
import fs from 'node:fs';
import path from 'node:path';
import type { Target } from './api.ts';

const packages = path.resolve(import.meta.dirname, '../../../monok-ui/packages');
const worksDir = path.resolve(import.meta.dirname, '../../../monok-ui/components');
const workMap: Record<string, { dir: string; file: string; component: string }> = {
  PlayerCardProps: { dir: 'player-card', file: 'player-card', component: 'PlayerCard' },
  WaveformProps: { dir: 'waveform', file: 'waveform', component: 'Waveform' },
  TrackListProps: { dir: 'track-list', file: 'track-list', component: 'TrackList' },
  Track: { dir: 'track-list', file: 'track-list', component: 'Track' },
  GlowTileProps: { dir: 'glow-tile', file: 'glow-tile', component: 'GlowTile' },
};

/** React types in the order of the site, and the file that declares them. */
const react: Array<[name: string, file: string, component?: string]> = [
  ['ButtonProps', 'button.tsx', 'Button'],
  ['InputProps', 'input.tsx', 'Input'],
  ['TextareaProps', 'textarea.tsx', 'Textarea'],
  ['NumberInputProps', 'number-input.tsx', 'NumberInput'],
  ['RadioGroupProps', 'radio-group.tsx', 'RadioGroup'],
  ['RadioOption', 'radio-group.tsx'],
  ['SliderProps', 'slider.tsx', 'Slider'],
  ['CheckboxProps', 'checkbox.tsx', 'Checkbox'],
  ['SwitchProps', 'switch.tsx', 'Switch'],
  ['SelectProps', 'select.tsx', 'Select'],
  ['SelectItem', 'select.tsx'],
  ['ComboboxProps', 'combobox.tsx', 'Combobox'],
  ['ComboboxItem', 'combobox.tsx'],
  ['DropdownMenuProps', 'dropdown-menu.tsx', 'DropdownMenu'],
  ['DropdownMenuItem', 'internal/menu-entries.tsx'],
  ['ContextMenuProps', 'context-menu.tsx', 'ContextMenu'],
  ['CommandPaletteProps', 'command-palette.tsx', 'CommandPalette'],
  ['CommandPaletteItem', 'command-palette.tsx'],
  ['HoverCardProps', 'hover-card.tsx', 'HoverCard'],
  ['AlertDialogProps', 'alert-dialog.tsx', 'AlertDialog'],
  ['SheetProps', 'sheet.tsx', 'Sheet'],
  ['PopoverProps', 'popover.tsx', 'Popover'],
  ['TooltipProps', 'tooltip.tsx', 'Tooltip'],
  ['DialogProps', 'dialog.tsx', 'Dialog'],
  ['TabsProps', 'tabs.tsx', 'Tabs'],
  ['TabOption', 'tabs.tsx'],
  ['ToasterProps', 'toast.tsx', 'Toaster'],
  ['ToastOptions', '../../core/src/primitives/toast-api.ts'],
  ['PinInputProps', 'pin-input.tsx', 'PinInput'],
  ['ToggleGroupProps', 'toggle-group.tsx', 'ToggleGroup'],
  ['ToggleOption', 'toggle-group.tsx'],
  ['DatePickerProps', 'date-picker.tsx', 'DatePicker'],
  ['FileUploadProps', 'file-upload.tsx', 'FileUpload'],
  ['AlertProps', 'alert.tsx', 'Alert'],
  ['ProgressProps', 'progress.tsx', 'Progress'],
  ['SpinnerProps', 'spinner.tsx', 'Spinner'],
  ['SkeletonProps', 'skeleton.tsx', 'Skeleton'],
  ['CardProps', 'card.tsx', 'Card'],
  ['BadgeProps', 'badge.tsx', 'Badge'],
  ['AvatarProps', 'avatar.tsx', 'Avatar'],
  ['EmptyStateProps', 'empty-state.tsx', 'EmptyState'],
  ['SeparatorProps', 'separator.tsx', 'Separator'],
  ['AccordionProps', 'accordion.tsx', 'Accordion'],
  ['AccordionOption', 'accordion.tsx'],
  ['BreadcrumbProps', 'breadcrumb.tsx', 'Breadcrumb'],
  ['BreadcrumbItem', 'breadcrumb.tsx'],
  ['PaginationProps', 'pagination.tsx', 'Pagination'],
  ['StepperProps', 'stepper.tsx', 'Stepper'],
  ['StepperStep', 'stepper.tsx'],
  ['TableProps', 'table.tsx', 'TableInner'],
  ['TableColumn', 'table.tsx'],
  ['NavigationBarProps', 'navigation-bar.tsx', 'NavigationBar'],
  ['BackButtonProps', 'navigation-bar.tsx', 'BackButton'],
  ['ToolbarProps', 'toolbar.tsx', 'Toolbar'],
  ['ToolbarItem', 'toolbar.tsx'],
  ['TabBarProps', 'tab-bar.tsx', 'TabBar'],
  ['TabBarItem', 'tab-bar.tsx'],
  ['SidebarProps', 'sidebar.tsx', 'Sidebar'],
  ['SidebarGroup', 'sidebar.tsx'],
  ['SidebarItem', 'sidebar.tsx'],
  ['SearchFieldProps', 'search-field.tsx', 'SearchField'],
  ['ListProps', 'list.tsx', 'List'],
  ['ListItemProps', 'list.tsx', 'ListItem'],
  ['ListIndexProps', 'list-index.tsx', 'ListIndex'],
  ['ListIndexItem', '../../core/src/machines/touch.ts'],
  ['SwipeActionsProps', 'swipe-actions.tsx', 'SwipeActions'],
  ['SwipeAction', 'swipe-actions.tsx'],
  ['ReorderListProps', 'reorder-list.tsx', 'ReorderList'],
  ['ReorderListItem', 'reorder-list.tsx'],
  ['PullToRefreshProps', 'pull-to-refresh.tsx', 'PullToRefresh'],
  ['PageControlProps', 'page-control.tsx', 'PageControl'],
  ['ScrollEdgeProps', 'scroll-edge.tsx', 'ScrollEdge'],
  ['ChipProps', 'chip.tsx', 'Chip'],
  ['FabProps', 'fab.tsx', 'Fab'],
  ['FabItem', 'fab.tsx'],
  ['ActionSheetProps', 'action-sheet.tsx', 'ActionSheet'],
  ['ActionSheetItem', 'action-sheet.tsx'],
  ['EditMenuProps', 'edit-menu.tsx', 'EditMenu'],
  ['EditMenuItem', 'edit-menu.tsx'],
  ['TipProps', 'tip.tsx', 'Tip'],
  ['TipAction', 'tip.tsx'],
  ['NotificationProps', 'notification.tsx', 'Notification'],
  ['WheelPickerProps', 'wheel-picker.tsx', 'WheelPicker'],
  ['WheelColumn', '../../core/src/machines/wheel.ts'],
  ['WheelItem', '../../core/src/machines/wheel.ts'],
  ['WheelDatePickerProps', 'wheel-date-picker.tsx', 'WheelDatePicker'],
  ['ColorWellProps', 'color-well.tsx', 'ColorWell'],
  ['MessageListProps', 'message-list.tsx', 'MessageList'],
  ['MessageProps', 'message-list.tsx', 'Message'],
  ['MessageBarProps', 'message-bar.tsx', 'MessageBar'],
  ['PlayerCardProps', path.join(worksDir, 'player-card/src/react/player-card.tsx'), 'PlayerCard'],
  ['WaveformProps', path.join(worksDir, 'waveform/src/react/waveform.tsx'), 'Waveform'],
  ['TrackListProps', path.join(worksDir, 'track-list/src/react/track-list.tsx'), 'TrackList'],
  ['Track', path.join(worksDir, 'track-list/src/react/track-list.tsx')],
  ['GlowTileProps', path.join(worksDir, 'glow-tile/src/react/glow-tile.tsx'), 'GlowTile'],
  ['MonokProviderProps', 'provider.tsx', 'MonokProvider'],
  ['MonokI18nProviderProps', 'i18n.tsx', 'MonokI18nProvider'],
];

/** Names that differ from the scheme. `null`: the platform has no such type. */
const names: Record<string, Partial<Record<'vue' | 'angular' | 'react-native' | 'uni-app', string | null>>> = {
  RadioOption: { 'uni-app': 'MkRadioItem' },
  SelectItem: { 'uni-app': 'MkOption' },
  ComboboxItem: { 'uni-app': 'MkOption' },
  DropdownMenuItem: { vue: 'VueMenuItem', angular: 'MkMenuItem', 'react-native': 'NativeMenuItem', 'uni-app': 'MkMenuEntry' },
  CommandPaletteItem: { vue: 'VueCommandItem', angular: 'MkCommandItem' },
  TabOption: { vue: 'VueTabItem', angular: 'MkTabItem', 'uni-app': 'MkTabItem' },
  ToggleOption: { 'uni-app': 'MkToggleGroupItem' },
  AccordionOption: { vue: 'VueAccordionItem', angular: 'MkAccordionItem', 'uni-app': 'MkAccordionItem' },
  StepperStep: { 'uni-app': 'MkStepperItem' },
  SwipeAction: { angular: 'SwipeActionRef' },
  ActionSheetItem: { vue: 'ActionSheetItemRef', angular: 'ActionSheetItemRef' },
  MonokProviderProps: { vue: 'MonokProvider', angular: 'MonokProviderDirective', 'react-native': 'MonokNativeProviderProps', 'uni-app': 'mk-provider' },
  MonokI18nProviderProps: { vue: 'MonokI18nProvider', angular: null, 'react-native': null, 'uni-app': null },
};

/** The same declaration on every platform. */
const shared = new Set(['ToastOptions', 'ListIndexItem', 'WheelColumn', 'WheelItem']);
/** Files of the custom elements for plain HTML. */
const elements: Record<string, string> = {
  ButtonProps: 'button.ts',
  CheckboxProps: 'checkbox.ts',
  SwitchProps: 'switch.ts',
  DialogProps: 'dialog.ts',
  TabsProps: 'tabs.ts',
  TooltipProps: 'tooltip.ts',
};

type Files = Array<{ file: string; text: string }>;
const read = (folder: string, pattern: RegExp): Files =>
  fs
    .readdirSync(path.join(packages, folder), { recursive: true, encoding: 'utf8' })
    .filter((file) => pattern.test(file) && !/\.(test|spec)\./.test(file))
    .map((file) => ({ file: file.replaceAll('\\', '/'), text: fs.readFileSync(path.join(packages, folder, file), 'utf8') }));

const kebab = (name: string) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
const holds = (files: Files, pattern: (name: string) => RegExp, candidates: string[]) => {
  for (const name of candidates) {
    const found = files.find(({ text }) => pattern(name).test(text));
    if (found) return { file: found.file, name };
  }
  return undefined;
};
const declared = (name: string) => new RegExp(`^export (?:interface|type) ${name}\\b`, 'm');

/** Every table of the site, with its place on each platform. Fails on a name that no longer exists. */
export function findTargets(platformsOf: (name: string) => string[]): Target[] {
  // Vue and Angular use some item types straight from the shared DOM package.
  const dom = read('dom/src', /\.ts$/).map((it) => ({ ...it, file: `../../dom/src/${it.file}` }));
  const vue = [...read('vue/src', /\.ts$/), ...dom];
  const angular = [...read('angular/src', /\.ts$/), ...dom];
  const native = read('react-native/src', /\.tsx?$/);
  const uni = read('mp/sfc', /\.(vue|ts)$/);
  const problems: string[] = [];

  const targets = react.map(([name, file, component]): Target => {
    const work = workMap[name];
    if (work) {
      const isProps = name.endsWith('Props');
      const base = work.component;
      return {
        name,
        react: { file, component: isProps ? base : undefined },
        vue: { file: path.join(worksDir, `${work.dir}/src/vue/${work.file}.ts`), name: isProps ? base : name },
        angular: { file: path.join(worksDir, `${work.dir}/src/angular/${work.file}.ts`), name: isProps ? base : name },
        'react-native': {
          file: path.join(worksDir, `${work.dir}/src/react-native/${work.file}.tsx`),
          name,
          component: isProps ? base : undefined,
        },
      };
    }
    const target: Target = { name, react: { file, component } };
    if (shared.has(name)) return { ...target, react: { file } };
    const isProps = name.endsWith('Props');
    const base = name.replace(/Props$/, '');
    const other = names[name] ?? {};
    const wanted = platformsOf(name);
    const pick = (platform: keyof typeof other, fallback: string[]) => (other[platform] === undefined ? fallback : other[platform] === null ? [] : [other[platform]!]);
    const expect = <T>(platform: string, found: T | undefined, tried: string[]): T | undefined => {
      if (!found && tried.length > 0 && wanted.includes(platform)) problems.push(`${name}: none of ${tried.join(', ')} on ${platform}`);
      return found;
    };

    const vueNames = pick('vue', [isProps ? `Mk${base}` : `Vue${base}`]);
    target.vue = expect(
      'vue',
      isProps ? holds(vue, (it) => new RegExp(`^export const ${it} = `, 'm'), vueNames) : holds(vue, declared, vueNames),
      vueNames
    );
    const angularNames = pick('angular', [isProps ? `Mk${base}${base === 'Tooltip' ? 'Directive' : 'Component'}` : `Mk${base}`]);
    target.angular = expect(
      'angular',
      isProps ? holds(angular, (it) => new RegExp(`^export (?:abstract )?class ${it}\\b`, 'm'), angularNames) : holds(angular, declared, angularNames),
      angularNames
    );
    const nativeNames = pick('react-native', isProps ? [`Native${name}`, name] : [`Native${name}`, name]);
    const typed = holds(native, declared, nativeNames);
    const written = isProps && !typed ? holds(native, (it) => new RegExp(`^export function ${it}\\b`, 'm'), [base]) : undefined;
    const nativeComponent = name === 'MonokProviderProps' ? 'MonokNativeProvider' : base;
    target['react-native'] = expect(
      'react-native',
      typed ? { ...typed, component: isProps ? nativeComponent : undefined } : written && { ...written, component: base },
      nativeNames
    );
    const uniNames = pick('uni-app', [isProps ? `mk-${kebab(base)}` : `Mk${base}`]);
    if (isProps) {
      const tag = uniNames.find((it) => fs.existsSync(path.join(packages, 'mp/sfc', `${it}.vue`)));
      target['uni-app'] = expect('uni-app', tag ? { tag } : undefined, uniNames);
    } else {
      const found = holds(uni, declared, uniNames);
      target['uni-app'] = expect('uni-app', found ? { tag: found.file, type: found.name } : undefined, uniNames);
    }
    if (elements[name]) target.wc = { file: elements[name] };
    return target;
  });
  if (problems.length > 0) throw new Error(`Types that moved or were renamed:\n  ${problems.join('\n  ')}`);
  return targets;
}

/** Types that are the same on every platform, because all of them use the one in core. */
export const isShared = (name: string) => shared.has(name);
