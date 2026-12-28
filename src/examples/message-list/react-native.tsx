import { Message, MessageList } from '@monok-ui/react-native';

export default function Example() {
  return (
    <MessageList aria-label="Project chat">
      <Message from="other" author="Ada">Did the notes from Tuesday come through?</Message>
      <Message from="other" author="Ada" time="09:40">I added the revised schedule.</Message>
      <Message from="me" time="09:41" status="Read">Yes, reading them now.</Message>
    </MessageList>
  );
}
