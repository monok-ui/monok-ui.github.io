import { Collapse } from '@monok-ui/cozy-island/react';

export default function Example() {
  return (
    <div style={{ display: 'grid', gap: 12, width: '100%', maxWidth: 400 }}>
      <Collapse
        defaultExpanded
        question="How do I share a notebook?"
        answer="Open the menu next to the notebook title and copy the invite link."
      />
      <Collapse
        question="Can I export my notes?"
        answer="Yes, download a backup anytime from your account settings."
      />
      <Collapse
        disabled
        question="Offline sync (coming soon)"
        answer="Offline editing is not enabled for this workspace yet."
      />
    </div>
  );
}
