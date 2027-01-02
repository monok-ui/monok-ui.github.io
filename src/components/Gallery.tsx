import { useRef } from 'react';
import type * as React from 'react';
import * as island from '@monok-ui/cozy-island/react';
import * as glass from '@monok-ui/liquid-glass/react';
import * as solid from '@monok-ui/sculpted-solid/react';
import { GlowTile } from '@monok-ui/glow-tile/react';
import { PlayerCard } from '@monok-ui/player-card/react';
import { TrackList } from '@monok-ui/track-list/react';
import { Waveform } from '@monok-ui/waveform/react';

import type { DesignStyle } from '../lib/designs';

const cities = ['Lisbon', 'Lagos', 'Lima', 'London'].map((city) => ({ value: city, label: city }));
const picture =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><rect width="320" height="200" fill="#b7e4d8"/><circle cx="240" cy="55" r="26" fill="#ffd166"/><path d="M0 160 90 90l60 50 50-36 120 70v26H0z" fill="#5fae7b"/></svg>'
  );
const samplePeaks = [0.39, 0.34, 0.29, 0.44, 0.46, 0.43, 0.49, 0.74, 0.64, 0.53, 0.57, 0.45, 0.39, 1, 0.88, 0.75, 0.72, 0.45, 0.5, 0.8, 0.87, 0.71, 0.65, 0.47, 0.79, 0.66, 0.55, 0.89, 0.85, 0.76];

type Previews = Record<string, () => React.ReactElement>;

