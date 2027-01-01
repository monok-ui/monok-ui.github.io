export interface DesignStyle {
  id: 'solid' | 'glass';
  name: string;
  /** Its npm package. */
  package: string;
  /** One sentence describing the look. */
  summary: string;
}

/** The styles on the site. Examples are written for the first one, see `inDesign`. */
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
    summary: 'Clear controls that float above the content.',
  },
];

export const designIds = designs.map((design) => design.id);

export function designById(id: string): DesignStyle {
  return designs.find((design) => design.id === id) ?? designs[0]!;
}

/**
 * The same example in another style. Both styles on the site have the same components and props, so only
 * the package and the prefix differ. A style with components of its own needs examples of its own.
 */
export function inDesign(code: string, id: DesignStyle['id']): string {
  if (id === 'solid') return code;
  return code
    .replaceAll('@monok-ui/sculpted-solid', designById(id).package)
    .replaceAll('mk-solid-', `mk-${id}-`)
    .replace(/\bmkSolid(?=[A-Z])/g, `mk${id[0]!.toUpperCase()}${id.slice(1)}`);
}

/** Whether an example looks different in another style. Single components and plain code do not. */
export const hasDesigns = (code: string): boolean => code.includes('@monok-ui/sculpted-solid');
