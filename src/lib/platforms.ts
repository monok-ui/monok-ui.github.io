export interface Platform {
  id: string;
  name: string;
  package: string;
  /** Name of its file inside `src/examples/<component>/<example>`. */
  file: string;
  lang: 'tsx' | 'vue' | 'ts';
  /** Runs on a phone, so its examples are shown on a phone screen. */
  phone?: boolean;
}

export const platforms: Platform[] = [
  { id: 'react', name: 'React', package: '@monok-ui/react', file: 'react.tsx', lang: 'tsx' },
  { id: 'vue', name: 'Vue', package: '@monok-ui/vue', file: 'vue.vue', lang: 'vue' },
  { id: 'angular', name: 'Angular', package: '@monok-ui/angular', file: 'angular.ts', lang: 'ts' },
  { id: 'react-native', name: 'React Native', package: '@monok-ui/react-native', file: 'react-native.tsx', lang: 'tsx', phone: true },
];

export const platformIds = platforms.map((platform) => platform.id);

/** "Vue, Angular and React Native" */
export function listNames(ids: readonly string[]): string {
  const names = platforms.filter((platform) => ids.includes(platform.id)).map((platform) => platform.name);
  return names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
}
