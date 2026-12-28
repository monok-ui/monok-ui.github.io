import { Breadcrumb } from '@monok-ui/react-native';

export default function Example() {
  return (
    <Breadcrumb
      items={[
        { label: 'Home', onPress: () => console.log('home') },
        { label: 'Components', onPress: () => console.log('components') },
        { label: 'Breadcrumb' },
      ]}
    />
  );
}
