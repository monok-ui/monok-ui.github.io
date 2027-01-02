import { Table, Tag, type TableColumn } from '@monok-ui/cozy-island/react';

const COLUMNS: TableColumn[] = [
  { title: 'Task', dataIndex: 'task', fixed: 'left' },
  { title: 'Owner', dataIndex: 'owner' },
  {
    title: 'Status',
    dataIndex: 'status',
    render: (value) => (
      <Tag color={value === 'Done' ? 'app-green' : 'app-blue'}>{String(value ?? '')}</Tag>
    ),
  },
];

const ROWS: Record<string, unknown>[] = [
  { key: '1', task: 'Write draft', owner: 'Alex', status: 'Done' },
  { key: '2', task: 'Review notes', owner: 'Blake', status: 'Open' },
  { key: '3', task: 'Check links', owner: 'Casey', status: 'Open' },
  { key: '4', task: 'Publish guide', owner: 'Drew', status: 'Done' },
];

export default function Example() {
  return (
    <div style={{ width: '100%', maxWidth: 520 }}>
      <Table
        columns={COLUMNS}
        dataSource={ROWS}
        scroll={{ x: 360 }}
        pagination={{ defaultPageSize: 2 }}
      />
    </div>
  );
}
