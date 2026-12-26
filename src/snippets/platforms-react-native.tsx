import { MonokNativeProvider, Toaster } from '@monok-ui/react-native';

export default function Root() {
  return (
    <MonokNativeProvider mode="light" locale="en-US">
      <App />
      <Toaster />
    </MonokNativeProvider>
  );
}
