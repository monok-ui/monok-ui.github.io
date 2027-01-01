import { useState } from 'react';
import { Table } from '@monok-ui/sculpted-solid/react-native';

const files = [
  { name: 'Budget.xlsx', size: 84 },
  { name: 'Contract.pdf', size: 312 },
  { name: 'Logo.svg', size: 6 },
];

export default function Example() {
  const [selected, setSelected] = useState(['Logo.svg']);

  return (
    <Table
      caption={`Files, ${selected.length} selected`}
      rows={files}
      rowKey={(file) => file.name}
      selectedKeys={selected}
      onSelectionChange={setSelected}
      columns={[
        { id: 'name', header: 'Name', accessor: (file) => file.name },
        { id: 'size', header: 'Size in KB', accessor: (file) => file.size, align: 'end', width: 112 },
      ]}
    />
  );
}
