import { useState } from 'react';
import { Text, View } from 'react-native';
import { PageControl, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

const slides = ['Welcome', 'Sync across devices', 'Keyboard shortcuts', 'Offline mode', 'Ready'];

export default function Example() {
  const { tokens } = useMonokNative();
  const [page, setPage] = useState(0);

  return (
    <View style={{ gap: 12, alignItems: 'center', width: '100%' }}>
      <Text style={{ color: tokens.colors.fgPrimary }}>
        Slide {page + 1}: {slides[page]}
      </Text>
      <PageControl aria-label="Onboarding slides" count={slides.length} page={page} onPageChange={setPage} />
    </View>
  );
}