/** One small scene per component of Sculpted Solid, and of the packages that belong to no style. */
const makePreviews = ({
  Accordion,
  ActionSheet,
  Alert,
  AlertDialog,
  Avatar,
  BackButton,
  Badge,
  Breadcrumb,
  Button,
  Card,
  Checkbox,
  Chip,
  ColorWell,
  Combobox,
  CommandPalette,
  ContextMenu,
  DatePicker,
  Dialog,
  DropdownMenu,
  EditMenu,
  EmptyState,
  Fab,
  FileUpload,
  HoverCard,
  Input,
  List,
  ListIndex,
  ListItem,
  Message,
  MessageBar,
  MessageList,
  NavigationBar,
  Notification,
  NumberInput,
  PageControl,
  Pagination,
  PinInput,
  Popover,
  Progress,
  PullToRefresh,
  RadioGroup,
  ReorderList,
  ScrollEdge,
  SearchField,
  Select,
  Separator,
  Sheet,
  Sidebar,
  Skeleton,
  Slider,
  Spinner,
  Stepper,
  SwipeActions,
  Switch,
  TabBar,
  Table,
  Tabs,
  Textarea,
  Tip,
  Toaster,
  ToggleGroup,
  Toolbar,
  Tooltip,
  WheelDatePicker,
  WheelPicker,
  toast,
}: typeof solid): Previews => ({
  button: () => <Button>Save changes</Button>,
  input: () => (
    <div className="stack">
      <Input label="Name" placeholder="Ada" />
    </div>
  ),
  textarea: () => (
    <div className="stack">
      <Textarea label="Note" rows={2} placeholder="Ring twice" />
    </div>
  ),
  'number-input': () => (
    <div className="stack">
      <NumberInput label="Guests" min={1} max={12} defaultValue={2} />
    </div>
  ),
  'radio-group': () => (
    <RadioGroup
      label="Size"
      items={[
        { value: 's', label: 'Small' },
        { value: 'm', label: 'Medium' },
      ]}
      defaultValue="s"
    />
  ),
  slider: () => (
    <div className="stack">
      <Slider label="Volume" showValue defaultValue={40} />
    </div>
  ),
  checkbox: () => <Checkbox label="Remember me" defaultChecked />,
  switch: () => <Switch label="Quiet hours" defaultChecked />,
  select: () => (
    <div className="stack">
      <Select label="City" items={cities} defaultValue="Lisbon" />
    </div>
  ),
  combobox: () => (
    <div className="stack">
      <Combobox label="City" placeholder="Type L" items={cities} />
    </div>
  ),
  'dropdown-menu': () => (
    <DropdownMenu
      trigger={<Button variant="surface">Actions</Button>}
      items={[
        { id: 'rename', label: 'Rename' },
        { id: 'delete', label: 'Delete', destructive: true },
      ]}
    />
  ),
  popover: () => <Popover trigger={<Button variant="surface">Details</Button>}>Created on 26 December by Dana.</Popover>,
  tooltip: () => (
    <Tooltip content="Copies the link">
      <Button variant="surface">Hover or focus me</Button>
    </Tooltip>
  ),
  dialog: () => (
    <Dialog
      title="Log out?"
      description="Your drafts are saved."
      trigger={<Button variant="surface">Log out</Button>}
      footer={({ close }) => <Button onClick={close}>Log out</Button>}
    />
  ),
  tabs: () => (
    <Tabs
      label="Period"
      items={[
        { value: 'week', label: 'Week', content: '12 orders' },
        { value: 'month', label: 'Month', content: '58 orders' },
      ]}
    />
  ),
  toast: () => (
    <>
      <Button variant="surface" onClick={() => toast.success('Link copied')}>
        Copy link
      </Button>
      <Toaster />
    </>
  ),
  'pin-input': () => <PinInput label="Code" length={4} />,
  'toggle-group': () => (
    <ToggleGroup
      label="View"
      required
      items={[
        { value: 'list', label: 'List' },
        { value: 'board', label: 'Board' },
      ]}
      defaultValue={['list']}
    />
  ),
  'date-picker': () => (
    <div className="stack">
      <DatePicker label="Arrival" defaultValue="2027-01-15" />
    </div>
  ),
  'file-upload': () => (
    <div className="stack">
      <FileUpload label="Attachments" maxFiles={5} />
    </div>
  ),
  alert: () => (
    <div className="stack">
      <Alert title="Your trial ends on Friday" tone="warning" />
    </div>
  ),
  progress: () => (
    <div className="stack">
      <Progress label="Uploading" value={3} max={8} valueText="3 of 8" />
    </div>
  ),
  spinner: () => <Spinner label="Loading messages" />,
  skeleton: () => (
    <div className="stack">
      <Skeleton shape="text" lines={3} />
    </div>
  ),
  card: () => (
    <div className="stack">
      <Card title="Team plan" description="Renews on 1 February">
        Eight of ten seats are in use.
      </Card>
    </div>
  ),
  badge: () => (
    <div className="row">
      <Badge tone="success">Paid</Badge>
      <Badge tone="danger">Overdue</Badge>
    </div>
  ),
  avatar: () => (
    <div className="row">
      <Avatar name="Ada Lovelace" />
      <Avatar name="Grace Hopper" src="/avatar.svg" />
    </div>
  ),
  'empty-state': () => <EmptyState title="No projects yet" description="Create one to get started." />,
  separator: () => (
    <div className="stack">
      <Separator label="or" />
    </div>
  ),
  'context-menu': () => (
    <ContextMenu
      items={[
        { id: 'open', label: 'Open' },
        { id: 'delete', label: 'Delete', destructive: true },
      ]}
    >
      <Button variant="surface">Right-click me</Button>
    </ContextMenu>
  ),
  'command-palette': () => (
    <CommandPalette
      items={[
        { id: 'inbox', label: 'Go to inbox' },
        { id: 'theme', label: 'Change theme' },
      ]}
      trigger={<Button variant="surface">Find a command</Button>}
    />
  ),
  'hover-card': () => (
    <HoverCard trigger={<a href="/market/hover-card/">Ada Lovelace</a>}>Mathematician, London.</HoverCard>
  ),
  'alert-dialog': () => (
    <AlertDialog
      trigger={<Button variant="surface">Delete draft</Button>}
      title="Delete this draft?"
      description="This cannot be undone."
      confirmLabel="Delete"
      destructive
    />
  ),
  sheet: () => (
    <Sheet
      trigger={<Button variant="surface">Filters</Button>}
      title="Filter tasks"
      footer={({ close }) => <Button onClick={close}>Show tasks</Button>}
    >
      <Checkbox label="Only mine" />
    </Sheet>
  ),
  accordion: () => (
    <div className="stack">
      <Accordion
        items={[
          { value: 'a', title: 'Shipping', content: 'Within two days.' },
          { value: 'b', title: 'Returns', content: 'For 30 days.' },
        ]}
      />
    </div>
  ),
  breadcrumb: () => (
    <Breadcrumb aria-label="Example path" items={[{ label: 'Home', href: '/' }, { label: 'Orders', href: '/market/' }, { label: '204' }]} />
  ),
  pagination: () => <Pagination aria-label="Example pages" totalItems={40} defaultPage={2} />,
  stepper: () => (
    <Stepper
      orientation="vertical"
      current={1}
      steps={[
        { id: 'cart', label: 'Cart' },
        { id: 'payment', label: 'Payment' },
      ]}
    />
  ),
  table: () => (
    <div className="stack">
      <Table
        caption="Stock"
        rows={[
          { name: 'Pens', count: 12 },
          { name: 'Paper', count: 4 },
        ]}
        rowKey={(row) => row.name}
        columns={[
          { id: 'name', header: 'Item', accessor: (row) => row.name },
          { id: 'count', header: 'Left', accessor: (row) => row.count, align: 'end' },
        ]}
      />
    </div>
  ),
  'navigation-bar': () => (
    <div className="stack">
      <NavigationBar title="Inbox" subtitle="3 unread" leading={<BackButton label="Home" />} />
    </div>
  ),
  toolbar: () => (
    <Toolbar
      aria-label="Formatting"
      items={[
        [
          { id: 'bold', label: 'Bold', pressed: true },
          { id: 'italic', label: 'Italic' },
        ],
        'spacer',
        [{ id: 'share', label: 'Share' }],
      ]}
    />
  ),
  'tab-bar': () => (
    <div className="stack">
      <TabBar
        aria-label="App"
        defaultValue="home"
        items={[
          { value: 'home', label: 'Home' },
          { value: 'inbox', label: 'Inbox', badge: 3 },
          { value: 'account', label: 'Account' },
        ]}
      />
    </div>
  ),
  sidebar: () => (
    <div style={{ width: '100%', height: 120 }}>
      <Sidebar
        label="Mailboxes"
        defaultOpen={false}
        groups={[
          {
            label: 'Mailboxes',
            items: [
              { value: 'inbox', label: 'Inbox', badge: 4 },
              { value: 'drafts', label: 'Drafts' },
            ],
          },
        ]}
      >
        <Button variant="surface" size="sm">Open menu</Button>
      </Sidebar>
    </div>
  ),
  'search-field': () => (
    <div className="stack">
      <SearchField placeholder="Search cities" aria-label="Search cities" />
    </div>
  ),
  list: () => (
    <div className="stack">
      <List header="Settings">
        <ListItem title="Wi-Fi" value="Studio" chevron />
        <ListItem title="Sign out" destructive />
      </List>
    </div>
  ),
  'list-index': () => (
    <ListIndex
      aria-label="Sections"
      items={['A', 'B', 'C', 'D'].map((letter) => ({ id: letter.toLowerCase(), label: letter }))}
      onSelect={() => {}}
      style={{ height: 96 }}
    />
  ),
  'swipe-actions': () => (
    <div className="stack">
      <div role="list" aria-label="Messages" style={{ borderRadius: 16, overflow: 'hidden' }}>
        <div role="listitem">
          <SwipeActions
            leading={[{ id: 'pin', label: 'Pin', onAction: () => {} }]}
            trailing={[{ id: 'delete', label: 'Delete', destructive: true, onAction: () => {} }]}
          >
            <div style={{ padding: '12px 14px' }}>Budget — swipe row</div>
          </SwipeActions>
        </div>
      </div>
    </div>
  ),
  'reorder-list': () => (
    <div className="stack">
      <ReorderList
        aria-label="Routine"
        items={[
          { id: 'coffee', label: 'Make coffee' },
          { id: 'inbox', label: 'Read inbox' },
        ]}
      />
    </div>
  ),
  'pull-to-refresh': () => (
    <PullToRefresh onRefresh={() => {}} style={{ width: '100%', height: 72 }}>
      <p style={{ margin: 0, padding: 12 }}>Pull down to refresh</p>
    </PullToRefresh>
  ),
  'page-control': () => <PageControl aria-label="Slides" count={5} defaultPage={1} />,
  'scroll-edge': () => (
    <div
      role="region"
      aria-label="Notes"
      tabIndex={0}
      style={{ display: 'flex', flexDirection: 'column', width: '100%', height: 72, overflowY: 'auto' }}
    >
      <p style={{ margin: 0, padding: 12 }}>Note 1</p>
      <p style={{ margin: 0, padding: 12 }}>Note 2</p>
      <p style={{ margin: 0, padding: 12 }}>Note 3</p>
      <ScrollEdge side="top" size={40} />
    </div>
  ),
  chip: () => (
    <div className="row">
      <Chip selected>Design</Chip>
      <Chip>Motion</Chip>
    </div>
  ),
  fab: () => <Fab label="New note" extended position={null} />,
  'action-sheet': () => (
    <ActionSheet
      trigger={<Button variant="surface">Share note</Button>}
      title="Meeting notes"
      items={[
        { id: 'copy', label: 'Copy link' },
        { id: 'delete', label: 'Delete', destructive: true },
      ]}
    />
  ),
  'edit-menu': () => (
    <EditMenu items={[{ id: 'copy', label: 'Copy', onSelect: () => {} }]}>
      <p style={{ margin: 0, fontSize: 13 }}>Select text here</p>
    </EditMenu>
  ),
  tip: () => (
    <div className="stack">
      <Tip inline style={{ inlineSize: '100%' }} title="Quick search" description="Press slash to jump to search." />
    </div>
  ),
  notification: () => (
    <>
      <Button variant="surface">Show banner</Button>
      <Notification title="Dana" time="now" description="Draft is ready." />
    </>
  ),
  'wheel-picker': () => (
    <div className="stack" style={{ maxHeight: 150, overflow: 'hidden' }}>
      <WheelPicker
        aria-label="Duration"
        columns={[
          {
            id: 'h',
            label: 'Hours',
            items: ['1', '2', '3'].map((v) => ({ value: v, label: `${v} h` })),
          },
        ]}
        defaultValue={{ h: '2' }}
      />
    </div>
  ),
  'wheel-date-picker': () => (
    <div className="stack" style={{ maxHeight: 150, overflow: 'hidden' }}>
      <WheelDatePicker aria-label="Date" mode="date" defaultValue="2027-01-15" />
    </div>
  ),
  'color-well': () => <ColorWell label="Accent color" defaultValue="#007AFF" />,
  'message-list': () => (
    <div className="stack">
      <MessageList aria-label="Chat">
        <Message from="other">Ready to ship?</Message>
        <Message from="me">Sending now.</Message>
      </MessageList>
    </div>
  ),
  'message-bar': () => (
    <div className="stack">
      <MessageBar placeholder="Write a message" />
    </div>
  ),
  'player-card': () => (
    <div style={{ width: 'min(100%, 240px)' }}>
      <PlayerCard
        title="Slow Ember"
        subtitle="Mira Vale"
        cover={<img src="/market/ember.jpg" alt="" />}
        playing={false}
        onPlayingChange={() => {}}
        position={48}
        duration={184}
        onSeek={() => {}}
        peaks={samplePeaks}
      />
    </div>
  ),
  waveform: () => (
    <div className="stack">
      <Waveform peaks={samplePeaks} value={48} duration={120} onSeek={() => {}} aria-label="Track position" />
    </div>
  ),
  'track-list': () => (
    <div className="stack">
      <TrackList
        aria-label="Queue"
        tracks={[
          { id: 'ember', title: 'Slow Ember', artist: 'Mira Vale', duration: 184, cover: <img src="/market/ember.jpg" alt="" /> },
          { id: 'tidal', title: 'Tidal Room', artist: 'North Pier', duration: 142, cover: <img src="/market/tidal.jpg" alt="" /> },
        ]}
        currentId="ember"
        playing={false}
        onTrackPress={() => {}}
      />
    </div>
  ),
  'glow-tile': () => (
    <div className="row">
      <GlowTile label="Listen" glow="#e0486e" aria-pressed="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M3 10v4M7.5 7v10M12 4v16M16.5 7v10M21 10v4" />
        </svg>
      </GlowTile>
      <GlowTile label="Mixer" glow="#26b492">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M3 6h10M17 6h4M15 4v4M3 12h4M11 12h10M9 10v4M3 18h10M17 18h4M15 16v4" />
        </svg>
      </GlowTile>
    </div>
  ),
});

