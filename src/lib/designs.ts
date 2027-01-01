export interface DesignStyle {
  id: 'solid' | 'glass' | 'nocturne';
  name: string;
  /** Default preset applied for this design. */
  preset: string;
  /** Design Pack package name. */
  package: string;
  /** CSS import path for web apps. */
  cssImport: string;
  /** One sentence describing the visual language. */
  summary: string;
  /** Platforms with compiled styles in this pack. */
  platforms: readonly string[];
  /** Component slugs styled by this pack; omitted means every listed component. */
  components?: readonly string[];
}

export const designs: DesignStyle[] = [
  {
    id: 'solid',
    name: 'Sculpted Solid',
    preset: 'crisp',
    package: '@monok-ui/design-sculpted-solid',
    cssImport: '@monok-ui/react/styles.css',
    summary: 'Zero-blur tactile surfaces, inset hairlines, and calibrated contrast.',
    platforms: ['react', 'vue', 'angular', 'react-native', 'uni-app', 'wc'],
  },
  {
    id: 'glass',
    name: 'Liquid Glass',
    preset: 'frost',
    package: '@monok-ui/design-liquid-glass',
    cssImport: '@monok-ui/design-liquid-glass/core.css',
    summary: 'Optical translucent glass for floating chrome with solid fallbacks.',
    platforms: ['react', 'vue', 'angular', 'react-native', 'uni-app', 'wc'],
  },
  {
    id: 'nocturne',
    name: 'Nocturne',
    preset: 'amber',
    package: '@monok-ui/design-nocturne',
    cssImport: '@monok-ui/design-nocturne/index.css',
    summary: 'Opaque graphite panels, thin lit edges, and colored light.',
    platforms: ['react', 'vue', 'angular', 'wc'],
    components: ['button', 'player-card', 'waveform', 'track-list', 'glow-tile'],
  },
];

export const designIds = designs.map((design) => design.id);

export function designById(id: string): DesignStyle {
  return designs.find((design) => design.id === id) ?? designs[0]!;
}

export function designSupportsComponent(designId: string, slug: string): boolean {
  const design = designById(designId);
  return !design.components || design.components.includes(slug);
}

export function designsForComponent(slug: string): DesignStyle['id'][] {
  return designs.filter((design) => !design.components || design.components.includes(slug)).map((design) => design.id);
}
