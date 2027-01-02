/**
 * Writes the API tables of every platform to `src/generated/api.json`, and those of the styles for React
 * only to `src/generated/style-api.json`. The types, defaults and descriptions come from the source of each package, so they cannot drift from the code.
 */
import fs from 'node:fs';
import path from 'node:path';
import { platforms } from '../src/lib/platforms.ts';
import { components } from '../src/lib/site.ts';
import { openSources, readApi, undocumented, type Api } from './lib/api.ts';
import { styleTargets } from './lib/styles.ts';
import { findTargets, isShared } from './lib/targets.ts';

const root = path.resolve(import.meta.dirname, '..');
const output = path.join(root, 'src/generated/api.json');
const all = platforms.map((platform) => platform.id);

/** Parts of another component, such as the items of a list, follow the platforms of their owner. */
const owners: Record<string, string> = {
  BackButton: 'NavigationBar', ListItem: 'List', Message: 'MessageList', Toaster: 'Toast', ToastOptions: 'Toast',
  RadioOption: 'RadioGroup', SelectItem: 'Select', ComboboxItem: 'Combobox', DropdownMenuItem: 'DropdownMenu',
  CommandPaletteItem: 'CommandPalette', TabOption: 'Tabs', ToggleOption: 'ToggleGroup', AccordionOption: 'Accordion',
  BreadcrumbItem: 'Breadcrumb', StepperStep: 'Stepper', TableColumn: 'Table', ToolbarItem: 'Toolbar', TabBarItem: 'TabBar',
  SidebarGroup: 'Sidebar', SidebarItem: 'Sidebar', ListIndexItem: 'ListIndex', SwipeAction: 'SwipeActions',
  ReorderListItem: 'ReorderList', FabItem: 'Fab', ActionSheetItem: 'ActionSheet', EditMenuItem: 'EditMenu',
  TipAction: 'Tip', WheelColumn: 'WheelPicker', WheelItem: 'WheelPicker', Track: 'TrackList',
};
function platformsOf(name: string): string[] {
  const base = name.replace(/Props$/, '');
  if (base === 'Theme') return all;
  const component = components.find((it) => it.name === (owners[name] ?? owners[base] ?? base));
  if (!component) throw new Error(`${name} belongs to no component on the site`);
  return component.platforms ?? all;
}

const targets = findTargets(platformsOf);
const ofStyles = styleTargets();
openSources([...targets, ...ofStyles.map(({ target }) => target)]);

const api: Record<string, Record<string, Api>> = {};
const missing: string[] = [];
let rows = 0;
for (const target of targets) {
  const available = platformsOf(target.name);
  for (const platform of all) {
    if (!available.includes(platform)) continue;
    const found = isShared(target.name) ? readApi(target, 'react') : readApi(target, platform);
    if (!found) continue;
    (api[target.name] ??= {})[platform] = found;
    for (const table of found.tables) {
      rows += table.rows.length;
      for (const row of table.rows) if (!row.description) missing.push(`${platform} ${found.name} ${table.title.toLowerCase()}: ${row.name}`);
    }
  }
}

const styleApi: Record<string, Record<string, Api[]>> = {};
for (const { design, slug, target } of ofStyles) {
  const found = readApi(target, 'react')!;
  if (found.tables.length === 0) continue;
  ((styleApi[design] ??= {})[slug] ??= []).push(found);
  for (const row of found.tables.flatMap((table) => table.rows)) {
    rows += 1;
    if (!row.description) missing.push(`${design} ${target.name}: ${row.name}`);
  }
}

const problems = [...new Set([...missing, ...undocumented])];
if (process.argv.includes('--report')) {
  console.log(problems.join('\n'));
  console.log(`\n${problems.length} of ${rows} rows have no description.`);
  process.exit(0);
}
if (problems.length > 0) {
  console.error(`Missing doc comments in monok-ui:\n  ${problems.join('\n  ')}`);
  process.exit(1);
}

fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, `${JSON.stringify(api, null, 2)}\n`);
fs.writeFileSync(path.join(path.dirname(output), 'style-api.json'), `${JSON.stringify(styleApi, null, 2)}\n`);
console.log(`Documented ${rows} rows of ${targets.length + ofStyles.length} types on ${all.length} platforms.`);
