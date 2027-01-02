/** The tables of the styles for React only. Their files follow one scheme, so only the components are listed, in `site.ts`. */
import fs from 'node:fs';
import path from 'node:path';
import { designs, type DesignStyle } from '../../src/lib/designs.ts';
import { components } from '../../src/lib/site.ts';
import type { Target } from './api.ts';

const styles = path.resolve(import.meta.dirname, '../../../monok-ui/styles');

/** Types that are written in another file than their component. */
const elsewhere: Record<string, Array<[file: string, type: string]>> = {
  'glass/menu': [['internal/menu-rows.tsx', 'MenuItem']],
  'glass/context-menu': [['internal/menu-rows.tsx', 'MenuItem']],
  'island/countdown': [['internal/countdown-motion.ts', 'CountdownShakeOptions']],
  'island/form': [['internal/form/types.ts', 'FormProps'], ['internal/form/types.ts', 'FormItemProps'], ['internal/form/types.ts', 'RuleObject'], ['internal/form/types.ts', 'FormInstance']],
  'island/loading': [['internal/loading-types.ts', 'LoadingProps']],
  'island/notification': [['internal/notification/types.ts', 'NotificationConfig']],
  'island/progress': [['internal/progress-types.ts', 'ProgressProps']],
};
/** Where the defaults are, when that is not the file of the types or of the component. */
const defaults: Record<string, string> = {
  FormProps: 'internal/form/form.tsx',
  FormItemProps: 'internal/form/form-item.tsx',
};

export function styleTargets(): Array<{ design: DesignStyle['id']; slug: string; target: Target }> {
  return designs.flatMap(({ id: design, package: name }) => {
    const folder = path.join(styles, name.replace('@monok-ui/', ''), 'src/react');
    return components.filter((component) => component.styles[design]).flatMap(({ slug }) => {
      if (slug === 'notification') {
        return [{ design, slug, target: { name: 'NotificationConfig', react: { file: path.join(folder, 'internal/notification/types.ts'), component: undefined, from: path.join(folder, 'notification.ts') } } }];
      }
      const own = ['.tsx', '.ts'].map((extension) => path.join(folder, slug + extension)).find((file) => fs.existsSync(file))!;
      const text = fs.readFileSync(own, 'utf8');
      const here = [...text.matchAll(/^export (?:interface (\w+)|type (\w+(?:Props|Item|Option)) =)/gm)].map(([, one, other]): [string, string] => [own, (one ?? other)!]);
      // Liquid Glass also exports what only its own parts need.
      const shown = design === 'glass' ? here.filter(([, type]) => /(Props|Item)$/.test(type)) : here;
      const all = [...shown, ...(elsewhere[`${design}/${slug}`] ?? []).map(([file, type]): [string, string] => [path.join(folder, file), type])];
      const isProps = ([, type]: [string, string]) => type.endsWith('Props');
      return [...all.filter(isProps), ...all.filter((it) => !isProps(it))].map(([file, type]) => {
        const component = type.endsWith('Props') ? type.replace(/Props$/, '') : undefined;
        const from = component && (defaults[type] ? path.join(folder, defaults[type]) : own);
        return { design, slug, target: { name: type, react: { file, component, from } } };
      });
    });
  });
}
