/**
 * Turns the files in `src/examples` into what the pages need to run them:
 *
 * - `src/generated/examples/<component>/<example>.astro` starts the example of every platform.
 */
import fs from 'node:fs';
import path from 'node:path';
import { platforms } from '../src/lib/platforms.ts';

const root = path.resolve(import.meta.dirname, '..');
const examples = path.join(root, 'src/examples');
const generated = path.join(root, 'src/generated');
const fileOf = Object.fromEntries(platforms.map(({ id, file }) => [id, file]));

/** Writes only what changed, so the dev server does not reload everything. */
const written = new Set<string>();
function write(file: string, text: string): void {
  written.add(path.resolve(file));
  if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === text) return;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
}
/** Removes what an earlier run wrote for an example that is gone. */
function sweep(folder: string): void {
  if (!fs.existsSync(folder)) return;
  for (const file of fs.readdirSync(folder, { recursive: true, encoding: 'utf8' })) {
    const full = path.resolve(folder, file);
    if (fs.statSync(full).isFile() && !written.has(full)) fs.rmSync(full);
  }
}

const all = fs.readdirSync(examples).flatMap((component) =>
  fs.readdirSync(path.join(examples, component)).map((example) => ({
    component,
    example,
    has: (platform: string) => fs.existsSync(path.join(examples, component, example, fileOf[platform]!)),
  }))
);

/** Examples that pages show as code only, because they only wrap other content. */
const pagesText = fs
  .readdirSync(path.join(root, 'src/pages'), { recursive: true, encoding: 'utf8' })
  .filter((file) => file.endsWith('.mdx'))
  .map((file) => fs.readFileSync(path.join(root, 'src/pages', file), 'utf8'))
  .join('\n');
const codeOnly = (name: string) => pagesText.includes(`<Example of="${name}" code`);

for (const { component, example, has } of all) {
  if (codeOnly(`${component}/${example}`)) continue;
  const from = `../../../examples/${component}/${example}`;
  const imports: string[] = [];
  const markup: string[] = [];
  // `client:visible` waits until the example is on screen. Hidden platforms never are.
  if (has('react')) {
    if (component === 'theming') {
      imports.push(`import ReactExample from '${from}/react';`);
    } else {
      const stageSlug = ['forms', 'languages', 'start'].includes(component) ? undefined : component;
      write(
        path.join(generated, 'examples', component, `${example}.react.tsx`),
        `import Example from '${from}/react';\nimport { onStage } from '../../../runtime/stage';\n\nexport default onStage(Example${stageSlug ? `, '${stageSlug}'` : ''});\n`
      );
      imports.push(`import ReactExample from './${example}.react';`);
    }
    markup.push("{platform === 'react' && <ReactExample client:visible />}");
  }
  if (has('vue')) {
    if (component === 'theming') {
      imports.push(`import VueExample from '${from}/vue.vue';`);
    } else {
      const stageSlug = ['forms', 'languages', 'start'].includes(component) ? undefined : component;
      write(
        path.join(generated, 'examples', component, `${example}.vue.ts`),
        `import Example from '${from}/vue.vue';\nimport { onVueStage } from '../../../runtime/stage-vue';\n\nexport default onVueStage(Example${stageSlug ? `, '${stageSlug}'` : ''});\n`
      );
      imports.push(`import VueExample from './${example}.vue';`);
    }
    markup.push("{platform === 'vue' && <VueExample client:visible />}");
  }
  if (has('angular')) {
    imports.push(`import { ExampleComponent as AngularExample } from '${from}/angular';`);
    markup.push("{platform === 'angular' && <AngularExample client:visible />}");
  }
  if (has('react-native')) {
    // The screen around it brings the theme, which on the page itself comes from the stylesheet.
    write(
      path.join(generated, 'examples', component, `${example}.native.tsx`),
      `import Example from '${from}/react-native';\nimport { onPhone } from '../../../runtime/native';\n\nexport default onPhone(Example);\n`
    );
    imports.push(`import NativeExample from './${example}.native';`);
    markup.push("{platform === 'react-native' && <NativeExample client:visible />}");
  }
  write(
    path.join(generated, 'examples', component, `${example}.astro`),
    `---\n${imports.join('\n')}\n\ninterface Props {\n  platform: string;\n}\n\nconst { platform } = Astro.props;\n---\n\n${markup.join('\n')}\n`
  );
}

sweep(path.join(generated, 'examples'));
console.log(`Prepared ${all.length} examples.`);
