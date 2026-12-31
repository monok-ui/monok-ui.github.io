import { useState } from 'react';
import { Combobox, MonokI18nProvider, Select } from '@monok-ui/react';

const locales = [
  { value: 'en-US', label: 'English' },
  { value: 'zh-CN', label: '简体中文' },
  { value: 'ar', label: 'العربية' },
];

export default function Language() {
  const [locale, setLocale] = useState('zh-CN');

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <Select label="Language" items={locales} value={locale} onValueChange={setLocale} />
      <MonokI18nProvider locale={locale}>
        <Select aria-label="Example select" items={locales} />
        <Combobox aria-label="Example combobox" items={locales} />
      </MonokI18nProvider>
    </div>
  );
}
