import { Button, toast } from '@monok-ui/sculpted-solid/react';

function upload(): Promise<{ files: number }> {
  return new Promise((resolve) => setTimeout(() => resolve({ files: 3 }), 1500));
}

export default function ToastPromise() {
  return (
    <Button
      variant="surface"
      onClick={() => {
        void toast.promise(upload(), {
          loading: 'Uploading',
          success: (result) => `${result.files} files uploaded`,
          error: 'Upload failed',
        });
      }}
    >
      Upload files
    </Button>
  );
}
