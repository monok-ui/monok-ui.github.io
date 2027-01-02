import { Toolbar } from '@monok-ui/liquid-glass/react';

interface GlassToolbarProps {
  githubUrl: string;
}

const jump = (id: string) => {
  const target = document.getElementById(id);
  if (!target) return;
  const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  target.scrollIntoView({ behavior });
};

export function GlassToolbar({ githubUrl }: GlassToolbarProps) {
  return (
    <Toolbar
      aria-label="On this page"
      items={[
        [
          { label: 'Code', onSelect: () => jump('code') },
          { label: 'Props', onSelect: () => jump('props') },
        ],
        'spacer',
        [{ label: 'GitHub', href: githubUrl, target: '_blank' }],
      ]}
    />
  );
}
