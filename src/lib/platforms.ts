import { designIds } from './designs.ts';
export interface Platform {
  id: string;
  name: string;
  /** Name of its file inside `src/examples/<component>/<example>` in the first style. */
  file: string;
  lang: 'tsx' | 'vue' | 'ts';
  /** Runs on a phone, so its examples are shown on a phone screen. */
  phone?: boolean;
}

export const platforms: Platform[] = [
  { id: 'react', name: 'React', file: 'react.tsx', lang: 'tsx' },
  { id: 'vue', name: 'Vue', file: 'vue.vue', lang: 'vue' },
  { id: 'angular', name: 'Angular', file: 'angular.ts', lang: 'ts' },
  { id: 'react-native', name: 'React Native', file: 'react-native.tsx', lang: 'tsx', phone: true },
];

/** The file of an example in a style: `react.tsx` shows Cozy Island, `react.glass.tsx` Liquid Glass. */
export const fileIn = (platform: Platform, design: string): string =>
  design === designIds[0] ? platform.file : platform.file.replace(/\.(\w+)$/, `.${design}.$1`);

export const platformIds = platforms.map((platform) => platform.id);

/** "Vue, Angular and React Native" */
export function listNames(ids: readonly string[]): string {
  const names = platforms.filter((platform) => ids.includes(platform.id)).map((platform) => platform.name);
  return names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
}
