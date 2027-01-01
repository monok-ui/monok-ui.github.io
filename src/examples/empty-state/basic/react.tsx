import { Button, EmptyState } from '@monok-ui/sculpted-solid/react';

const folder = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
  </svg>
);

export default function EmptyStateBasic() {
  return (
    <EmptyState
      icon={folder}
      title="No projects yet"
      description="Projects keep the files and people of one job together."
      headingLevel={2}
      action={<Button>New project</Button>}
    />
  );
}
