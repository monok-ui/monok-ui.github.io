import type { DesignStyle } from './designs.ts';

export const categories = {
  forms: 'Forms & Inputs',
  overlays: 'Overlays & Menus',
  navigation: 'Navigation',
  feedback: 'Feedback & Status',
  layout: 'Layout & Data',
  media: 'Media & Audio',
  actions: 'Actions',
  chat: 'Chat',
} as const;

export type ComponentCategory = keyof typeof categories;

export interface ComponentEntry {
  slug: string;
  name: string;
  /** One sentence: what it is for. */
  summary: string;
  /** Primary market category for filtering. */
  category: ComponentCategory;
  /** Ids of the platforms that have it, in any style. */
  platforms: string[];
  /** The styles that have it, each with its platforms. Empty for a package of its own. */
  styles: Partial<Record<DesignStyle['id'], string[]>>;
  /** What it is for in another style, where that is something else. */
  summaries?: Partial<Record<DesignStyle['id'], string>>;
  /** True when the component is a package of its own and belongs to no style. */
  standalone?: boolean;
}

const web = ['react', 'vue', 'angular'];
const native = [...web, 'react-native'];
const apps = native;

/** What the styles for React only have. */
const onReact: Record<Exclude<DesignStyle['id'], 'solid'>, Set<string>> = {
  glass: new Set([
    'button', 'checkbox', 'combobox', 'context-menu', 'dialog', 'glass', 'input', 'menu', 'modal', 'progress', 'radio-group', 'scroll-area',
    'search-field', 'segmented-control', 'select', 'sheet', 'sidebar', 'slider', 'spinner', 'stepper', 'switch', 'tab-bar', 'toolbar',
  ]),
  island: new Set([
    'avatar', 'back-top', 'background', 'badge', 'button', 'calendar', 'card', 'carousel', 'checkbox', 'code-block', 'collapse', 'count-up',
    'countdown', 'cursor', 'date-picker', 'divider', 'drawer', 'footer', 'form', 'image', 'input', 'loading', 'modal', 'no-data', 'notification',
    'pagination', 'progress', 'radio', 'rate', 'scrollbar', 'select', 'skeleton', 'switch', 'table', 'tabs', 'tag', 'time', 'time-picker',
    'title', 'tooltip', 'typewriter', 'upload', 'uptime-bar',
  ]),
};

