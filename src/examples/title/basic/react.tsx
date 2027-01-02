import { Title } from '@monok-ui/cozy-island/react';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16, width: '100%', maxWidth: 320 }}>
      <h2 style={{ margin: 0 }}>
        <Title variant="ribbon" color="app-teal">
          Weekly Menu
        </Title>
      </h2>
      <h2 style={{ margin: 0 }}>
        <Title variant="layer" color="app-orange" size="small">
          Chef Notes
        </Title>
      </h2>
      <h2 style={{ margin: 0 }}>
        <Title variant="tab" color="purple" size="small">
          Specials
        </Title>
      </h2>
    </div>
  );
}
