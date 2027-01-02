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

/** Which styles have each component. Every style here is for React only. */
const inGlass = new Set([
  'button', 'checkbox', 'combobox', 'context-menu', 'dialog', 'glass', 'input', 'menu', 'modal', 'progress', 'radio-group', 'scroll-area',
  'search-field', 'segmented-control', 'select', 'sheet', 'sidebar', 'slider', 'spinner', 'stepper', 'switch', 'tab-bar', 'toolbar',
  'code-block', 'composer', 'conversation', 'disclosure', 'markdown', 'message', 'message-actions', 'reasoning', 'sources', 'suggestions', 'tool-call', 'tooltip',
]);
const inIsland = new Set([
  'avatar', 'back-top', 'background', 'badge', 'button', 'calendar', 'card', 'carousel', 'checkbox', 'code-block', 'collapse', 'count-up',
  'countdown', 'cursor', 'date-picker', 'divider', 'drawer', 'footer', 'form', 'image', 'input', 'loading', 'modal', 'no-data', 'notification',
  'pagination', 'progress', 'radio', 'rate', 'scrollbar', 'select', 'skeleton', 'switch', 'table', 'tabs', 'tag', 'time', 'time-picker',
  'title', 'tooltip', 'typewriter', 'upload', 'uptime-bar',
  'composer', 'conversation', 'markdown', 'message', 'message-actions', 'reasoning', 'sources', 'suggestions', 'tool-call',
]);

