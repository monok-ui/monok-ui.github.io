import { Table } from '@monok-ui/cozy-island/react';

export interface PropRow {
  name: string;
  type: string;
  required: boolean;
  default: string | null;
  description: string;
}

const columns = [
  { title: 'Name', dataIndex: 'name', width: 150 },
  { title: 'What it does', dataIndex: 'text' },
  { title: 'Default', dataIndex: 'fallback', width: 130 },
];

/** The props of a component, in the style's own table. */
export function PropsTable({ rows }: { rows: PropRow[] }) {
  return (
    <Table
      columns={columns}
      scroll={{ x: 520 }}
      dataSource={rows.map((row) => ({
        key: row.name,
        name: (
          <>
            <code>{row.name}</code>
            {row.required && <em>Required</em>}
          </>
        ),
        text: (
          <>
            {row.description.split('`').map((part, index) => (index % 2 ? <code key={index}>{part}</code> : part))}
            {row.type && <code className="ci-type">{row.type}</code>}
          </>
        ),
        fallback: row.default ? <code>{row.default}</code> : null,
      }))}
    />
  );
}
