import { Theme, Toaster } from '@monok-ui/sculpted-solid/react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Root() {
  const insets = useSafeAreaInsets();

  return (
    <Theme insets={insets}>
      <App />
      <Toaster offset={insets.bottom + 16} />
    </Theme>
  );
}
