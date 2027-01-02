import { Sources } from '@monok-ui/liquid-glass/react';

const sources = [
  { id: '1', title: 'Tides and Water Levels', url: 'https://oceanservice.noaa.gov/education/tutorial_tides/', description: 'How the Moon and the Sun move the sea.' },
  { id: '2', title: 'Tide', url: 'https://en.wikipedia.org/wiki/Tide', description: 'Rise and fall of the sea level.' },
];

export default function Example() {
  return <Sources sources={sources} defaultOpen style={{ width: '100%', maxWidth: 420 }} />;
}
