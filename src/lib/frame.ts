import { htmlComponents } from './platforms';

const imports = {
  '@monok-ui/core/kernel': '/elements/kernel.js',
  ...Object.fromEntries(htmlComponents.map((name) => [`@monok-ui/wc/${name}/register`, `/elements/${name}.js`])),
};

/** The page around a plain HTML example: what the reader's own page has, plus the color mode of this site. */
export function htmlPage(example: string, title: string): string {
  if (/^\s*<!doctype/i.test(example)) {
    // A complete page. Its file paths are those of an installed package, so they are pointed at this site.
    return example
      .replace('/node_modules/@monok-ui/wc/dist/styles.css', '/elements/styles.css')
      .replace(/<script type="importmap">[\s\S]*?<\/script>/, `<script type="importmap">${JSON.stringify({ imports })}</script>\n    <script src="/theme.js"></script>`);
  }
  return `<!doctype html>
<html lang="en" data-mk-design="solid" data-mk-preset="crisp" data-mk-mode="light">
<head>
<meta charset="utf-8">
<title>${title}</title>
<script src="/theme.js"></script>
<link rel="stylesheet" href="/elements/styles.css">
<link rel="stylesheet" href="/elements/frame.css">
<script type="importmap">${JSON.stringify({ imports })}</script>
</head>
<body>
${example}
</body>
</html>`;
}
