import { MessageBar } from '@monok-ui/react-native';

export default function Example() {
  return <MessageBar placeholder="Write a message" onSend={(text) => console.log(text)} />;
}
