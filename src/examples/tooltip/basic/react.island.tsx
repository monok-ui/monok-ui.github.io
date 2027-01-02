import { Button, Tooltip } from '@monok-ui/cozy-island/react';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, width: '100%', maxWidth: 320 }}>
      <Tooltip title="Saves a local copy of your changes" placement="top">
        <Button>Save draft</Button>
      </Tooltip>
      <Tooltip title="Click again to close" trigger="click" variant="blob" placement="bottom">
        <Button type="primary">More info</Button>
      </Tooltip>
    </div>
  );
}
