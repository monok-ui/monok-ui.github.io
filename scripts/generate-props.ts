/**
 * Reads the public props of every listed component from the @monok-ui/react source with the
 * TypeScript compiler, so types, defaults and descriptions cannot drift from the code.
 */
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const root = path.resolve(import.meta.dirname, '..');
const source = path.resolve(root, '../monok-ui/packages/react/src');
const output = path.join(root, 'src/generated/props.json');
/** Market components, copied here by generate-market.ts. */
const nocturne = path.join(root, 'src/market/components/monok/nocturne');

/** Interfaces documented on the site, and the component whose defaults apply. */
const targets: Array<{ name: string; file: string; component?: string }> = [
  { name: 'ButtonProps', file: 'button.tsx', component: 'Button' },
  { name: 'InputProps', file: 'input.tsx', component: 'Input' },
  { name: 'TextareaProps', file: 'textarea.tsx', component: 'Textarea' },
  { name: 'NumberInputProps', file: 'number-input.tsx', component: 'NumberInput' },
  { name: 'RadioGroupProps', file: 'radio-group.tsx', component: 'RadioGroup' },
  { name: 'RadioOption', file: 'radio-group.tsx' },
  { name: 'SliderProps', file: 'slider.tsx', component: 'Slider' },
  { name: 'CheckboxProps', file: 'checkbox.tsx', component: 'Checkbox' },
  { name: 'SwitchProps', file: 'switch.tsx', component: 'Switch' },
  { name: 'SelectProps', file: 'select.tsx', component: 'Select' },
  { name: 'SelectItem', file: 'select.tsx' },
  { name: 'ComboboxProps', file: 'combobox.tsx', component: 'Combobox' },
  { name: 'ComboboxItem', file: 'combobox.tsx' },
  { name: 'DropdownMenuProps', file: 'dropdown-menu.tsx', component: 'DropdownMenu' },
  { name: 'DropdownMenuItem', file: 'internal/menu-entries.tsx' },
  { name: 'ContextMenuProps', file: 'context-menu.tsx', component: 'ContextMenu' },
  { name: 'CommandPaletteProps', file: 'command-palette.tsx', component: 'CommandPalette' },
  { name: 'CommandPaletteItem', file: 'command-palette.tsx' },
  { name: 'HoverCardProps', file: 'hover-card.tsx', component: 'HoverCard' },
  { name: 'AlertDialogProps', file: 'alert-dialog.tsx', component: 'AlertDialog' },
  { name: 'SheetProps', file: 'sheet.tsx', component: 'Sheet' },
  { name: 'PopoverProps', file: 'popover.tsx', component: 'Popover' },
  { name: 'TooltipProps', file: 'tooltip.tsx', component: 'Tooltip' },
  { name: 'DialogProps', file: 'dialog.tsx', component: 'Dialog' },
  { name: 'TabsProps', file: 'tabs.tsx', component: 'Tabs' },
  { name: 'TabOption', file: 'tabs.tsx' },
  { name: 'ToasterProps', file: 'toast.tsx', component: 'Toaster' },
  { name: 'ToastOptions', file: '../../core/src/primitives/toast-api.ts' },
  { name: 'PinInputProps', file: 'pin-input.tsx', component: 'PinInput' },
  { name: 'ToggleGroupProps', file: 'toggle-group.tsx', component: 'ToggleGroup' },
  { name: 'ToggleOption', file: 'toggle-group.tsx' },
  { name: 'DatePickerProps', file: 'date-picker.tsx', component: 'DatePicker' },
  { name: 'FileUploadProps', file: 'file-upload.tsx', component: 'FileUpload' },
  { name: 'AlertProps', file: 'alert.tsx', component: 'Alert' },
  { name: 'ProgressProps', file: 'progress.tsx', component: 'Progress' },
  { name: 'SpinnerProps', file: 'spinner.tsx', component: 'Spinner' },
  { name: 'SkeletonProps', file: 'skeleton.tsx', component: 'Skeleton' },
  { name: 'CardProps', file: 'card.tsx', component: 'Card' },
  { name: 'BadgeProps', file: 'badge.tsx', component: 'Badge' },
  { name: 'AvatarProps', file: 'avatar.tsx', component: 'Avatar' },
  { name: 'EmptyStateProps', file: 'empty-state.tsx', component: 'EmptyState' },
  { name: 'SeparatorProps', file: 'separator.tsx', component: 'Separator' },
  { name: 'AccordionProps', file: 'accordion.tsx', component: 'Accordion' },
  { name: 'AccordionOption', file: 'accordion.tsx' },
  { name: 'BreadcrumbProps', file: 'breadcrumb.tsx', component: 'Breadcrumb' },
  { name: 'BreadcrumbItem', file: 'breadcrumb.tsx' },
  { name: 'PaginationProps', file: 'pagination.tsx', component: 'Pagination' },
  { name: 'StepperProps', file: 'stepper.tsx', component: 'Stepper' },
  { name: 'StepperStep', file: 'stepper.tsx' },
  { name: 'TableProps', file: 'table.tsx', component: 'TableInner' },
  { name: 'TableColumn', file: 'table.tsx' },
  { name: 'NavigationBarProps', file: 'navigation-bar.tsx', component: 'NavigationBar' },
  { name: 'BackButtonProps', file: 'navigation-bar.tsx', component: 'BackButton' },
  { name: 'ToolbarProps', file: 'toolbar.tsx', component: 'Toolbar' },
  { name: 'ToolbarItem', file: 'toolbar.tsx' },
  { name: 'TabBarProps', file: 'tab-bar.tsx', component: 'TabBar' },
  { name: 'TabBarItem', file: 'tab-bar.tsx' },
  { name: 'SidebarProps', file: 'sidebar.tsx', component: 'Sidebar' },
  { name: 'SidebarGroup', file: 'sidebar.tsx' },
  { name: 'SidebarItem', file: 'sidebar.tsx' },
  { name: 'SearchFieldProps', file: 'search-field.tsx', component: 'SearchField' },
  { name: 'ListProps', file: 'list.tsx', component: 'List' },
  { name: 'ListItemProps', file: 'list.tsx', component: 'ListItem' },
  { name: 'ListIndexProps', file: 'list-index.tsx', component: 'ListIndex' },
  { name: 'SwipeActionsProps', file: 'swipe-actions.tsx', component: 'SwipeActions' },
  { name: 'SwipeAction', file: 'swipe-actions.tsx' },
  { name: 'ReorderListProps', file: 'reorder-list.tsx', component: 'ReorderList' },
  { name: 'PullToRefreshProps', file: 'pull-to-refresh.tsx', component: 'PullToRefresh' },
  { name: 'PageControlProps', file: 'page-control.tsx', component: 'PageControl' },
  { name: 'ScrollEdgeProps', file: 'scroll-edge.tsx', component: 'ScrollEdge' },
  { name: 'ChipProps', file: 'chip.tsx', component: 'Chip' },
  { name: 'FabProps', file: 'fab.tsx', component: 'Fab' },
  { name: 'FabItem', file: 'fab.tsx' },
  { name: 'ActionSheetProps', file: 'action-sheet.tsx', component: 'ActionSheet' },
  { name: 'EditMenuProps', file: 'edit-menu.tsx', component: 'EditMenu' },
  { name: 'EditMenuItem', file: 'edit-menu.tsx' },
  { name: 'TipProps', file: 'tip.tsx', component: 'Tip' },
  { name: 'TipAction', file: 'tip.tsx' },
  { name: 'NotificationProps', file: 'notification.tsx', component: 'Notification' },
  { name: 'WheelPickerProps', file: 'wheel-picker.tsx', component: 'WheelPicker' },
  { name: 'WheelDatePickerProps', file: 'wheel-date-picker.tsx', component: 'WheelDatePicker' },
  { name: 'ColorWellProps', file: 'color-well.tsx', component: 'ColorWell' },
  { name: 'MessageListProps', file: 'message-list.tsx', component: 'MessageList' },
  { name: 'MessageProps', file: 'message-list.tsx', component: 'Message' },
  { name: 'MessageBarProps', file: 'message-bar.tsx', component: 'MessageBar' },
  { name: 'MonokProviderProps', file: 'provider.tsx', component: 'MonokProvider' },
  { name: 'MonokI18nProviderProps', file: 'i18n.tsx', component: 'MonokI18nProvider' },
  { name: 'PlayerCardProps', file: `${nocturne}/PlayerCard.tsx`, component: 'PlayerCard' },
  { name: 'WaveformProps', file: `${nocturne}/Waveform.tsx`, component: 'Waveform' },
  { name: 'TrackListProps', file: `${nocturne}/TrackList.tsx`, component: 'TrackList' },
  { name: 'Track', file: `${nocturne}/TrackList.tsx` },
  { name: 'GlowTileProps', file: `${nocturne}/GlowTile.tsx`, component: 'GlowTile' },
];

