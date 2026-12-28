export interface ComponentEntry {
  slug: string;
  name: string;
  /** One sentence: what it is for. */
  summary: string;
  /** Ids of the platforms that have it. Leave out when all of them do. */
  platforms?: string[];
}

const web = ['react', 'vue', 'angular'];

/** The listed components. A component only goes here once it passes `pnpm run check`. */
export const components: ComponentEntry[] = [
  { slug: 'button', name: 'Button', summary: 'Runs an action, and shows progress while it runs.' },
  { slug: 'input', name: 'Input', summary: 'One line of text with a label, help and error text.' },
  { slug: 'textarea', name: 'Textarea', summary: 'Several lines of text with a label, help and error text.', platforms: web },
  { slug: 'number-input', name: 'NumberInput', summary: 'Takes an exact number, with buttons to step it.', platforms: web },
  { slug: 'pin-input', name: 'PinInput', summary: 'Takes a short code, such as one sent by text message.', platforms: web },
  { slug: 'checkbox', name: 'Checkbox', summary: 'Turns one option on or off inside a form.' },
  { slug: 'radio-group', name: 'RadioGroup', summary: 'Picks one option from a few that all stay visible.', platforms: web },
  { slug: 'toggle-group', name: 'ToggleGroup', summary: 'Switches a view or a format with a row of buttons.', platforms: web },
  { slug: 'switch', name: 'Switch', summary: 'Changes a setting that applies right away.' },
  { slug: 'slider', name: 'Slider', summary: 'Picks a number from a range by dragging.', platforms: web },
  { slug: 'select', name: 'Select', summary: 'Picks one option from a short list.' },
  { slug: 'combobox', name: 'Combobox', summary: 'Picks one option from a long list by typing.' },
  { slug: 'date-picker', name: 'DatePicker', summary: 'Picks one day from a calendar.', platforms: web },
  { slug: 'file-upload', name: 'FileUpload', summary: 'Takes files by drop or from the file dialog.', platforms: web },
  { slug: 'dropdown-menu', name: 'DropdownMenu', summary: 'Opens a list of actions from a button.' },
  { slug: 'context-menu', name: 'ContextMenu', summary: 'Opens a menu of actions at the pointer.', platforms: web },
  { slug: 'command-palette', name: 'CommandPalette', summary: 'Finds and runs any command from the keyboard.', platforms: web },
  { slug: 'popover', name: 'Popover', summary: 'Shows interactive content next to a button.' },
  { slug: 'tooltip', name: 'Tooltip', summary: 'Names a control on hover or keyboard focus.' },
  { slug: 'hover-card', name: 'HoverCard', summary: 'Previews what a link leads to.', platforms: web },
  { slug: 'dialog', name: 'Dialog', summary: 'Asks for a decision or input before anything else.' },
  { slug: 'alert-dialog', name: 'AlertDialog', summary: 'Asks before something that cannot be undone.', platforms: web },
  { slug: 'sheet', name: 'Sheet', summary: 'Slides in from an edge of the screen.', platforms: web },
  { slug: 'tabs', name: 'Tabs', summary: 'Switches between panels in the same place.' },
  { slug: 'accordion', name: 'Accordion', summary: 'Opens and closes sections under their headings.', platforms: web },
  { slug: 'breadcrumb', name: 'Breadcrumb', summary: 'Shows where a page belongs and leads back.', platforms: web },
  { slug: 'pagination', name: 'Pagination', summary: 'Splits a long list into numbered pages.', platforms: web },
  { slug: 'stepper', name: 'Stepper', summary: 'Shows how far a task with several steps has come.', platforms: web },
  { slug: 'toast', name: 'Toast', summary: 'Confirms what just happened, then leaves.' },
  { slug: 'alert', name: 'Alert', summary: 'Explains a problem or a result on the page.', platforms: web },
  { slug: 'progress', name: 'Progress', summary: 'Shows how far a task has come.', platforms: web },
  { slug: 'spinner', name: 'Spinner', summary: 'Shows that something is loading.', platforms: web },
  { slug: 'skeleton', name: 'Skeleton', summary: 'Holds the place of content that is loading.', platforms: web },
  { slug: 'card', name: 'Card', summary: 'Groups content and actions that belong together.', platforms: web },
  { slug: 'table', name: 'Table', summary: 'Compares items by the same properties.', platforms: web },
  { slug: 'badge', name: 'Badge', summary: 'Marks something with a short status.', platforms: web },
  { slug: 'avatar', name: 'Avatar', summary: 'Shows a person as a picture or initials.', platforms: web },
  { slug: 'empty-state', name: 'EmptyState', summary: 'Explains an empty list and offers a next step.', platforms: web },
  { slug: 'separator', name: 'Separator', summary: 'Divides groups of content with a line.', platforms: web },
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
