import { useState } from 'react';
import { TabBar } from '@monok-ui/liquid-glass/react';
import { Home, Layers, Search } from 'lucide-react';

const items = [
  { value: 'home', label: 'Home', icon: <Home size={20} aria-hidden /> },
  { value: 'search', label: 'Search', icon: <Search size={20} aria-hidden /> },
  { value: 'library', label: 'Library', icon: <Layers size={20} aria-hidden /> },
];

export default function Example() {
  const [tab, setTab] = useState('home');
  return <TabBar aria-label="Sections" items={items} value={tab} onValueChange={setTab} />;
}
