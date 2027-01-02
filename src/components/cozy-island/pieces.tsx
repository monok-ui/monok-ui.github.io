import { useEffect, useState, type ReactNode } from 'react';
import { BellIcon, CircleCheckIcon, MailIcon, PlusIcon, SearchIcon, StarIcon, XIcon } from 'lucide-react';
import {
  Avatar, AvatarGroup, BackTop, Background, Badge, Button, Calendar, Card, Carousel, Checkbox, CodeBlock, Collapse, Composer, Countdown, CountUp, Cursor,
  DatePicker, Divider, Footer, Form, FormItem, Image, Input, Loading, Markdown, Message, MessageActions, NoData, Pagination, Progress, Radio, Rate, Reasoning,
  Scrollbar, Select, Skeleton, SkeletonAvatar, Sources, Suggestions, Switch, Table, Tabs, Tag, Time, TimePicker, Title, ToolCall, Typewriter, Upload, UptimeBar,
} from '@monok-ui/cozy-island/react';
import { islandComponents } from '../../lib/cozy-island';

const drawing = (body: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${body}</svg>`)}`;
const face = (back: string, hair: string, shirt: string) =>
  drawing(`<rect width="64" height="64" fill="${back}"/><path d="M8 64c2-17 46-17 48 0z" fill="${shirt}"/><circle cx="32" cy="29" r="14" fill="#fbd9b8"/><path d="M17 28c-1-20 31-20 30 0-5-7-24-9-30 0z" fill="${hair}"/>`);
const faces = [face('#bfe4f2', '#794f27', '#e8604f'), face('#ffe08a', '#3a2c20', '#19a99c'), face('#fcd3d2', '#c8763f', '#5b7fc4')];
const hills = drawing('<rect width="64" height="64" fill="#b7e4d8"/><circle cx="46" cy="16" r="7" fill="#ffd166"/><path d="M0 50 18 30l12 14 10-9 24 18v11H0z" fill="#5fae7b"/>');

/** It starts in the browser: the server cannot know how late it is there. */
function Soon() {
  const [end, setEnd] = useState<number | null>(null);
  useEffect(() => setEnd(Date.now() + 754_000), []);
  return end === null ? null : <Countdown value={end} format="HH:mm:ss" variant="island" bordered />;
}

/** One small scene for each component. What only opens over a page, such as Modal, is drawn as it looks when it is open. */
const pieces: Record<string, ReactNode> = {
  avatar: (
    <div style={{ zoom: 1.55 }}>
      <AvatarGroup size="large" maxCount={3}>
        {faces.map((src, index) => <Avatar key={src} src={src} alt={`Neighbor ${index + 1}`} />)}
        <Avatar>AR</Avatar>
        <Avatar>BL</Avatar>
      </AvatarGroup>
    </div>
  ),
  'back-top': <div className="ci-p-top"><BackTop visibilityHeight={-1} /></div>,
  background: (
    <div style={{ width: 230 }}>
      <Background type="sprinkles" style={{ padding: 34, borderRadius: 26, boxShadow: '0 5px 0 var(--ci-paper-edge)' }}>
        <Card>On a wallpaper</Card>
      </Background>
    </div>
  ),
  badge: (
    <div className="ci-row" style={{ gap: 26, zoom: 1.25 }}>
      <Badge count={12} aria-label="12 alerts">
        <Button aria-label="Alerts" icon={<BellIcon size={18} aria-hidden />} />
      </Badge>
      <Badge dot color="app-orange">
        <Button aria-label="Messages" icon={<MailIcon size={18} aria-hidden />} />
      </Badge>
    </div>
  ),
  button: (
    <div className="ci-row">
      <Button type="primary" size="large">Save</Button>
      <Button size="large" icon={<PlusIcon size={17} aria-hidden />}>Add note</Button>
    </div>
  ),
  calendar: (
    <div className="ci-p-calendar">
      <Calendar aria-label="June" defaultValue="2026-06-15" defaultPanelValue="2026-06" events={[{ title: 'Trip', start: '2026-06-15', end: '2026-06-17', color: 'amber' }]} style={{ width: 430 }} />
    </div>
  ),
  card: (
    <div style={{ width: 210, rotate: '-8deg' }}>
      <Card color="app-yellow" pattern="app-yellow">
        <b>For the picnic</b>
        <br />
        Apples, bread and a blanket.
      </Card>
    </div>
  ),
  carousel: (
    <div style={{ width: 290 }}>
      <Carousel aria-label="Rides" loop>
        {[['Big wheel', 'Opens at noon'], ['Boat swing', 'Hold on tight']].map(([title, text]) => (
          <div key={title} style={{ display: 'grid', alignContent: 'center', minHeight: 150, paddingBottom: 30, textAlign: 'center' }}>
            <b style={{ fontSize: 20 }}>{title}</b>
            <span>{text}</span>
          </div>
        ))}
      </Carousel>
    </div>
  ),
  checkbox: (
    <div className="ci-paper">
      <Checkbox aria-label="Pack" direction="vertical" defaultValue={['hat', 'basket']} options={[{ label: 'Sun hat', value: 'hat' }, { label: 'Picnic basket', value: 'basket' }, { label: 'Umbrella', value: 'umbrella' }]} />
    </div>
  ),
  'code-block': <div style={{ width: 290 }}><CodeBlock language="ts" code={"const gems = cave\n  .filter((it) => it.shines)\n  .map((it) => it.name);"} /></div>,
  collapse: <div style={{ width: 290 }}><Collapse defaultExpanded question="Is there a campfire?" answer="Every evening, next to the red tent." /></div>,
  composer: <Composer attachable placeholder="Write to the island" style={{ width: 310 }} />,
  conversation: (
    <div style={{ display: 'grid', gap: 12, width: 300 }}>
      <Message from="user">Coming over?</Message>
      <Message from="assistant">On my way across the bridge!</Message>
    </div>
  ),
  'count-up': <div style={{ zoom: 1.5 }}><CountUp isCounting start={0} end={1284} duration={2} thousandsSeparator="," variant="island" bordered /></div>,
  countdown: <Soon />,
  cursor: (
    <div className="ci-row" style={{ gap: 34 }}>
      <Cursor><span className="ci-p-cursor" /></Cursor>
      <Cursor type="raindrop"><span className="ci-p-cursor" /></Cursor>
    </div>
  ),
  'date-picker': <div className="ci-paper" style={{ width: 240 }}><DatePicker aria-label="Blossom" defaultValue="2026-04-02" style={{ width: '100%' }} /></div>,
  divider: (
    <div className="ci-paper" style={{ display: 'grid', gap: 20, width: 260 }}>
      <Divider type="dashed-brown" />
      <Divider type="ocean-wave" />
      <Divider icon={<StarIcon size={18} aria-hidden />} iconSize={18} iconGap={12} />
    </div>
  ),
  drawer: (
    <div className="ci-p-drawer">
      <b>Cargo</b>
      <Input aria-label="Search the cargo" placeholder="Search the cargo" prefix={<SearchIcon size={15} aria-hidden />} />
      <Tag color="app-orange">Oranges</Tag>
      <div className="ci-row"><Button type="primary">Load</Button></div>
    </div>
  ),
  footer: <div className="ci-paper" style={{ width: 290 }}><Footer year={2026} text="Under the sea" /></div>,
  form: (
    <div className="ci-paper" style={{ width: 260 }}>
      <Form layout="vertical">
        <FormItem name="plant" label="What to plant" rules={[{ required: true }]}>
          <Input placeholder="Carrots" />
        </FormItem>
        <Button type="primary">Plant it</Button>
      </Form>
    </div>
  ),
  image: <div style={{ rotate: '-5deg' }}><Image src={hills} alt="Hills in the sun" width={200} height={134} variant="stamp" stampYear="2026" preview={false} /></div>,
  input: <div style={{ width: 240 }}><Input aria-label="Find a fish" placeholder="Find a fish" prefix={<SearchIcon size={16} aria-hidden />} /></div>,
  loading: <div className="ci-p-loading"><Loading active tip="Just a moment" /></div>,
  markdown: <div className="ci-paper" style={{ width: 280 }}><Markdown text={'### Today\n\nRead **one chapter**, then:\n\n- Water the plant\n- Return the *red* book'} /></div>,
  message: <div style={{ width: 290 }}><Message from="assistant">Found your bottle on the beach. Greetings back!</Message></div>,
  'message-actions': <div className="ci-paper" style={{ padding: '10px 16px', zoom: 1.2 }}><MessageActions text="Hello" onRegenerate={() => {}} defaultFeedback="up" branch={{ index: 0, count: 2, onChange: () => {} }} /></div>,
  modal: (
    <div className="ci-paper ci-p-modal">
      <b>Name the play</b>
      <Input aria-label="Name" defaultValue="A calm sea" />
      <div className="ci-row"><Button size="small">Cancel</Button><Button size="small" type="primary">Save</Button></div>
    </div>
  ),
  'no-data': <div style={{ width: 260 }}><NoData size="small" title="Nobody here" description="Only a cactus." bordered /></div>,
  notification: (
    <div className="mk-island mk-island-notification mk-island-notification-type-success" style={{ width: 300 }}>
      <div className="mk-island-notification-icon-wrap"><CircleCheckIcon size={20} aria-hidden /></div>
      <div className="mk-island-notification-body">
        <div className="mk-island-notification-title">You have mail</div>
        <div className="mk-island-notification-description">Three letters from the coast.</div>
      </div>
      <span className="mk-island-notification-close"><XIcon size={16} strokeWidth={2.5} aria-hidden /></span>
    </div>
  ),
  pagination: <div className="ci-paper" style={{ padding: '14px 16px', zoom: 0.92 }}><Pagination total={50} defaultCurrent={2} /></div>,
  progress: <div className="ci-paper" style={{ width: 290 }}><Progress percent={64} wave aria-label="Crossing" /></div>,
  radio: <div className="ci-paper"><Radio aria-label="Path" direction="vertical" defaultValue="moss" options={[{ label: 'Mossy path', value: 'moss' }, { label: 'Stone steps', value: 'stone' }, { label: 'Along the brook', value: 'brook' }]} /></div>,
  rate: <div style={{ zoom: 1.5 }}><Rate defaultValue={4} aria-label="Rating" /></div>,
  reasoning: <div style={{ width: 290 }}><Reasoning duration={6} defaultOpen>The fire burns low, so first more wood, then the story.</Reasoning></div>,
  scrollbar: (
    <div className="ci-paper" style={{ width: 210, padding: '14px 10px 14px 20px' }}>
      <Scrollbar height={126} showTrack>
        {['Panda trail', 'Tea house', 'Old gate', 'Waterfall', 'Lookout', 'Stone garden'].map((it) => <p key={it} style={{ padding: '5px 0' }}>{it}</p>)}
      </Scrollbar>
    </div>
  ),
  select: <Select aria-label="Fruit" defaultValue="oranges" options={[{ key: 'apples', label: 'Apples' }, { key: 'oranges', label: 'Oranges' }, { key: 'pears', label: 'Pears' }]} />,
  skeleton: (
    <div className="ci-paper" style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 14, width: 270 }}>
      <SkeletonAvatar />
      <Skeleton variant="paragraph" rows={3} />
    </div>
  ),
  sources: <div className="ci-paper" style={{ width: 290 }}><Sources defaultOpen sources={[{ id: '1', title: 'The upper spring', description: 'Cold and clear all year.' }, { id: '2', title: 'Old mill' }]} /></div>,
  suggestions: <div style={{ width: 250 }}><Suggestions items={['To the lake', 'Up the hill', 'Back home']} onSelect={() => {}} /></div>,
  switch: <div style={{ zoom: 2.1 }}><Switch defaultChecked aria-label="Day" /></div>,
  table: (
    <div style={{ width: 290 }}>
      <Table columns={[{ title: 'Field', dataIndex: 'field' }, { title: 'Rice', dataIndex: 'rice' }]} dataSource={[{ key: 1, field: 'Upper', rice: 'Ripe' }, { key: 2, field: 'Middle', rice: 'Green' }, { key: 3, field: 'Lower', rice: 'Planted' }]} />
    </div>
  ),
  tabs: (
    <div style={{ width: 290, marginTop: 50 }}>
      <Tabs aria-label="Trail" defaultActiveKey="trail" items={[{ key: 'trail', label: 'Trail', children: 'Two hours to the top.' }, { key: 'huts', label: 'Huts', children: 'Three on the way.' }, { key: 'views', label: 'Views', children: 'Best at dawn.' }]} />
    </div>
  ),
  tag: (
    <div className="ci-paper ci-row" style={{ justifyContent: 'center', width: 240 }}>
      <Tag color="app-orange">Autumn</Tag>
      <Tag variant="solid" color="app-red">Maple</Tag>
      <Tag variant="dashed" color="app-yellow" closable>Windy</Tag>
      <Tag variant="outlined" color="app-green">Dry</Tag>
    </div>
  ),
  time: <div style={{ zoom: 1.1 }}><Time aria-label="Time" /></div>,
  'time-picker': <div className="ci-paper" style={{ width: 220 }}><TimePicker aria-label="Bell" format="HH:mm" defaultValue="16:00:00" style={{ width: '100%' }} /></div>,
  title: (
    <div style={{ display: 'grid', justifyItems: 'center', gap: 20 }}>
      <Title color="app-teal">Kite day</Title>
      <Title variant="tab" color="app-orange" size="small">Bring string</Title>
    </div>
  ),
  'tool-call': <ToolCall name="look_up_tides" title="Look up the tides" status="done" output={{ low: '16:42' }} style={{ width: 290, marginTop: 96 }} />,
  tooltip: (
    <div className="mk-island mk-island-tooltip-wrapper" style={{ marginTop: 20 }}>
      <Button size="large">Wave</Button>
      <div className="mk-island-tooltip mk-island-tooltip-top mk-island-tooltip-bordered mk-island-tooltip-visible">
        <div className="mk-island-tooltip-content">She waves back</div>
      </div>
    </div>
  ),
  typewriter: <div style={{ width: 250 }}><Card><Typewriter speed={60}>It has been raining since Tuesday, and nobody minds.</Typewriter></Card></div>,
  upload: <div style={{ width: 280 }}><Upload fileList={[{ uid: '1', name: 'postcard.png', size: 48210, status: 'done', percent: 100 }]} tip="PDF, PNG or JPG" /></div>,
  'uptime-bar': (
    <div className="ci-paper" style={{ width: 300 }}>
      <UptimeBar
        aria-label="Wind"
        startLabel="Monday"
        endLabel="Today"
        summary="Steady wind"
        items={Array.from({ length: 16 }, (_, day) => ({ key: String(day), label: `Day ${day + 1}`, status: day === 5 ? ('degraded' as const) : day === 11 ? ('outage' as const) : ('operational' as const) }))}
      />
    </div>
  ),
};

for (const { slug } of islandComponents) {
  if (!pieces[slug]) throw new Error(`Missing Cozy Island overview piece for "${slug}"`);
}

/** The component on its card. Cards are links, so nothing in them can be reached. */
export const Piece = ({ slug }: { slug: string }) => (
  <div className="ci-piece" inert>
    {pieces[slug]}
  </div>
);