/** The listed components in the Market. Without `platforms`, every app platform has it. With `reactOnly`, Sculpted Solid lacks it. */
const list: Array<Omit<ComponentEntry, 'platforms' | 'styles'> & { platforms?: string[]; reactOnly?: true }> = [
  { slug: 'button', name: 'Button', category: 'actions', summary: 'Runs an action, and shows progress while it runs.', summaries: { glass: 'Runs an action, and shows a spinner while you say it is loading.' } },
  { slug: 'input', name: 'Input', category: 'forms', summary: 'One line of text with a label, help and error text.', summaries: { glass: 'One line of text on glass, with an icon and a button to clear it.' } },
  { slug: 'textarea', name: 'Textarea', category: 'forms', summary: 'Several lines of text with a label, help and error text.' },
  { slug: 'number-input', name: 'NumberInput', category: 'forms', summary: 'Takes an exact number, with buttons to step it.' },
  { slug: 'pin-input', name: 'PinInput', category: 'forms', summary: 'Takes a short code, such as one sent by text message.' },
  { slug: 'checkbox', name: 'Checkbox', category: 'forms', summary: 'Turns one option on or off inside a form.' },
  { slug: 'radio-group', name: 'RadioGroup', category: 'forms', summary: 'Picks one option from a few that all stay visible.' },
  { slug: 'toggle-group', name: 'ToggleGroup', category: 'forms', summary: 'Switches a view or a format with a row of buttons.' },
  { slug: 'segmented-control', name: 'SegmentedControl', category: 'forms', summary: 'Picks one of a few short options side by side.', reactOnly: true },
  { slug: 'switch', name: 'Switch', category: 'forms', summary: 'Changes a setting that applies right away.' },
  { slug: 'slider', name: 'Slider', category: 'forms', summary: 'Picks a number from a range by dragging.' },
  { slug: 'select', name: 'Select', category: 'forms', summary: 'Picks one option from a short list.' },
  { slug: 'combobox', name: 'Combobox', category: 'forms', summary: 'Picks one option from a long list by typing.' },
  { slug: 'date-picker', name: 'DatePicker', category: 'forms', summary: 'Picks one day from a calendar.' },
  { slug: 'file-upload', name: 'FileUpload', category: 'forms', summary: 'Takes files by drop or from the file dialog.' },
  { slug: 'dropdown-menu', name: 'DropdownMenu', category: 'overlays', summary: 'Opens a list of actions from a button.' },
  { slug: 'menu', name: 'Menu', category: 'overlays', summary: 'Opens a list of actions that grows out of its button.', reactOnly: true },
  { slug: 'context-menu', name: 'ContextMenu', category: 'overlays', summary: 'Opens a menu of actions at the pointer.' },
  { slug: 'command-palette', name: 'CommandPalette', category: 'overlays', summary: 'Finds and runs any command from the keyboard.', platforms: native },
  { slug: 'popover', name: 'Popover', category: 'overlays', summary: 'Shows interactive content next to a button.' },
  { slug: 'tooltip', name: 'Tooltip', category: 'overlays', summary: 'Names a control on hover or keyboard focus.' },
  { slug: 'hover-card', name: 'HoverCard', category: 'overlays', summary: 'Previews what a link leads to.', platforms: web },
  { slug: 'dialog', name: 'Dialog', category: 'overlays', summary: 'Asks for a decision or input before anything else.' },
  { slug: 'modal', name: 'Modal', category: 'overlays', summary: 'Holds a form or longer content over the page.', reactOnly: true },
  { slug: 'alert-dialog', name: 'AlertDialog', category: 'overlays', summary: 'Asks before something that cannot be undone.' },
  { slug: 'sheet', name: 'Sheet', category: 'overlays', summary: 'Slides in from an edge of the screen.', summaries: { glass: 'Slides up from the bottom edge, and is dragged between heights.' } },
  { slug: 'tabs', name: 'Tabs', category: 'navigation', summary: 'Switches between panels in the same place.' },
  { slug: 'accordion', name: 'Accordion', category: 'layout', summary: 'Opens and closes sections under their headings.' },
  { slug: 'breadcrumb', name: 'Breadcrumb', category: 'navigation', summary: 'Shows where a page belongs and leads back.' },
  { slug: 'pagination', name: 'Pagination', category: 'navigation', summary: 'Splits a long list into numbered pages.' },
  { slug: 'stepper', name: 'Stepper', category: 'navigation', summary: 'Shows how far a task with several steps has come.', summaries: { glass: 'Takes a number up or down with two buttons.' } },
  { slug: 'toast', name: 'Toast', category: 'feedback', summary: 'Confirms what just happened, then leaves.' },
  { slug: 'alert', name: 'Alert', category: 'feedback', summary: 'Explains a problem or a result on the page.' },
  { slug: 'progress', name: 'Progress', category: 'feedback', summary: 'Shows how far a task has come.' },
  { slug: 'spinner', name: 'Spinner', category: 'feedback', summary: 'Shows that something is loading.' },
  { slug: 'skeleton', name: 'Skeleton', category: 'feedback', summary: 'Holds the place of content that is loading.' },
  { slug: 'card', name: 'Card', category: 'layout', summary: 'Groups content and actions that belong together.' },
  { slug: 'glass', name: 'Glass', category: 'layout', summary: 'A surface that bends and frosts what is behind it.', reactOnly: true },
  { slug: 'table', name: 'Table', category: 'layout', summary: 'Compares items by the same properties.' },
  { slug: 'badge', name: 'Badge', category: 'feedback', summary: 'Marks something with a short status.' },
  { slug: 'avatar', name: 'Avatar', category: 'layout', summary: 'Shows a person as a picture or initials.' },
  { slug: 'empty-state', name: 'EmptyState', category: 'feedback', summary: 'Explains an empty list and offers a next step.' },
  { slug: 'separator', name: 'Separator', category: 'layout', summary: 'Divides groups of content with a line.' },
  { slug: 'navigation-bar', name: 'NavigationBar', category: 'navigation', summary: 'Names the page and leads back.' },
  { slug: 'toolbar', name: 'Toolbar', category: 'actions', summary: 'Floats groups of buttons over the page.' },
  { slug: 'tab-bar', name: 'TabBar', category: 'navigation', summary: 'Switches between the main places of an app.' },
  { slug: 'sidebar', name: 'Sidebar', category: 'navigation', summary: 'Lists the places of an app beside the page.' },
  { slug: 'search-field', name: 'SearchField', category: 'forms', summary: 'Takes a search, with Clear and Cancel.', summaries: { glass: 'Takes a search, with a button to clear it.' } },
  { slug: 'list', name: 'List', category: 'layout', summary: 'Shows rows with icons, values and controls.' },
  { slug: 'list-index', name: 'ListIndex', category: 'navigation', summary: 'Jumps to a letter in a long list.' },
  { slug: 'swipe-actions', name: 'SwipeActions', category: 'actions', summary: 'Hides actions beside a row until it is swiped.' },
  { slug: 'reorder-list', name: 'ReorderList', category: 'layout', summary: 'Puts rows into another order by dragging.' },
  { slug: 'pull-to-refresh', name: 'PullToRefresh', category: 'feedback', summary: 'Loads a scrolling area again when it is pulled down.' },
  { slug: 'page-control', name: 'PageControl', category: 'navigation', summary: 'Shows which of a few swiped pages is on screen.' },
  { slug: 'scroll-edge', name: 'ScrollEdge', category: 'layout', summary: 'Softens what scrolls under a floating bar.', platforms: native },
  { slug: 'scroll-area', name: 'ScrollArea', category: 'layout', summary: 'Scrolls under a bar and softens what passes behind it.', reactOnly: true },
  { slug: 'chip', name: 'Chip', category: 'actions', summary: 'Marks a filter or a choice that can be removed.' },
  { slug: 'fab', name: 'Fab', category: 'actions', summary: 'Keeps the main action of a page in reach.' },
  { slug: 'action-sheet', name: 'ActionSheet', category: 'overlays', summary: 'Offers a few choices from the bottom of the screen.' },
  { slug: 'edit-menu', name: 'EditMenu', category: 'overlays', summary: 'Shows actions above selected text.', platforms: native },
  { slug: 'tip', name: 'Tip', category: 'overlays', summary: 'Points at something new, with a short hint.' },
  { slug: 'notification', name: 'Notification', category: 'feedback', summary: 'Slides in a message from the top of the screen.' },
  { slug: 'wheel-picker', name: 'WheelPicker', category: 'forms', summary: 'Picks values on columns that turn like a wheel.' },
  { slug: 'wheel-date-picker', name: 'WheelDatePicker', category: 'forms', summary: 'Picks a date or a time on wheels.' },
  { slug: 'color-well', name: 'ColorWell', category: 'forms', summary: 'Picks a color from swatches or the system picker.' },
  { slug: 'message-list', name: 'MessageList', category: 'chat', summary: 'Shows a chat in bubbles, with the newest at the end.' },
  { slug: 'message-bar', name: 'MessageBar', category: 'chat', summary: 'Takes the next message of a chat.' },
  { slug: 'radio', name: 'Radio', category: 'forms', summary: 'Picks one option from a list that stays visible.', reactOnly: true },
  { slug: 'time-picker', name: 'TimePicker', category: 'forms', summary: 'Picks a time from columns of hours, minutes and seconds.', reactOnly: true },
  { slug: 'rate', name: 'Rate', category: 'forms', summary: 'Takes or shows a rating in stars.', reactOnly: true },
  { slug: 'form', name: 'Form', category: 'forms', summary: 'Holds fields together: their values, rules and errors.', reactOnly: true },
  { slug: 'upload', name: 'Upload', category: 'forms', summary: 'Takes files, sends them and shows how far they are.', reactOnly: true },
  { slug: 'drawer', name: 'Drawer', category: 'overlays', summary: 'Slides a panel in from any edge of the screen.', reactOnly: true },
  { slug: 'back-top', name: 'BackTop', category: 'navigation', summary: 'Leads back to the top of a long page.', reactOnly: true },
  { slug: 'collapse', name: 'Collapse', category: 'layout', summary: 'Folds an answer away under its question.', reactOnly: true },
  { slug: 'calendar', name: 'Calendar', category: 'layout', summary: 'Shows a month with its events.', reactOnly: true },
  { slug: 'title', name: 'Title', category: 'layout', summary: 'Sets a heading on a ribbon, a layer or a tab.', reactOnly: true },
  { slug: 'divider', name: 'Divider', category: 'layout', summary: 'Separates sections with a line, a wave or a row of icons.', reactOnly: true },
  { slug: 'background', name: 'Background', category: 'layout', summary: 'Fills an area with a pattern or a scene.', reactOnly: true },
  { slug: 'scrollbar', name: 'Scrollbar', category: 'layout', summary: 'Gives a scrolling area a scrollbar in the style.', reactOnly: true },
  { slug: 'cursor', name: 'Cursor', category: 'layout', summary: 'Changes the mouse pointer over an area.', reactOnly: true },
  { slug: 'footer', name: 'Footer', category: 'layout', summary: 'Closes a page with a line of copyright.', reactOnly: true },
  { slug: 'tag', name: 'Tag', category: 'layout', summary: 'Labels something with a category or a state.', reactOnly: true },
  { slug: 'code-block', name: 'CodeBlock', category: 'layout', summary: 'Shows code in colors, with a button to copy it.', reactOnly: true },
  { slug: 'loading', name: 'Loading', category: 'feedback', summary: 'Covers the page while something loads.', reactOnly: true },
  { slug: 'no-data', name: 'NoData', category: 'feedback', summary: 'Fills an empty place with a picture and a next step.', reactOnly: true },
  { slug: 'uptime-bar', name: 'UptimeBar', category: 'feedback', summary: 'Shows how a service did, day by day.', reactOnly: true },
  { slug: 'countdown', name: 'Countdown', category: 'feedback', summary: 'Counts down to a moment on rolling digits.', reactOnly: true },
  { slug: 'count-up', name: 'CountUp', category: 'feedback', summary: 'Counts up to a number.', reactOnly: true },
  { slug: 'time', name: 'Time', category: 'feedback', summary: 'Shows the time and the date, and keeps running.', reactOnly: true },
  { slug: 'typewriter', name: 'Typewriter', category: 'feedback', summary: 'Types text out letter by letter.', reactOnly: true },
  { slug: 'image', name: 'Image', category: 'media', summary: 'Frames a picture and opens it large.', reactOnly: true },
  { slug: 'carousel', name: 'Carousel', category: 'media', summary: 'Shows slides one after another.', reactOnly: true },
  { slug: 'player-card', name: 'PlayerCard', category: 'media', summary: 'A standalone music player that fits the width it gets.', platforms: ['react', 'vue', 'angular', 'react-native'], standalone: true },
  { slug: 'waveform', name: 'Waveform', category: 'media', summary: 'A standalone seek bar drawn as the sound itself.', platforms: ['react', 'vue', 'angular', 'react-native'], standalone: true },
  { slug: 'track-list', name: 'TrackList', category: 'media', summary: 'Standalone tracks list with moving bars on the one that plays.', platforms: ['react', 'vue', 'angular', 'react-native'], standalone: true },
  { slug: 'glow-tile', name: 'GlowTile', category: 'actions', summary: 'A standalone icon button lit in its own color.', platforms: ['react', 'vue', 'angular', 'react-native'], standalone: true },
];

export const components: ComponentEntry[] = list.map(({ reactOnly, platforms = reactOnly ? ['react'] : apps, ...entry }) => ({
  ...entry,
  platforms,
  styles: entry.standalone
    ? {}
    : {
        ...(reactOnly ? {} : { solid: platforms }),
        ...Object.fromEntries(Object.entries(onReact).flatMap(([id, slugs]) => (slugs.has(entry.slug) ? [[id, ['react']]] : []))),
      },
}));

export interface NavItem {
  title: string;
  href: string;
  /** Ids of the platforms the page is about. Without it, all of them. */
  platforms?: string[];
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
      { title: 'Text and RTL', href: '/start/languages/' },
    ],
  },
  {
    title: 'Market',
    href: '/market/',
    items: [
      { title: 'All components', href: '/market/' },
      ...components.map(({ name, slug, platforms }) => ({
        title: name,
        href: `/market/${slug}/`,
        platforms,
      })),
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