/** The styles for React only show their examples. Those that are too large for a card have a small scene here. */
const fromExamples = (files: Record<string, () => React.ReactElement>): Previews =>
  Object.fromEntries(Object.entries(files).map(([file, Example]) => [file.split('/')[2]!, Example]));
const glassPreviews: Previews = {
  ...fromExamples(import.meta.glob<() => React.ReactElement>('../examples/*/basic/react.glass.tsx', { eager: true, import: 'default' })),
  sidebar: () => (
    <div style={{ height: 150 }}>
      <glass.Sidebar aria-label="Music" defaultValue="home">
        <glass.SidebarContent>
          <glass.SidebarMenu>
            {['Home', 'Radio', 'Albums'].map((name) => (
              <glass.SidebarMenuItem key={name}>
                <glass.SidebarMenuButton value={name.toLowerCase()}>{name}</glass.SidebarMenuButton>
              </glass.SidebarMenuItem>
            ))}
          </glass.SidebarMenu>
        </glass.SidebarContent>
      </glass.Sidebar>
    </div>
  ),
  toolbar: () => (
    <glass.Toolbar aria-label="Library" items={[[{ label: 'Day' }, { label: 'Week', pressed: true }, { label: 'Month' }], [{ label: 'Share' }]]} />
  ),
  'scroll-area': () => (
    <div style={{ display: 'flex', width: '100%', height: 136 }}>
      <glass.ScrollArea role="region" aria-label="Cities" tabIndex={0}>
        {cities.concat(cities).map(({ label }, index) => (
          <p key={index} style={{ margin: 0, padding: '8px 4px' }}>{label}</p>
        ))}
      </glass.ScrollArea>
    </div>
  ),
};

