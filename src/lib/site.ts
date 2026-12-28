import { collections } from './market.ts';

export interface ComponentEntry {
  slug: string;
  name: string;
  /** One sentence: what it is for. */
  summary: string;
  /** Ids of the platforms that have it. Leave out when all of them do. */
  platforms?: string[];
}

const web = ['react', 'vue', 'angular'];
const native = [...web, 'react-native'];
const apps = [...native, 'uni-app'];

/** The listed components. A component only goes here once it passes `pnpm run check`. */
export const components: ComponentEntry[] = [
  { slug: 'button', name: 'Button', summary: 'Runs an action, and shows progress while it runs.' },
  { slug: 'input', name: 'Input', summary: 'One line of text with a label, help and error text.' },
  { slug: 'textarea', name: 'Textarea', summary: 'Several lines of text with a label, help and error text.', platforms: apps },
  { slug: 'number-input', name: 'NumberInput', summary: 'Takes an exact number, with buttons to step it.', platforms: apps },
  { slug: 'pin-input', name: 'PinInput', summary: 'Takes a short code, such as one sent by text message.', platforms: apps },
  { slug: 'checkbox', name: 'Checkbox', summary: 'Turns one option on or off inside a form.' },
  { slug: 'radio-group', name: 'RadioGroup', summary: 'Picks one option from a few that all stay visible.', platforms: apps },
  { slug: 'toggle-group', name: 'ToggleGroup', summary: 'Switches a view or a format with a row of buttons.', platforms: apps },
  { slug: 'switch', name: 'Switch', summary: 'Changes a setting that applies right away.' },
  { slug: 'slider', name: 'Slider', summary: 'Picks a number from a range by dragging.', platforms: apps },
  { slug: 'select', name: 'Select', summary: 'Picks one option from a short list.' },
  { slug: 'combobox', name: 'Combobox', summary: 'Picks one option from a long list by typing.' },
  { slug: 'date-picker', name: 'DatePicker', summary: 'Picks one day from a calendar.', platforms: apps },
  { slug: 'file-upload', name: 'FileUpload', summary: 'Takes files by drop or from the file dialog.', platforms: apps },
  { slug: 'dropdown-menu', name: 'DropdownMenu', summary: 'Opens a list of actions from a button.' },
  { slug: 'context-menu', name: 'ContextMenu', summary: 'Opens a menu of actions at the pointer.', platforms: apps },
  { slug: 'command-palette', name: 'CommandPalette', summary: 'Finds and runs any command from the keyboard.', platforms: native },
  { slug: 'popover', name: 'Popover', summary: 'Shows interactive content next to a button.' },
  { slug: 'tooltip', name: 'Tooltip', summary: 'Names a control on hover or keyboard focus.' },
  { slug: 'hover-card', name: 'HoverCard', summary: 'Previews what a link leads to.', platforms: web },
  { slug: 'dialog', name: 'Dialog', summary: 'Asks for a decision or input before anything else.' },
  { slug: 'alert-dialog', name: 'AlertDialog', summary: 'Asks before something that cannot be undone.', platforms: apps },
  { slug: 'sheet', name: 'Sheet', summary: 'Slides in from an edge of the screen.', platforms: apps },
  { slug: 'tabs', name: 'Tabs', summary: 'Switches between panels in the same place.' },
  { slug: 'accordion', name: 'Accordion', summary: 'Opens and closes sections under their headings.', platforms: apps },
  { slug: 'breadcrumb', name: 'Breadcrumb', summary: 'Shows where a page belongs and leads back.', platforms: apps },
  { slug: 'pagination', name: 'Pagination', summary: 'Splits a long list into numbered pages.', platforms: apps },
  { slug: 'stepper', name: 'Stepper', summary: 'Shows how far a task with several steps has come.', platforms: apps },
  { slug: 'toast', name: 'Toast', summary: 'Confirms what just happened, then leaves.' },
  { slug: 'alert', name: 'Alert', summary: 'Explains a problem or a result on the page.', platforms: apps },
  { slug: 'progress', name: 'Progress', summary: 'Shows how far a task has come.', platforms: apps },
  { slug: 'spinner', name: 'Spinner', summary: 'Shows that something is loading.', platforms: apps },
  { slug: 'skeleton', name: 'Skeleton', summary: 'Holds the place of content that is loading.', platforms: apps },
  { slug: 'card', name: 'Card', summary: 'Groups content and actions that belong together.', platforms: apps },
  { slug: 'table', name: 'Table', summary: 'Compares items by the same properties.', platforms: apps },
  { slug: 'badge', name: 'Badge', summary: 'Marks something with a short status.', platforms: apps },
  { slug: 'avatar', name: 'Avatar', summary: 'Shows a person as a picture or initials.', platforms: apps },
  { slug: 'empty-state', name: 'EmptyState', summary: 'Explains an empty list and offers a next step.', platforms: apps },
  { slug: 'separator', name: 'Separator', summary: 'Divides groups of content with a line.', platforms: apps },
  { slug: 'navigation-bar', name: 'NavigationBar', summary: 'Names the page and leads back.', platforms: apps },
  { slug: 'toolbar', name: 'Toolbar', summary: 'Floats groups of buttons over the page.', platforms: apps },
  { slug: 'tab-bar', name: 'TabBar', summary: 'Switches between the main places of an app.', platforms: apps },
  { slug: 'sidebar', name: 'Sidebar', summary: 'Lists the places of an app beside the page.', platforms: apps },
  { slug: 'search-field', name: 'SearchField', summary: 'Takes a search, with Clear and Cancel.', platforms: apps },
  { slug: 'list', name: 'List', summary: 'Shows rows with icons, values and controls.', platforms: apps },
  { slug: 'list-index', name: 'ListIndex', summary: 'Jumps to a letter in a long list.', platforms: apps },
  { slug: 'swipe-actions', name: 'SwipeActions', summary: 'Hides actions beside a row until it is swiped.', platforms: apps },
  { slug: 'reorder-list', name: 'ReorderList', summary: 'Puts rows into another order by dragging.', platforms: apps },
  { slug: 'pull-to-refresh', name: 'PullToRefresh', summary: 'Loads a scrolling area again when it is pulled down.', platforms: apps },
  { slug: 'page-control', name: 'PageControl', summary: 'Shows which of a few swiped pages is on screen.', platforms: apps },
  { slug: 'scroll-edge', name: 'ScrollEdge', summary: 'Softens what scrolls under a floating bar.', platforms: native },
  { slug: 'chip', name: 'Chip', summary: 'Marks a filter or a choice that can be removed.', platforms: apps },
  { slug: 'fab', name: 'Fab', summary: 'Keeps the main action of a page in reach.', platforms: apps },
  { slug: 'action-sheet', name: 'ActionSheet', summary: 'Offers a few choices from the bottom of the screen.', platforms: apps },
  { slug: 'edit-menu', name: 'EditMenu', summary: 'Shows actions above selected text.', platforms: native },
  { slug: 'tip', name: 'Tip', summary: 'Points at something new, with a short hint.', platforms: apps },
  { slug: 'notification', name: 'Notification', summary: 'Slides in a message from the top of the screen.', platforms: apps },
  { slug: 'wheel-picker', name: 'WheelPicker', summary: 'Picks values on columns that turn like a wheel.', platforms: apps },
  { slug: 'wheel-date-picker', name: 'WheelDatePicker', summary: 'Picks a date or a time on wheels.', platforms: apps },
  { slug: 'color-well', name: 'ColorWell', summary: 'Picks a color from swatches or the system picker.', platforms: apps },
  { slug: 'message-list', name: 'MessageList', summary: 'Shows a chat in bubbles, with the newest at the end.', platforms: apps },
  { slug: 'message-bar', name: 'MessageBar', summary: 'Takes the next message of a chat.', platforms: apps },
];

