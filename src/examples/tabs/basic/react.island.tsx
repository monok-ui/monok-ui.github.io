import { Tabs, type TabItem } from '@monok-ui/cozy-island/react';

const ITEMS: TabItem[] = [
  {
    key: 'overview',
    label: 'Overview',
    children: <p style={{ margin: 0 }}>Track milestones, assigned owners, and upcoming deadlines.</p>,
  },
  {
    key: 'notes',
    label: 'Notes',
    children: <p style={{ margin: 0 }}>Share short meeting summaries and follow-up actions.</p>,
  },
  {
    key: 'files',
    label: 'Files',
    children: <p style={{ margin: 0 }}>Store project briefs and exported reports in one place.</p>,
  },
];

export default function Example() {
  return (
    <div style={{ width: '100%', maxWidth: 420 }}>
      <Tabs items={ITEMS} defaultActiveKey="overview" aria-label="Workspace sections" />
    </div>
  );
}
