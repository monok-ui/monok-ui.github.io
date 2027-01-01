import { useState } from 'react';
import { FileUpload, type FileUploadPickedFile } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  const [files, setFiles] = useState<FileUploadPickedFile[]>([]);
  const pick = async (): Promise<FileUploadPickedFile[]> => [
    { id: String(Date.now()), name: 'receipt.pdf', size: 24576, type: 'application/pdf' },
  ];

  return (
    <FileUpload
      label="Attachments"
      maxFiles={5}
      onPick={pick}
      onFilesChange={setFiles}
      description={files.length > 0 ? `${files.length} of 5 files` : 'Up to five files.'}
    />
  );
}
