import { useState } from 'react';
import { View } from 'react-native';
import { Combobox, MonokNativeProvider, Select, useMonokNative } from '@monok-ui/react-native';

const locales = [
  { value: 'en-US', label: 'English' },
  { value: 'zh-CN', label: '简体中文' },
  { value: 'ar', label: 'العربية' },
];

export default function Example() {
  // The provider holds the theme too, so this one keeps the color mode around it.
  const { mode } = useMonokNative();
  const [locale, setLocale] = useState('zh-CN');

  return (
    <MonokNativeProvider mode={mode} locale={locale}>
      <View style={{ flex: 1, justifyContent: 'center', gap: 16 }}>
        <Select label="Language" items={locales} value={locale} onValueChange={setLocale} />
        <Select aria-label="Example select" items={locales} />
        <Combobox aria-label="Example combobox" items={locales} />
      </View>
    </MonokNativeProvider>
  );
}
