import { View } from 'react-native';
import { Button, toast, Toaster } from '@monok-ui/sculpted-solid/react-native';

function upload(): Promise<{ files: number }> {
  return new Promise((resolve) => setTimeout(() => resolve({ files: 3 }), 1500));
}

export default function Example() {
  return (
    <View style={{ alignItems: 'flex-start' }}>
      <Button
        variant="surface"
        onPress={() => {
          void toast.promise(upload(), {
            loading: 'Uploading',
            success: (result) => `${result.files} files uploaded`,
            error: 'Upload failed',
          });
        }}
      >
        Upload files
      </Button>
      <Toaster />
    </View>
  );
}
