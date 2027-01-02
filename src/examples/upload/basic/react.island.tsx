import { useState } from 'react';
import { Button, Upload, type UploadFile } from '@monok-ui/cozy-island/react';

export default function Example() {
  const [fileList, setFileList] = useState<UploadFile[]>([
    { uid: 'seed-1', name: 'brief.pdf', size: 48210, status: 'done', percent: 100 },
  ]);
  return (
    <div style={{ width: '100%', maxWidth: 320 }}>
      <Upload
        accept=".pdf,.png,.jpg"
        multiple
        maxCount={3}
        fileList={fileList}
        onChange={({ fileList: next }) => setFileList(next)}
        // Send the file to your server here. This one only pretends to.
        customRequest={({ onProgress, onSuccess }) => {
          onProgress(40);
          window.setTimeout(() => onSuccess(), 900);
        }}
        progress={{ type: 'bar' }}
        tip="Up to 3 files. PDF, PNG, or JPG."
      />
      <div style={{ marginTop: 8 }}>
        <Button onClick={() => setFileList([])}>Clear list</Button>
      </div>
    </div>
  );
}
