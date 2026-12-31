import { MonokNativeProvider, Toaster } from '@monok-ui/react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Root() {
  const insets = useSafeAreaInsets();

  return (
    <MonokNativeProvider insets={insets}>
      <App />
      <Toaster offset={insets.bottom + 16} />
    </MonokNativeProvider>
  );
}
