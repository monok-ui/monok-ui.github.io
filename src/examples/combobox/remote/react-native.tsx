import { useEffect, useState } from 'react';
import { Combobox, type NativeComboboxItem } from '@monok-ui/sculpted-solid/react-native';

const people = ['Amara Obi', 'Bruno Costa', 'Chen Wei', 'Dana Levi', 'Elif Kaya', 'Farah Aziz'];

/** Stands in for a request to your server. */
async function searchPeople(text: string): Promise<NativeComboboxItem[]> {
  await new Promise((resolve) => setTimeout(resolve, 350));
  return people
    .filter((name) => name.toLowerCase().includes(text.toLowerCase()))
    .map((name) => ({ value: name, label: name }));
}

export default function Example() {
  const [text, setText] = useState('');
  const [items, setItems] = useState<NativeComboboxItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let current = true;
    setLoading(true);
    void searchPeople(text).then((found) => {
      if (!current) return;
      setItems(found);
      setLoading(false);
    });
    return () => {
      current = false;
    };
  }, [text]);

  return (
    <Combobox
      label="Assignee"
      items={items}
      inputValue={text}
      onInputValueChange={setText}
      emptyLabel={loading ? 'Searching' : 'Nobody by that name'}
    />
  );
}
