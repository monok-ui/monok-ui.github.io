import { useState } from 'react';
import { PageControl } from '@monok-ui/sculpted-solid/react';

const slides = ['Welcome', 'Sync across devices', 'Keyboard shortcuts', 'Offline mode', 'Ready'];

export default function PageControlBasic() {
  const [page, setPage] = useState(0);

  return (
    <div style={{ display: 'grid', gap: 12, justifyItems: 'center', width: '100%' }}>
      <p style={{ margin: 0 }}>
        Slide {page + 1}: {slides[page]}
      </p>
      <PageControl aria-label="Onboarding slides" count={slides.length} page={page} onPageChange={setPage} />
    </div>
  );
}