/** The listed components in the Market. Styles are for React only; feature components name their platforms. */
const list: Array<Omit<ComponentEntry, 'platforms' | 'styles'> & { platforms?: string[] }> = [
  { slug: 'button', name: 'Button', category: 'actions', summary: 'Runs an action, and shows progress while it runs.', summaries: { glass: 'Runs an action, and shows a spinner while you say it is loading.' } },
  { slug: 'input', name: 'Input', category: 'forms', summary: 'One line of text with a label, help and error text.', summaries: { glass: 'One line of text on glass, with an icon and a button to clear it.' } },
  { slug: 'checkbox', name: 'Checkbox', category: 'forms', summary: 'Turns one option on or off inside a form.' },
  { slug: 'radio-group', name: 'RadioGroup', category: 'forms', summary: 'Picks one option from a few that all stay visible.' },
  { slug: 'segmented-control', name: 'SegmentedControl', category: 'forms', summary: 'Picks one of a few short options side by side.' },
  { slug: 'switch', name: 'Switch', category: 'forms', summary: 'Changes a setting that applies right away.' },
  { slug: 'slider', name: 'Slider', category: 'forms', summary: 'Picks a number from a range by dragging.' },
  { slug: 'select', name: 'Select', category: 'forms', summary: 'Picks one option from a short list.' },
  { slug: 'combobox', name: 'Combobox', category: 'forms', summary: 'Picks one option from a long list by typing.' },
  { slug: 'date-picker', name: 'DatePicker', category: 'forms', summary: 'Picks one day from a calendar.' },
  { slug: 'menu', name: 'Menu', category: 'overlays', summary: 'Opens a list of actions that grows out of its button.' },
  { slug: 'context-menu', name: 'ContextMenu', category: 'overlays', summary: 'Opens a menu of actions at the pointer.' },
  { slug: 'tooltip', name: 'Tooltip', category: 'overlays', summary: 'Names a control on hover or keyboard focus.' },
  { slug: 'dialog', name: 'Dialog', category: 'overlays', summary: 'Asks for a decision or input before anything else.' },
  { slug: 'modal', name: 'Modal', category: 'overlays', summary: 'Holds a form or longer content over the page.' },
  { slug: 'sheet', name: 'Sheet', category: 'overlays', summary: 'Slides in from an edge of the screen.', summaries: { glass: 'Slides up from the bottom edge, and is dragged between heights.' } },
  { slug: 'tabs', name: 'Tabs', category: 'navigation', summary: 'Switches between panels in the same place.' },
  { slug: 'pagination', name: 'Pagination', category: 'navigation', summary: 'Splits a long list into numbered pages.' },
  { slug: 'stepper', name: 'Stepper', category: 'navigation', summary: 'Shows how far a task with several steps has come.', summaries: { glass: 'Takes a number up or down with two buttons.' } },
  { slug: 'progress', name: 'Progress', category: 'feedback', summary: 'Shows how far a task has come.' },
  { slug: 'spinner', name: 'Spinner', category: 'feedback', summary: 'Shows that something is loading.' },
  { slug: 'skeleton', name: 'Skeleton', category: 'feedback', summary: 'Holds the place of content that is loading.' },
  { slug: 'card', name: 'Card', category: 'layout', summary: 'Groups content and actions that belong together.' },
  { slug: 'glass', name: 'Glass', category: 'layout', summary: 'A surface that bends and frosts what is behind it.' },
  { slug: 'table', name: 'Table', category: 'layout', summary: 'Compares items by the same properties.' },
  { slug: 'badge', name: 'Badge', category: 'feedback', summary: 'Marks something with a short status.' },
  { slug: 'avatar', name: 'Avatar', category: 'layout', summary: 'Shows a person as a picture or initials.' },
  { slug: 'toolbar', name: 'Toolbar', category: 'actions', summary: 'Floats groups of buttons over the page.' },
  { slug: 'tab-bar', name: 'TabBar', category: 'navigation', summary: 'Switches between the main places of an app.' },
  { slug: 'sidebar', name: 'Sidebar', category: 'navigation', summary: 'Lists the places of an app beside the page.' },
  { slug: 'search-field', name: 'SearchField', category: 'forms', summary: 'Takes a search, with Clear and Cancel.', summaries: { glass: 'Takes a search, with a button to clear it.' } },
  { slug: 'scroll-area', name: 'ScrollArea', category: 'layout', summary: 'Scrolls under a bar and softens what passes behind it.' },
  { slug: 'notification', name: 'Notification', category: 'feedback', summary: 'Slides in a message from the top of the screen.' },
  { slug: 'radio', name: 'Radio', category: 'forms', summary: 'Picks one option from a list that stays visible.' },
  { slug: 'time-picker', name: 'TimePicker', category: 'forms', summary: 'Picks a time from columns of hours, minutes and seconds.' },
  { slug: 'rate', name: 'Rate', category: 'forms', summary: 'Takes or shows a rating in stars.' },
  { slug: 'form', name: 'Form', category: 'forms', summary: 'Holds fields together: their values, rules and errors.' },
  { slug: 'upload', name: 'Upload', category: 'forms', summary: 'Takes files, sends them and shows how far they are.' },
  { slug: 'drawer', name: 'Drawer', category: 'overlays', summary: 'Slides a panel in from any edge of the screen.' },
  { slug: 'back-top', name: 'BackTop', category: 'navigation', summary: 'Leads back to the top of a long page.' },
  { slug: 'collapse', name: 'Collapse', category: 'layout', summary: 'Folds an answer away under its question.' },
  { slug: 'calendar', name: 'Calendar', category: 'layout', summary: 'Shows a month with its events.' },
  { slug: 'title', name: 'Title', category: 'layout', summary: 'Sets a heading on a ribbon, a layer or a tab.' },
  { slug: 'divider', name: 'Divider', category: 'layout', summary: 'Separates sections with a line, a wave or a row of icons.' },
  { slug: 'background', name: 'Background', category: 'layout', summary: 'Fills an area with a pattern or a scene.' },
  { slug: 'scrollbar', name: 'Scrollbar', category: 'layout', summary: 'Gives a scrolling area a scrollbar in the style.' },
  { slug: 'cursor', name: 'Cursor', category: 'layout', summary: 'Changes the mouse pointer over an area.' },
  { slug: 'footer', name: 'Footer', category: 'layout', summary: 'Closes a page with a line of copyright.' },
  { slug: 'tag', name: 'Tag', category: 'layout', summary: 'Labels something with a category or a state.' },
  { slug: 'code-block', name: 'CodeBlock', category: 'layout', summary: 'Shows code in colors, with a button to copy it.' },
  { slug: 'loading', name: 'Loading', category: 'feedback', summary: 'Covers the page while something loads.' },
  { slug: 'no-data', name: 'NoData', category: 'feedback', summary: 'Fills an empty place with a picture and a next step.' },
  { slug: 'uptime-bar', name: 'UptimeBar', category: 'feedback', summary: 'Shows how a service did, day by day.' },
  { slug: 'countdown', name: 'Countdown', category: 'feedback', summary: 'Counts down to a moment on rolling digits.' },
  { slug: 'count-up', name: 'CountUp', category: 'feedback', summary: 'Counts up to a number.' },
  { slug: 'time', name: 'Time', category: 'feedback', summary: 'Shows the time and the date, and keeps running.' },
  { slug: 'typewriter', name: 'Typewriter', category: 'feedback', summary: 'Types text out letter by letter.' },
  { slug: 'disclosure', name: 'Disclosure', category: 'layout', summary: 'Folds details away under a heading.' },
  { slug: 'conversation', name: 'Conversation', category: 'chat', summary: 'Holds the messages of a chat and follows the answer as it grows.' },
  { slug: 'message', name: 'Message', category: 'chat', summary: 'Shows what the reader or the assistant said.' },
  { slug: 'message-actions', name: 'MessageActions', category: 'chat', summary: 'Copies, rates or repeats an answer, and steps through its versions.' },
  { slug: 'composer', name: 'Composer', category: 'chat', summary: 'Takes a message and files, and stops an answer.' },
  { slug: 'markdown', name: 'Markdown', category: 'chat', summary: 'Shows the text of an answer, also while it is being written.' },
  { slug: 'reasoning', name: 'Reasoning', category: 'chat', summary: 'Folds away what the model thought before it answered.' },
  { slug: 'tool-call', name: 'ToolCall', category: 'chat', summary: 'Shows a tool the model uses, and asks before it runs.' },
  { slug: 'sources', name: 'Sources', category: 'chat', summary: 'Lists what an answer is based on.' },
  { slug: 'suggestions', name: 'Suggestions', category: 'chat', summary: 'Offers questions to start with.' },
  { slug: 'image', name: 'Image', category: 'media', summary: 'Frames a picture and opens it large.' },
  { slug: 'carousel', name: 'Carousel', category: 'media', summary: 'Shows slides one after another.' },
  { slug: 'player-card', name: 'PlayerCard', category: 'media', summary: 'A standalone music player that fits the width it gets.', platforms: ['react', 'vue', 'angular', 'react-native'], standalone: true },
  { slug: 'waveform', name: 'Waveform', category: 'media', summary: 'A standalone seek bar drawn as the sound itself.', platforms: ['react', 'vue', 'angular', 'react-native'], standalone: true },
  { slug: 'track-list', name: 'TrackList', category: 'media', summary: 'Standalone tracks list with moving bars on the one that plays.', platforms: ['react', 'vue', 'angular', 'react-native'], standalone: true },
  { slug: 'glow-tile', name: 'GlowTile', category: 'actions', summary: 'A standalone icon button lit in its own color.', platforms: ['react', 'vue', 'angular', 'react-native'], standalone: true },
];

export const components: ComponentEntry[] = list.map(({ platforms: given, ...entry }) => {
  const styles: ComponentEntry['styles'] = entry.standalone
    ? {}
    : {
        ...(inIsland.has(entry.slug) ? { island: ['react'] } : {}),
        ...(inGlass.has(entry.slug) ? { glass: ['react'] } : {}),
      };
  const platforms = given ?? ['react'];
  return { ...entry, platforms, styles };
});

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
    title: 'Liquid Glass',
    href: '/liquid-glass/',
    items: [
      { title: 'Overview', href: '/liquid-glass/' },
      ...components.filter(({ styles }) => styles.glass).map(({ name, slug }) => ({ title: name, href: `/liquid-glass/${slug}/` })),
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
