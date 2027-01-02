import './overview.css';
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import {
  Check,
  ChevronDown,
  Clock,
  Copy,
  Disc3,
  Home,
  Layers,
  LayoutGrid,
  List,
  MousePointer2,
  Plus,
  Radio,
  Search,
  Share,
  User,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  Button,
  Checkbox,
  Glass,
  Input,
  Progress,
  RadioGroup,
  ScrollArea,
  SearchField,
  SegmentedControl,
  Select,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  Slider,
  Spinner,
  Stepper,
  Switch,
  TabBar,
  Toolbar,
  ToolbarTitle,
} from '@monok-ui/liquid-glass/react';
import { glassComponents, install } from '../../lib/liquid-glass';
import { repository } from '../../lib/site';
import { ModeSwitch } from './ModeSwitch';

const big = (h: number, font: number, pad: number) =>
  ({
    '--mk-glass-control-size': `${h}px`,
    '--mk-glass-control-font': `${font}px`,
    '--mk-glass-control-pad': `${pad}px`,
  }) as CSSProperties;

/** The slider as it looks while held: the thumb lifted into a refracting lens. */
function HeldSlider() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const timer = setTimeout(() => {
      box.current?.querySelector('input')?.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    }, 500);
    return () => clearTimeout(timer);
  }, []);
  return (
    <div ref={box} className="lg-p-slider">
      <Slider aria-label="Volume" defaultValue={66} />
    </div>
  );
}

/** The switch held so its thumb lifts into a lens. Guards pointer capture for synthetic events. */
function HeldSwitch() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const timer = setTimeout(() => {
      const btn = box.current?.querySelector('button');
      if (!btn) return;
      const capture = btn.setPointerCapture;
      btn.setPointerCapture = () => {};
      try {
        btn.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, isPrimary: true, button: 0, pointerId: 1 }));
      } finally {
        btn.setPointerCapture = capture;
      }
    }, 500);
    return () => clearTimeout(timer);
  }, []);
  return (
    <div ref={box} className="lg-p-switch">
      <Switch aria-label="Wi-Fi" defaultChecked />
    </div>
  );
}

