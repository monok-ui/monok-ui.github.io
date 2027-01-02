export interface DesignStyle {
  id: 'island' | 'glass';
  name: string;
  /** Its npm package. */
  package: string;
  /** One sentence describing the look. */
  summary: string;
  /** Where its pages are. They are made with its own components. */
  home: string;
}

/** The styles on the site. The first one owns `react.tsx` in `src/examples`. */
export const designs: DesignStyle[] = [
  {
    id: 'island',
    name: 'Cozy Island',
    package: '@monok-ui/cozy-island',
    summary: 'Warm paper, round shapes and playful motion. For React.',
    home: '/cozy-island/',
  },
  {
    id: 'glass',
    name: 'Liquid Glass',
    package: '@monok-ui/liquid-glass',
    summary: 'Clear controls that float above the content. For React.',
    home: '/liquid-glass/',
  },
];

export const designIds = designs.map((design) => design.id);

export function designById(id: string): DesignStyle {
  return designs.find((design) => design.id === id) ?? designs[0]!;
}

/** Whether an example shows components of a style. Single components and plain code belong to none. */
export const isStyled = (code: string): boolean => designs.some((design) => code.includes(design.package));
