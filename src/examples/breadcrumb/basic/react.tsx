import { Breadcrumb } from '@monok-ui/react';

export default function BreadcrumbBasic() {
  return (
    <Breadcrumb
      items={[
        { label: 'Home', href: '/' },
        { label: 'Components', href: '/components/' },
        { label: 'Breadcrumb' },
      ]}
    />
  );
}