/** Scroll area pre-scrolled slightly so notes visibly soften under the floating toolbar. */
function ScrolledPreview() {
  const view = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (view.current) view.current.scrollTop = 70;
  }, []);
  const notes = [
    ['Morning walk', 'Glass bends what scrolls under it.'],
    ['Reading list', 'Content softens behind the bar.'],
    ['Studio notes', 'A line fades in once scrolled.'],
    ['Weekend trip', 'Scrollbar starts below the bar.'],
  ];
  return (
    <div className="lg-p-scroll">
      <Toolbar
        aria-label="Notes"
        style={{ position: 'absolute', inset: '0 0 auto', zIndex: 1, padding: '10px 10px 6px' }}
        items={[
          <ToolbarTitle title="Notes" />,
          'spacer',
          [{ label: 'New note', icon: <Plus size={16} strokeWidth={1.6} aria-hidden /> }],
        ]}
      />
      <ScrollArea ref={view} bar={52} tabIndex={-1} aria-label="All notes">
        <div className="lg-p-scroll-list">
          {notes.map(([title, body]) => (
            <div key={title} className="lg-p-scroll-row">
              <strong>{title}</strong>
              <span>{body}</span>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}

const sidebarRows = [
  ['home', 'Home', Home],
  ['radio', 'Radio', Radio],
  ['recent', 'Recently Added', Clock],
  ['albums', 'Albums', Disc3],
] as const;

function MenuRows({ items }: { items: string[] }) {
  return (
    <Glass variant="regular" className="lg-p-menu">
      {items.map((row, i) =>
        row === '-' ? (
          <hr key={i} />
        ) : (
          <span key={i} className={i === 0 ? 'on' : row.startsWith('!') ? 'red' : undefined}>
            {row.replace('!', '')}
          </span>
        ),
      )}
    </Glass>
  );
}

const pieces: Record<string, ReactNode> = {
  button: (
    <div className="lg-p-button">
      <Button style={big(76, 27, 36)}>Cancel</Button>
      <Button variant="filled" style={big(76, 27, 36)}>
        Continue
      </Button>
      <Button aria-label="Add" icon={<Plus />} style={big(76, 27, 36)} />
    </div>
  ),
  slider: <HeldSlider />,
  'tab-bar': (
    <div className="lg-p-tabs">
      <TabBar
        aria-label="Sections"
        defaultValue="home"
        items={[
          { value: 'home', label: 'Home', icon: <Home size={20} aria-hidden /> },
          { value: 'search', label: 'Search', icon: <Search size={20} aria-hidden /> },
          { value: 'library', label: 'Library', icon: <Layers size={20} aria-hidden /> },
        ]}
      />
    </div>
  ),
  menu: <MenuRows items={['Rename', 'Duplicate', '-', '!Delete']} />,
  dialog: (
    <Glass variant="regular" className="lg-p-dialog">
      <b>Delete Notes?</b>
      <p>This item will be deleted immediately. You can&apos;t undo this action.</p>
      <div>
        <Button>Cancel</Button>
        <Button destructive>Delete</Button>
      </div>
    </Glass>
  ),
  sidebar: (
    <div className="lg-p-sidebar">
      <SidebarProvider breakpoint={0} shortcut={false} style={{ height: '100%', minHeight: 0 }}>
        <Sidebar aria-label="Music" collapsible="none" defaultValue="home">
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Library</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {sidebarRows.map(([id, label, Icon]) => (
                    <SidebarMenuItem key={id}>
                      <SidebarMenuButton value={id}>
                        <Icon size={16} aria-hidden />
                        <span>{label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
      </SidebarProvider>
    </div>
  ),
  toolbar: (
    <div className="lg-p-toolbar">
      <Toolbar
        aria-label="Library"
        items={[
          [
            { label: 'Back', icon: <ChevronLeft size={18} strokeWidth={1.6} aria-hidden /> },
            { label: 'Forward', icon: <ChevronRight size={18} strokeWidth={1.6} aria-hidden />, disabled: true },
          ],
          'spacer',
          [
            { label: 'Grid', icon: <LayoutGrid size={18} strokeWidth={1.6} aria-hidden />, pressed: true },
            { label: 'List', icon: <List size={18} strokeWidth={1.6} aria-hidden /> },
          ],
          [
            { label: 'Share', icon: <Share size={18} strokeWidth={1.6} aria-hidden /> },
            { label: 'Add', icon: <Plus size={18} strokeWidth={1.6} aria-hidden /> },
          ],
        ]}
      />
    </div>
  ),
  switch: <HeldSwitch />,
  'segmented-control': (
    <div className="lg-p-segmented">
      <SegmentedControl
        aria-label="Range"
        defaultValue="week"
        items={[
          { value: 'day', label: 'Day' },
          { value: 'week', label: 'Week' },
          { value: 'month', label: 'Month' },
        ]}
      />
    </div>
  ),
  select: (
    <div className="lg-p-select">
      <Select
        aria-label="Appearance"
        defaultValue="auto"
        items={[
          { value: 'auto', label: 'Automatic' },
          { value: 'light', label: 'Light' },
          { value: 'dark', label: 'Dark' },
        ]}
      />
    </div>
  ),
  combobox: (
    <div className="lg-p-combobox">
      <div className="lg-p-combobox-field">
        <Input aria-label="City" defaultValue="Lisbon" />
        <ChevronDown className="lg-p-combobox-chev" size={16} strokeWidth={1.75} aria-hidden />
      </div>
      <Glass variant="regular" className="lg-p-combobox-list">
        <span className="on">Berlin</span>
        <span className="chosen">
          Lisbon
          <Check size={15} strokeWidth={2} aria-hidden />
        </span>
        <span>London</span>
        <span>Paris</span>
      </Glass>
    </div>
  ),
  'context-menu': (
    <div className="lg-p-context">
      <MousePointer2 size={24} fill="#fff" stroke="#15171b" strokeWidth={1.4} aria-hidden />
      <MenuRows items={['Open', 'Get Info', 'Rename', '-', '!Move to Trash']} />
    </div>
  ),
  input: (
    <div className="lg-p-input">
      <Input
        aria-label="Name"
        placeholder="Name"
        defaultValue="Clara Lin"
        icon={<User size={16} strokeWidth={1.75} aria-hidden />}
      />
    </div>
  ),
  'search-field': (
    <div className="lg-p-search">
      <SearchField aria-label="Search" placeholder="Search albums" />
    </div>
  ),
  stepper: (
    <div className="lg-p-stepper">
      <Stepper aria-label="Copies" defaultValue={3} min={1} max={10} style={big(46, 20, 16)} />
    </div>
  ),
  modal: (
    <div className="lg-p-modal-wrap">
      <Glass variant="regular" className="lg-p-modal">
        <b>New project</b>
        <Input aria-label="Name" placeholder="Name" />
        <Input aria-label="Description" placeholder="Description" />
        <div className="lg-p-line">
          Share with my team
          <Switch aria-label="Share" defaultChecked />
        </div>
        <div className="lg-p-end">
          <Button>Cancel</Button>
          <Button variant="filled">Create</Button>
        </div>
      </Glass>
    </div>
  ),
  sheet: (
    <div className="lg-p-sheet-wrap">
      <Glass variant="regular" className="lg-p-sheet">
        <i />
        <b>Share album</b>
        <p>Anyone with the link can see these photos.</p>
        <div className="lg-p-line">
          Allow comments
          <Switch aria-label="Comments" defaultChecked />
        </div>
        <div className="lg-p-end">
          <Button>Cancel</Button>
          <Button variant="filled">Copy link</Button>
        </div>
      </Glass>
    </div>
  ),
  'scroll-area': <ScrolledPreview />,
  checkbox: (
    <Glass variant="regular" className="lg-p-check-card">
      <label>
        <Checkbox defaultChecked /> Show hidden files
      </label>
      <label>
        <Checkbox /> Keep folders on top
      </label>
      <label>
        <Checkbox indeterminate /> Sync all albums
      </label>
    </Glass>
  ),
  'radio-group': (
    <Glass variant="regular" className="lg-p-radio-card">
      <RadioGroup
        aria-label="Appearance"
        defaultValue="auto"
        items={[
          { value: 'light', label: 'Light' },
          { value: 'dark', label: 'Dark' },
          { value: 'auto', label: 'Automatic' },
        ]}
      />
    </Glass>
  ),
  progress: (
    <Glass variant="regular" className="lg-p-progress-card">
      <div className="lg-p-progress-row">
        <span>Uploading…</span>
        <span>62%</span>
      </div>
      <Progress aria-label="Uploading" value={0.62} />
      <Progress aria-label="Connecting" />
    </Glass>
  ),
  spinner: (
    <Glass variant="regular" className="lg-p-spinner-card">
      <Spinner size="sm" />
      <Spinner />
      <Spinner size="lg" />
    </Glass>
  ),
  glass: (
    <div className="lg-p-glass-row">
      <Glass variant="regular" className="lg-p-glass-tile">
        <strong>Regular</strong>
        <span>Frosted</span>
      </Glass>
      <Glass variant="clear" className="lg-p-glass-tile">
        <strong>Clear</strong>
        <span>See-through</span>
      </Glass>
      <Glass className="lg-p-glass-tile">
        <strong>Default</strong>
        <span>For controls</span>
      </Glass>
    </div>
  ),
};

for (const component of glassComponents) {
  if (!pieces[component.slug]) {
    throw new Error(`Missing Liquid Glass overview piece for "${component.slug}"`);
  }
}

export function Overview() {
  const [done, setDone] = useState(false);
  const grid = useRef<HTMLElement>(null);

  // Pieces are composed for a 500px-wide stage and scale cleanly with the grid column width.
  useLayoutEffect(() => {
    const box = grid.current;
    if (!box) return;
    const fit = () => {
      const stage = box.querySelector<HTMLElement>('.lg-stage');
      if (stage) box.style.setProperty('--fit', String(stage.offsetWidth / 500));
    };
    const watch = new ResizeObserver(fit);
    fit();
    watch.observe(box);
    return () => watch.disconnect();
  }, []);

  const copyInstall = () => {
    void navigator.clipboard.writeText(install).then(() => {
      setDone(true);
      setTimeout(() => setDone(false), 1400);
    });
  };

  return (
    <div className="lg-page">
      <nav className="lg-top" aria-label="Site">
        <a className="lg-brand" href="/">
          Monok UI
        </a>
        <div className="lg-top-links">
          <a href="/start/">Get started</a>
          <a href="/market/">Market</a>
          <a href={repository}>GitHub</a>
          <div className="lg-mode">
            <ModeSwitch />
          </div>
        </div>
      </nav>

      <header className="lg-head">
        <h1>Liquid Glass</h1>
        <p className="lg-lead">React components made of glass that bends, frosts and lights what is behind it.</p>
        <div className="lg-install">
          <button type="button" className="lg-pill" onClick={copyInstall}>
            <code>{install}</code>
            {done ? <Check size={16} aria-label="Copied" /> : <Copy size={16} aria-label="Copy" />}
          </button>
          <p className="lg-note">
            Not on npm yet. <a href="/start/">Build it from source</a>.
          </p>
        </div>
      </header>

      <main className="lg-grid" ref={grid}>
        {glassComponents.map((c) => (
          <a key={c.slug} href={c.href}>
            <div className="lg-stage" data-theme="light">
              <div className="lg-art" data-mk-glass-backdrop="">
                <img src={`/liquid-glass/${c.slug}.jpg`} alt="" />
              </div>
              <div className="lg-piece" inert>
                {pieces[c.slug]}
              </div>
            </div>
            <h2>{c.name}</h2>
            <p>{c.summary}</p>
          </a>
        ))}
      </main>
    </div>
  );
}
