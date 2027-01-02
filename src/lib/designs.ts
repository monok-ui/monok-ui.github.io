export interface DesignStyle {
  id: 'solid' | 'glass' | 'island';
  name: string;
  /** Its npm package. */
  package: string;
  /** One sentence describing the look. */
  summary: string;
}

/** The styles on the site. Each has components and examples of its own, see `fileIn`. */
export const designs: DesignStyle[] = [
  {
    id: 'solid',
    name: 'Sculpted Solid',
    package: '@monok-ui/sculpted-solid',
    summary: 'Solid surfaces with soft light on their edges.',
  },
  {
    id: 'glass',
    name: 'Liquid Glass',
    package: '@monok-ui/liquid-glass',
    summary: 'Clear controls that float above the content. For React only.',
  },
  {
    id: 'island',
    name: 'Cozy Island',
    package: '@monok-ui/cozy-island',
    summary: 'Warm paper, round shapes and playful motion. For React only.',
  },
];

export const designIds = designs.map((design) => design.id);

export function designById(id: string): DesignStyle {
  return designs.find((design) => design.id === id) ?? designs[0]!;
}

/** Whether an example shows components of a style. Single components and plain code belong to none. */
export const isStyled = (code: string): boolean => designs.some((design) => code.includes(design.package));
