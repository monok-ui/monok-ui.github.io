import { Breadcrumb } from '@monok-ui/react';

export default function BreadcrumbBasic() {
  return (
    <Breadcrumb
      items={[
        { label: 'Home', href: '/' },
        { label: 'Market', href: '/market/' },
        { label: 'Breadcrumb' },
      ]}
    />
  );
}
