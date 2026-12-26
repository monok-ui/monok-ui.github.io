import type * as React from 'react';
import { Button, Checkbox, Combobox, Dialog, DropdownMenu, Input, Popover, Select, Switch, Tabs, Toaster, Tooltip, toast } from '@monok-ui/react';

const cities = ['Lisbon', 'Lagos', 'Lima', 'London'].map((city) => ({ value: city, label: city }));

const previews: Record<string, () => React.ReactElement> = {
  button: () => <Button>Save changes</Button>,
  input: () => (
    <div className="stack">
      <Input label="Name" placeholder="Ada" />
    </div>
  ),
  checkbox: () => <Checkbox label="Remember me" defaultChecked />,
  switch: () => <Switch label="Quiet hours" defaultChecked />,
  select: () => (
    <div className="stack">
      <Select label="City" items={cities} defaultValue="Lisbon" />
    </div>
  ),
  combobox: () => (
    <div className="stack">
      <Combobox label="City" placeholder="Type L" items={cities} />
    </div>
  ),
  'dropdown-menu': () => (
    <DropdownMenu
      trigger={<Button variant="surface">Actions</Button>}
      items={[
        { id: 'rename', label: 'Rename' },
        { id: 'delete', label: 'Delete', destructive: true },
      ]}
    />
  ),
  popover: () => <Popover trigger={<Button variant="surface">Details</Button>}>Created on 26 December by Dana.</Popover>,
  tooltip: () => (
    <Tooltip content="Copies the link">
      <Button variant="surface">Hover or focus me</Button>
    </Tooltip>
  ),
  dialog: () => (
    <Dialog
      title="Log out?"
      description="Your drafts are saved."
      trigger={<Button variant="surface">Log out</Button>}
      footer={({ close }) => <Button onClick={close}>Log out</Button>}
    />
  ),
  tabs: () => (
    <Tabs
      label="Period"
      items={[
        { value: 'week', label: 'Week', content: '12 orders' },
        { value: 'month', label: 'Month', content: '58 orders' },
      ]}
    />
  ),
  toast: () => (
    <>
      <Button variant="surface" onClick={() => toast.success('Link copied')}>
        Copy link
      </Button>
      <Toaster />
    </>
  ),
};

export default function GalleryPreview({ slug }: { slug: string }) {
  const Preview = previews[slug];
  if (!Preview) throw new Error(`No preview for ${slug}`);
  return <Preview />;
}
