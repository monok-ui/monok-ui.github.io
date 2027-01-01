import { useState } from 'react';
import { Checkbox } from '@monok-ui/sculpted-solid/react';

const files = ['Contract.pdf', 'Budget.xlsx', 'Notes.md'];

export default function CheckboxGroup() {
  const [chosen, setChosen] = useState(['Budget.xlsx']);
  const all = chosen.length === files.length;

  return (
    <fieldset style={{ display: 'grid', gap: 16, border: 0, margin: 0, padding: 0 }}>
      <Checkbox
        label="All files"
        checked={all ? true : chosen.length > 0 ? 'indeterminate' : false}
        onCheckedChange={() => setChosen(all ? [] : files)}
      />
      <div style={{ display: 'grid', gap: 16, paddingInlineStart: 30 }}>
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
      </div>
    </fieldset>
  );
}
