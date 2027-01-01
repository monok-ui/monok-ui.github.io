import { FileUpload } from '@monok-ui/sculpted-solid/react';

export default function FileUploadLimits() {
  return (
    <FileUpload label="Profile picture" accept={['.png', '.jpg']} maxSize={2_000_000} description="PNG or JPG, up to 2 MB.">
      Drop a picture here, or choose one
    </FileUpload>
  );
}
