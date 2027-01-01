import { Breadcrumb } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  return (
    <Breadcrumb
      aria-label="Folder"
      maxItems={3}
      items={[
        { label: 'Files', onPress: () => console.log('files') },
        { label: 'Clients', onPress: () => console.log('clients') },
        { label: 'Northwind', onPress: () => console.log('northwind') },
        { label: 'Contracts', onPress: () => console.log('contracts') },
        { label: '2027' },
      ]}
    />
  );
}
