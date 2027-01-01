import { useState } from 'react';
import { Select } from '@monok-ui/sculpted-solid/react';

const roles = [
  { value: 'viewer', label: 'Viewer' },
  { value: 'editor', label: 'Editor' },
  { value: 'admin', label: 'Admin' },
  { value: 'owner', label: 'Owner', disabled: true },
];

export default function SelectBasic() {
  const [role, setRole] = useState('editor');

  return (
    <Select label="Role" items={roles} value={role} onValueChange={setRole} />
  );
}
