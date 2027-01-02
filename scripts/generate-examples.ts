/**
 * Turns the files in `src/examples` into what the pages need to run them:
 *
 * - `<component>/<example>.astro` starts the example of every platform in every style that has one.
 */
import fs from 'node:fs';
import path from 'node:path';
import { designIds, isStyled } from '../src/lib/designs.ts';
import { fileIn, platforms } from '../src/lib/platforms.ts';

const root = path.resolve(import.meta.dirname, '..');
const examples = path.join(root, 'src/examples');
const generated = path.join(root, 'src/generated');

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
  fs.readdirSync(path.join(examples, component)).map((example) => ({ component, example }))
);

/** Examples that pages show as code only, because they only wrap other content. */
const pagesText = fs
  .readdirSync(path.join(root, 'src/pages'), { recursive: true, encoding: 'utf8' })
  .filter((file) => file.endsWith('.mdx'))
  .map((file) => fs.readFileSync(path.join(root, 'src/pages', file), 'utf8'))
  .join('\n');
const codeOnly = (name: string) => pagesText.includes(`<Example of="${name}" code`);

const runtime = '../../../runtime';
for (const { component, example } of all) {
  if (codeOnly(`${component}/${example}`)) continue;
  const folder = path.join(generated, 'examples', component);
  const original = `../../../examples/${component}/${example}`;
  const imports: string[] = [];
  const markup: string[] = [];

  for (const platform of platforms) {
    for (const look of designIds) {
      const file = fileIn(platform, look);
      const full = path.join(examples, component, example, file);
      if (!fs.existsSync(full)) continue;
      // A component that belongs to no style looks the same whichever style the reader chose.
      const design = isStyled(fs.readFileSync(full, 'utf8')) ? look : undefined;
      const name = `${platform.id.replace('-n', 'N').replace(/^./, (it) => it.toUpperCase())}${design ?? ''}`;
      const suffix = design ? `.${design}` : '';
      const from = `${original}/${file.replace(/\.tsx?$/, '')}`;
      // `client:visible` waits until the example is on screen. Hidden platforms and styles never are.
      if (platform.id === 'angular') {
        // Angular needs a component of its own to put the theme around the example.
        write(
          path.join(folder, `${example}${suffix}.angular.ts`),
          `import { Component } from '@angular/core';\nimport { ExampleComponent } from '${from}';\nimport { FeatureStage } from '${runtime}/stage-angular';\n\n` +
            `@Component({\n  selector: 'site-example',\n  standalone: true,\n  imports: [ExampleComponent, FeatureStage],\n` +
            `  template: \`<site-feature-stage><app-example /></site-feature-stage>\`,\n})\nexport class StagedExample {}\n`
        );
        imports.push(`import { StagedExample as ${name} } from './${example}${suffix}.angular';`);
      } else {
        const [wrap, module, extension] = { react: ['onStage', 'stage', 'tsx'], vue: ['onVueStage', 'stage-vue', 'ts'], 'react-native': ['onPhone', 'native', 'tsx'] }[platform.id]!;
        write(
          path.join(folder, `${example}${suffix}.${platform.id}.${extension}`),
          `import Example from '${from}';\nimport { ${wrap} } from '${runtime}/${module}';\n\nexport default ${wrap}(Example${platform.id === 'react' ? `, '${look}'` : ''});\n`
        );
        imports.push(`import ${name} from './${example}${suffix}.${platform.id}';`);
      }
      markup.push(`{platform === '${platform.id}'${design ? ` && design === '${design}'` : ''} && <${name} client:visible />}`);
    }
  }
  write(
    path.join(folder, `${example}.astro`),
    `---\n${imports.join('\n')}\n\ninterface Props {\n  platform: string;\n  design?: string;\n}\n\nconst { platform, design } = Astro.props;\n---\n\n${markup.join('\n')}\n`
  );
}

sweep(path.join(generated, 'examples'));
console.log(`Prepared ${all.length} examples.`);
