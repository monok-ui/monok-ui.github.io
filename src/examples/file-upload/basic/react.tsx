import { useState } from 'react';
import { FileUpload } from '@monok-ui/sculpted-solid/react';

export default function FileUploadBasic() {
  const [files, setFiles] = useState<File[]>([]);

  return (
    <FileUpload
      label="Attachments"
      maxFiles={5}
      onFilesChange={setFiles}
      description={files.length > 0 ? `${files.length} of 5 files` : 'Up to five files.'}
    />
  );
}
