import { Breadcrumb } from '@monok-ui/sculpted-solid/react-native';

export default function Example() {
  return (
    <Breadcrumb
      items={[
        { label: 'Home', onPress: () => console.log('home') },
        { label: 'Market', onPress: () => console.log('market') },
        { label: 'Breadcrumb' },
      ]}
    />
  );
}
