import { Component, inject } from '@angular/core';
import { MkComboboxComponent, MkSelectComponent, MONOK_I18N, provideMonokI18n } from '@monok-ui/angular';
import { createTranslator } from '@monok-ui/core';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [MkComboboxComponent, MkSelectComponent],
  providers: [provideMonokI18n('zh-CN')],
  template: `
    <div style="display: grid; gap: 16px">
      <mk-select label="Language" [items]="locales" [value]="i18n().locale" (valueChange)="change($event)" />
      <mk-select aria-label="Example select" [items]="locales" />
      <mk-combobox aria-label="Example combobox" [items]="locales" />
    </div>
  `,
})
export class ExampleComponent {
  readonly i18n = inject(MONOK_I18N);
  readonly locales = [
    { value: 'en-US', label: 'English' },
    { value: 'zh-CN', label: '简体中文' },
    { value: 'ar', label: 'العربية' },
  ];

  change(locale: string): void {
    this.i18n.set(createTranslator(locale));
  }
}