const wide = { width: '100%' };
const islandPreviews: Previews = {
  ...fromExamples(import.meta.glob<() => React.ReactElement>('../examples/*/basic/react.island.tsx', { eager: true, import: 'default' })),
  'back-top': () => {
    const box = useRef<HTMLDivElement>(null);
    return (
      <div ref={box} role="region" aria-label="Release notes" tabIndex={0} style={{ ...wide, height: 136, overflowY: 'auto' }}>
        {cities.concat(cities, cities).map(({ label }, index) => (
          <p key={index} style={{ margin: 0, padding: '6px 4px' }}>{label}</p>
        ))}
        <island.BackTop target={() => box.current ?? window} visibilityHeight={40} style={{ position: 'sticky', insetInlineStart: '100%', bottom: 0, width: 'fit-content' }} />
      </div>
    );
  },
  background: () => (
    <island.Background type="sprinkles" style={{ borderRadius: 16, padding: 24 }}>
      <island.Card>On a wallpaper</island.Card>
    </island.Background>
  ),
  calendar: () => (
    <div style={{ ...wide, height: 136, overflow: 'hidden' }}>
      <island.Calendar aria-label="June" defaultValue="2026-06-03" events={[{ title: 'Trip', start: '2026-06-02', end: '2026-06-04' }]} />
    </div>
  ),
  card: () => <island.Card color="app-yellow" pattern="app-yellow">Water the herbs</island.Card>,
  collapse: () => <island.Collapse style={wide} question="Can I export my notes?" answer="Yes, at any time." />,
  divider: () => (
    <div style={{ ...wide, display: 'grid', gap: 24 }}>
      <island.Divider type="wave-yellow" />
      <island.Divider type="ocean-wave" />
    </div>
  ),
  form: () => (
    <island.Form layout="vertical" style={wide}>
      <island.FormItem name="name" label="Name" rules={[{ required: true }]}>
        <island.Input placeholder="Alex" />
      </island.FormItem>
    </island.Form>
  ),
  image: () => <island.Image src={picture} alt="Hills in the sun" width={170} height={106} variant="stamp" stampYear="2026" />,
  'no-data': () => <island.NoData size="small" />,
  pagination: () => <island.Pagination total={50} defaultCurrent={2} />,
  skeleton: () => (
    <div style={wide}>
      <island.Skeleton variant="paragraph" rows={3} />
    </div>
  ),
  table: () => (
    <div style={wide}>
      <island.Table
        columns={[{ title: 'Task', dataIndex: 'task' }, { title: 'Owner', dataIndex: 'owner' }]}
        dataSource={[{ key: 1, task: 'Write draft', owner: 'Alex' }, { key: 2, task: 'Check links', owner: 'Casey' }]}
      />
    </div>
  ),
  time: () => <island.Time />,
  title: () => <island.Title color="app-teal">Weekly menu</island.Title>,
  upload: () => <island.Upload drag />,
};

const solidPreviews = makePreviews(solid);
const previews: Record<DesignStyle['id'], Previews> = { solid: solidPreviews, glass: glassPreviews, island: islandPreviews };

export default function GalleryPreview({ slug, design }: { slug: string; design: DesignStyle['id'] }) {
  const Preview = previews[design][slug] ?? solidPreviews[slug];
  if (!Preview) throw new Error(`No preview for ${slug}`);
  // The key starts the scene afresh in the other style.
  return <Preview key={design} />;
}
