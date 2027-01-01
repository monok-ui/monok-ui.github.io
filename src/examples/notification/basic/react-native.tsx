import { useState } from 'react';
import { View } from 'react-native';
import { Button, Notification, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

function MailIcon({ color }: { color?: string }) {
  return (
    <View aria-hidden style={{ width: 18, height: 18, alignItems: 'center', justifyContent: 'center' }}>
      <View
        style={{
          width: 15,
          height: 11,
          borderWidth: 1.6,
          borderRadius: 2,
          borderColor: color,
          overflow: 'hidden',
          alignItems: 'center',
        }}
      >
        <View
          style={{
            width: 9,
            height: 9,
            marginTop: -5,
            borderRightWidth: 1.6,
            borderBottomWidth: 1.6,
            borderColor: color,
            transform: [{ rotate: '45deg' }],
          }}
        />
      </View>
    </View>
  );
}

export default function Example() {
  const { tokens } = useMonokNative();
  const [open, setOpen] = useState(false);

  return (
    <View style={{ alignItems: 'flex-start' }}>
      <Button variant="surface" onPress={() => setOpen(true)}>
        Show notification
      </Button>
      <Notification
        open={open}
        onOpenChange={setOpen}
        icon={<MailIcon color={tokens.colors.fgSecondary} />}
        title="Dana"
        time="now"
        description="The draft looks ready to send."
        onPress={() => setOpen(false)}
      />
    </View>
  );
}
