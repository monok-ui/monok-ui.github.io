import { View } from 'react-native';
import { Button, EmptyState, useMonokNative } from '@monok-ui/sculpted-solid/react-native';

function FolderIcon({ color, bg }: { color?: string; bg?: string }) {
  return (
    <View
      aria-hidden
      style={{
        width: 40,
        height: 40,
        borderRadius: 13,
        backgroundColor: bg,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <View style={{ width: 20, height: 15 }}>
        <View
          style={{
            width: 8,
            height: 4,
            borderTopLeftRadius: 2,
            borderTopRightRadius: 2,
            borderWidth: 1.6,
            borderBottomWidth: 0,
            borderColor: color,
          }}
        />
        <View
          style={{
            width: 20,
            height: 12,
            marginTop: -1,
            borderRadius: 2,
            borderTopLeftRadius: 0,
            borderWidth: 1.6,
            borderColor: color,
          }}
        />
      </View>
    </View>
  );
}

export default function Example() {
  const { tokens } = useMonokNative();

  return (
    <EmptyState
      icon={<FolderIcon color={tokens.colors.fgSecondary} bg={tokens.colors.well} />}
      title="No projects yet"
      description="Projects keep the files and people of one job together."
      action={<Button>New project</Button>}
    />
  );
}
