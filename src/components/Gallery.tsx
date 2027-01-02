import { useRef } from 'react';
import type * as React from 'react';
import * as island from '@monok-ui/cozy-island/react';
import * as glass from '@monok-ui/liquid-glass/react';

import type { DesignStyle } from '../lib/designs';

const cities = ['Lisbon', 'Lagos', 'Lima', 'London'].map((city) => ({ value: city, label: city }));
const picture =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><rect width="320" height="200" fill="#b7e4d8"/><circle cx="240" cy="55" r="26" fill="#ffd166"/><path d="M0 160 90 90l60 50 50-36 120 70v26H0z" fill="#5fae7b"/></svg>'
  );

type Previews = Record<string, () => React.ReactElement>;
const wide = { width: '100%' };

/** Previews come from each component's basic example; those too large for a card have a small scene below. */
const fromExamples = (files: Record<string, () => React.ReactElement>): Previews =>
  Object.fromEntries(Object.entries(files).map(([file, Example]) => [file.split('/')[2]!, Example]));

/** Components that belong to no style have the same example on every style. */
const standalonePreviews: Previews = fromExamples(
  import.meta.glob<() => React.ReactElement>(
    [
      '../examples/glow-tile/basic/react.tsx',
      '../examples/player-card/basic/react.tsx',
      '../examples/track-list/basic/react.tsx',
      '../examples/waveform/basic/react.tsx',
    ],
    { eager: true, import: 'default' }
  )
);

const glassPreviews: Previews = {
  ...standalonePreviews,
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
  conversation: () => (
    <div style={{ ...wide, display: 'grid', gap: 14 }}>
      <glass.Message from="user">When is low tide?</glass.Message>
      <glass.Message from="assistant">At 16:42 on Saturday.</glass.Message>
    </div>
  ),
  markdown: () => <glass.Markdown style={wide} text={'Go on **Saturday at 15:00**.\n\n- Shoes that may get wet\n- A *light* jacket'} />,
  'tool-call': () => <glass.ToolCall style={wide} name="look_up_tides" title="Look up the tides" status="done" output={{ low: '16:42' }} />,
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

const islandPreviews: Previews = {
  ...standalonePreviews,
  ...fromExamples(import.meta.glob<() => React.ReactElement>('../examples/*/basic/react.tsx', { eager: true, import: 'default' })),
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
  conversation: () => (
    <div style={{ ...wide, display: 'grid', gap: 14 }}>
      <island.Message from="user">When is low tide?</island.Message>
      <island.Message from="assistant">At 16:42 on Saturday.</island.Message>
    </div>
  ),
  markdown: () => <island.Markdown style={wide} text={'Go on **Saturday at 15:00**.\n\n- Shoes that may get wet\n- A *light* jacket'} />,
  'tool-call': () => <island.ToolCall style={wide} name="look_up_tides" title="Look up the tides" status="done" output={{ low: '16:42' }} />,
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


const previews: Record<DesignStyle['id'], Previews> = { glass: glassPreviews, island: islandPreviews };

export default function GalleryPreview({ slug, design }: { slug: string; design: DesignStyle['id'] }) {
  const Preview = previews[design][slug] ?? standalonePreviews[slug];
  if (!Preview) throw new Error(`No preview for ${slug}`);
  // The key starts the scene afresh in the other style.
  return <Preview key={design} />;
}
