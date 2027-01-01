import { Accordion } from '@monok-ui/sculpted-solid/react';

export default function AccordionBasic() {
  return (
    <Accordion
      headingLevel={2}
      defaultValue={['shipping']}
      items={[
        { value: 'shipping', title: 'When does my order arrive?', content: 'Within two working days.' },
        { value: 'returns', title: 'Can I send it back?', content: 'Yes, for 30 days. The label is in the box.' },
        { value: 'warranty', title: 'How long is the warranty?', content: 'Two years, from the day it arrives.' },
      ]}
    />
  );
}
