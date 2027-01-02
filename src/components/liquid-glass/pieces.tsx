import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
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
} from 'lucide-react';
import {
  Button,
  Checkbox,
  CodeBlock,
  Composer,
  Disclosure,
  Glass,
  Input,
  Markdown,
  Message,
  MessageActions,
  Progress,
  RadioGroup,
  Reasoning,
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
  Sources,
  Spinner,
  Stepper,
  Suggestions,
  Switch,
  TabBar,
  ToolCall,
  Toolbar,
  ToolbarTitle,
} from '@monok-ui/liquid-glass/react';
import { glassComponents } from '../../lib/liquid-glass';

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

export const pieces: Record<string, ReactNode> = {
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
  conversation: (
    <div className="lg-p-sheet-of-paper lg-p-conversation">
      <Message from="user">When is low tide?</Message>
      <Message from="assistant">At 16:42. The sand is widest for three hours around it.</Message>
      <Composer placeholder="Ask about the sea" />
    </div>
  ),
  composer: (
    <div className="lg-p-composer">
      <Composer attachable defaultValue="Plan a walk on the beach" />
    </div>
  ),
  message: (
    <div className="lg-p-sheet-of-paper">
      <Message from="user">Can I walk there on Saturday?</Message>
      <Message from="assistant">Yes, from about 15:00. Be back on the path by 19:00.</Message>
    </div>
  ),
  markdown: (
    <div className="lg-p-sheet-of-paper">
      <Markdown text={'Go on **Saturday at 15:00**.\n\n| Time | Water |\n| --- | ---: |\n| 15:00 | 0.9 m |\n| 16:42 | 0.3 m |\n\n- Shoes that may get wet\n- A *light* jacket'} />
    </div>
  ),
  'tool-call': (
    <div className="lg-p-sheet-of-paper lg-p-flush">
      <ToolCall name="look_up_tides" title="Look up the tides" status="approval" input={{ station: 'North Beach' }} onApprove={() => {}} onDeny={() => {}} />
    </div>
  ),
  reasoning: (
    <div className="lg-p-sheet-of-paper">
      <Reasoning duration={6} defaultOpen>
        Low tide is at 16:42 and the sun sets at 20:10. That leaves about three hours of light.
      </Reasoning>
    </div>
  ),
  sources: (
    <div className="lg-p-sheet-of-paper">
      <Sources
        defaultOpen
        sources={[
          { id: '1', title: 'Tides and Water Levels', description: 'How the Moon moves the sea.' },
          { id: '2', title: 'Field notes, spring', description: 'Heights at North Beach.' },
        ]}
      />
    </div>
  ),
  suggestions: (
    <div className="lg-p-sheet-of-paper">
      <Suggestions items={['Why two high tides?', 'Plan a walk', 'Explain spring tides']} onSelect={() => {}} />
    </div>
  ),
  'message-actions': (
    <Glass variant="regular" className="lg-p-actions">
      <MessageActions text="Low tide is at 16:42." onRegenerate={() => {}} defaultFeedback="up" branch={{ index: 0, count: 2, onChange: () => {} }} />
    </Glass>
  ),
  'code-block': (
    <div className="lg-p-sheet-of-paper lg-p-flush">
      <CodeBlock language="ts" title="tides.ts" code={'const low = levels.reduce(\n  (a, b) => (b.height < a.height ? b : a),\n);\n\nconsole.log(`Low at ${low.time}`);'} />
    </div>
  ),
  tooltip: (
    <div className="lg-p-tooltip">
      <Glass variant="regular" className="lg-p-tip">Share</Glass>
      <Button aria-label="Share" icon={<Share />} style={big(64, 22, 24)} />
    </div>
  ),
  disclosure: (
    <Glass variant="regular" className="lg-p-disclosure">
      <Disclosure title="Advanced" defaultOpen>
        Heights are measured from the lowest water of the year.
      </Disclosure>
    </Glass>
  ),
};

for (const component of glassComponents) {
  if (!pieces[component.slug]) {
    throw new Error(`Missing Liquid Glass overview piece for "${component.slug}"`);
  }
}
