import { Toolbar } from '@monok-ui/liquid-glass/react';

interface GlassToolbarProps {
  mode: 'overview' | 'component';
  githubUrl: string;
}

const jump = (id: string) => {
  const target = document.getElementById(id);
  if (!target) return;
  const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  target.scrollIntoView({ behavior });
};

export function GlassToolbar({ mode, githubUrl }: GlassToolbarProps) {
  if (mode === 'overview') {
    return (
      <Toolbar
        aria-label="Monok UI"
        items={[
          [
            { label: 'Get started', href: '/start/' },
            { label: 'Market', href: '/market/' },
          ],
          'spacer',
          [{ label: 'GitHub', href: githubUrl, target: '_blank' }],
        ]}
      />
    );
  }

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
