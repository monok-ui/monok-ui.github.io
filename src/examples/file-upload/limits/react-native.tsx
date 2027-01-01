import { Text } from 'react-native';
import { FileUpload, type FileUploadPickedFile, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

/** Stands in for the picture picker of your app. This picture is over the limit. */
const pickPicture = async (): Promise<FileUploadPickedFile[]> => [
  { id: '1', name: 'Holiday.png', size: 3_400_000, type: 'image/png' },
];

export default function Example() {
  const { tokens } = useMonokNative();

  return (
    <FileUpload
      label="Profile picture"
      accept={['.png', '.jpg']}
      maxSize={2_000_000}
      onPick={pickPicture}
      description="PNG or JPG, up to 2 MB."
    >
      <Text style={{ color: tokens.colors.actionText }}>Choose a picture</Text>
    </FileUpload>
  );
}