export interface NavItem {
  title: string;
  href: string;
}

export interface Section {
  title: string;
  href: string;
  items: NavItem[];
}

export const sections: Section[] = [
  {
    title: 'Start',
    href: '/start/',
    items: [
      { title: 'Get started', href: '/start/' },
      { title: 'Platforms', href: '/start/platforms/' },
      { title: 'Build a form', href: '/start/forms/' },
      { title: 'Languages and RTL', href: '/start/languages/' },
    ],
  },
  {
    title: 'Market',
    href: '/market/',
    items: [
      { title: 'Overview', href: '/market/' },
      { title: 'How it works', href: '/market/about/' },
      // The components are left out: they are found on the overview.
      ...collections.map(({ id, name }) => ({ title: name, href: `/market/${id}/` })),
    ],
  },
  {
    title: 'Components',
    href: '/components/',
    items: [
      { title: 'All components', href: '/components/' },
      ...components.map(({ name, slug }) => ({ title: name, href: `/components/${slug}/` })),
    ],
  },
  {
    title: 'Theming',
    href: '/theming/',
    items: [
      { title: 'Themes and dark mode', href: '/theming/' },
      { title: 'Tokens', href: '/theming/tokens/' },
    ],
  },
  {
    title: 'Advanced',
    href: '/advanced/',
    items: [
      { title: 'How it fits together', href: '/advanced/' },
      { title: 'State machines', href: '/advanced/state-machines/' },
      { title: 'Command line', href: '/advanced/cli/' },
      { title: 'AI agents', href: '/advanced/mcp/' },
    ],
  },
];

export const repository = 'https://github.com/monok-ui/monok-ui';
export const docsRepository = 'https://github.com/monok-ui/monok-ui.github.io';

export function sectionFor(pathname: string): Section | undefined {
  return sections.find((section) => pathname.startsWith(section.href));
}