export interface PropDoc {
  name: string;
  type: string;
  required: boolean;
  default: string | null;
  description: string;
}

const program = ts.createProgram(
  [...new Set(targets.map((target) => path.resolve(source, target.file)))],
  {
    jsx: ts.JsxEmit.ReactJSX,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    target: ts.ScriptTarget.ES2022,
    strict: true,
    skipLibCheck: true,
    noEmit: true,
  }
);
const checker = program.getTypeChecker();

function findInterface(file: ts.SourceFile, name: string): ts.InterfaceDeclaration {
  const found = file.statements.find(
    (statement): statement is ts.InterfaceDeclaration =>
      ts.isInterfaceDeclaration(statement) && statement.name.text === name
  );
  if (!found) throw new Error(`${name} is not an interface in ${file.fileName}`);
  return found;
}

/** Default values come from the destructured first parameter of the component function. */
function readDefaults(file: ts.SourceFile, component: string): Map<string, string> {
  const defaults = new Map<string, string>();
  const visit = (node: ts.Node): void => {
    const isComponent =
      (ts.isFunctionExpression(node) || ts.isFunctionDeclaration(node)) &&
      node.name?.text === component;
    if (isComponent) {
      const binding = node.parameters[0]?.name;
      if (binding && ts.isObjectBindingPattern(binding)) {
        for (const element of binding.elements) {
          if (!element.initializer) continue;
          const key = element.propertyName ?? element.name;
          defaults.set(key.getText(file).replace(/^'|'$/g, ''), element.initializer.getText(file));
        }
      }
      return;
    }
    ts.forEachChild(node, visit);
  };
  visit(file);
  return defaults;
}

