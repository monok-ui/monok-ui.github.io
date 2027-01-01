import { useState } from 'react';
import { View } from 'react-native';
import { Checkbox } from '@monok-ui/sculpted-solid/react-native';

const files = ['Contract.pdf', 'Budget.xlsx', 'Notes.md'];

export default function Example() {
  const [chosen, setChosen] = useState(['Budget.xlsx']);
  const all = chosen.length === files.length;

  return (
    <View role="group" style={{ gap: 16 }}>
      <Checkbox
        label="All files"
        checked={all ? true : chosen.length > 0 ? 'indeterminate' : false}
        onCheckedChange={() => setChosen(all ? [] : files)}
      />
      <View style={{ gap: 16, paddingStart: 30 }}>
        {files.map((file) => (
          <Checkbox
            key={file}
            label={file}
            checked={chosen.includes(file)}
            onCheckedChange={(checked) =>
              setChosen(checked ? [...chosen, file] : chosen.filter((name) => name !== file))
            }
          />
        ))}
      </View>
    </View>
  );
}
