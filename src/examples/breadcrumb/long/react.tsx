import { Breadcrumb } from '@monok-ui/sculpted-solid/react';

export default function BreadcrumbLong() {
  return (
    <Breadcrumb
      aria-label="Folder"
      maxItems={3}
      items={[
        { label: 'Files', href: '/' },
        { label: 'Clients', href: '/start/' },
        { label: 'Northwind', href: '/theming/' },
        { label: 'Contracts', href: '/advanced/' },
        { label: '2027' },
      ]}
    />
  );
}
