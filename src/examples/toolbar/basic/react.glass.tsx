import { useState } from 'react';
import { SearchField, Toolbar, ToolbarTitle } from '@monok-ui/liquid-glass/react';
import { ChevronLeft, ChevronRight, LayoutGrid, List, Plus, Share } from 'lucide-react';

export default function Example() {
  const [view, setView] = useState('grid');
  return (
    <Toolbar
      aria-label="Library"
      style={{ width: 'min(100%, 560px)' }}
      items={[
        [
          { label: 'Back', icon: <ChevronLeft size={18} strokeWidth={1.6} aria-hidden /> },
          { label: 'Forward', icon: <ChevronRight size={18} strokeWidth={1.6} aria-hidden />, disabled: true },
        ],
        <ToolbarTitle title="Library" subtitle="24 albums" />,
        'spacer',
        [
          { label: 'Grid', icon: <LayoutGrid size={18} strokeWidth={1.6} aria-hidden />, pressed: view === 'grid', onSelect: () => setView('grid') },
          { label: 'List', icon: <List size={18} strokeWidth={1.6} aria-hidden />, pressed: view === 'list', onSelect: () => setView('list') },
        ],
        [
          { label: 'Share', icon: <Share size={18} strokeWidth={1.6} aria-hidden /> },
          { label: 'Add', icon: <Plus size={18} strokeWidth={1.6} aria-hidden /> },
        ],
        <SearchField aria-label="Search" placeholder="Search" style={{ width: 150 }} />,
      ]}
    />
  );
}
