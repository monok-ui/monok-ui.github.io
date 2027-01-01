import { Select } from '@monok-ui/sculpted-solid/react';

const dot = (color: string) => (
  <span aria-hidden="true" style={{ width: 10, height: 10, borderRadius: 10, background: color }} />
);

const statuses = [
  { value: 'online', label: 'Online', icon: dot('#24b45a'), description: 'Everyone can reach you' },
  { value: 'busy', label: 'Busy', icon: dot('#d97706'), description: 'Only mentions get through' },
  { value: 'away', label: 'Away', icon: dot('#868d9b'), description: 'Replies may take a while' },
];

export default function SelectRich() {
  return (
    <Select label="Status" items={statuses} defaultValue="online" />
  );
}