function describeType(symbol: ts.Symbol, declaration: ts.PropertySignature): string {
  const type = checker.getTypeOfSymbolAtLocation(symbol, declaration);
  const written = declaration.type!.getText();
  // Spell out unions of literals; keep every other type as the author wrote it.
  const members = type.isUnion() ? type.types.filter((t) => !(t.flags & ts.TypeFlags.Undefined)) : [];
  if (members.length > 1 && members.every((t) => t.isStringLiteral())) {
    return members.map((t) => `'${(t as ts.StringLiteralType).value}'`).join(' | ');
  }
  return written.replace(/React\./g, '').replace(/\s+/g, ' ');
}

const result: Record<string, PropDoc[]> = {};
const missing: string[] = [];

for (const target of targets) {
  const file = program.getSourceFile(path.resolve(source, target.file));
  if (!file) throw new Error(`Cannot read ${target.file}. Clone monok-ui next to this repository.`);
  const declaration = findInterface(file, target.name);
  const defaults = target.component ? readDefaults(file, target.component) : new Map();
  const htmlProps = new Set<string>();

  const docs: PropDoc[] = [];
  for (const symbol of checker.getTypeAtLocation(declaration).getProperties()) {
    const property = symbol.declarations?.find(ts.isPropertySignature);
    // Attributes inherited from React's own HTML types are covered by one sentence on the page.
    if (!property || property.getSourceFile().fileName.includes('@types/react')) {
      htmlProps.add(symbol.name);
      continue;
    }
    const description = ts.displayPartsToString(symbol.getDocumentationComment(checker));
    if (!description) missing.push(`${target.name}.${symbol.name}`);
    docs.push({
      name: symbol.name,
      type: describeType(symbol, property),
      required: !(symbol.flags & ts.SymbolFlags.Optional),
      default: defaults.get(symbol.name) ?? null,
      description,
    });
  }
  // Required first, then source order.
  result[target.name] = docs.sort((a, b) => Number(b.required) - Number(a.required));
}

if (missing.length > 0) {
  console.error(`Missing doc comments in @monok-ui/react:\n  ${missing.join('\n  ')}`);
  process.exit(1);
}

fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, `${JSON.stringify(result, null, 2)}\n`);
console.log(`Documented ${Object.values(result).flat().length} props from ${targets.length} types.`);
