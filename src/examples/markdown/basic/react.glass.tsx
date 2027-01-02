import { Markdown } from '@monok-ui/liquid-glass/react';

const text = `Go on **Saturday at 15:00**. Low tide is at 16:42 [1].

| Time | Water |
| --- | ---: |
| 15:00 | 0.9 m |
| 16:42 | 0.3 m |

- Shoes that may get wet
- A *light* jacket`;

const sources = [{ id: '1', title: 'Tides and Water Levels', url: 'https://oceanservice.noaa.gov/education/tutorial_tides/' }];

export default function Example() {
  return <Markdown text={text} sources={sources} style={{ width: '100%', maxWidth: 420 }} />;
}
