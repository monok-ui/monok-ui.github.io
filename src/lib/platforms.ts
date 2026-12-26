export interface Platform {
  id: string;
  name: string;
  package: string;
  /** Example file name inside src/examples/<component>. React uses the running demo. */
  file?: string;
  lang: 'tsx' | 'vue' | 'ts' | 'html';
}

export const platforms: Platform[] = [
  { id: 'react', name: 'React', package: '@monok-ui/react', lang: 'tsx' },
  { id: 'vue', name: 'Vue', package: '@monok-ui/vue', file: 'vue.vue', lang: 'vue' },
  { id: 'angular', name: 'Angular', package: '@monok-ui/angular', file: 'angular.ts', lang: 'ts' },
  { id: 'react-native', name: 'React Native', package: '@monok-ui/react-native', file: 'react-native.tsx', lang: 'tsx' },
  { id: 'uni-app', name: 'uni-app', package: '@monok-ui/mp', file: 'uni-app.vue', lang: 'vue' },
  { id: 'wc', name: 'HTML', package: '@monok-ui/wc', file: 'wc.html', lang: 'html' },
];

/** Components the Web Components package leaves out on purpose: they need a framework to own the list. */
export const withoutHtml = ['input', 'select', 'combobox', 'dropdown-menu', 'popover', 'toast'];
