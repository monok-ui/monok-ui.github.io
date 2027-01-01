import { htmlComponents } from './platforms';

const imports = {
  '@monok-ui/core/kernel': '/elements/kernel.js',
  ...Object.fromEntries(htmlComponents.map((name) => [`@monok-ui/wc/${name}/register`, `/elements/${name}.js`])),
};

/** The page around a plain HTML example: what the reader's own page has, plus the color mode and design of this site. */
export function htmlPage(example: string, title: string, allowedDesigns: readonly string[] = ['solid', 'glass']): string {
  const designsAttr = allowedDesigns.join(' ');
  if (/^\s*<!doctype/i.test(example)) {
    // A complete page. Its file paths are those of an installed package, so they are pointed at this site.
    return example
      .replace('<html ', `<html data-frame-design="" data-frame-designs="${designsAttr}" `)
      .replace(
        '/node_modules/@monok-ui/wc/dist/styles.css',
        '/elements/styles.css">\n    <link rel="stylesheet" href="/elements/glass.css">\n    <link rel="stylesheet" href="/elements/nocturne.css'
      )
      .replace(
        /<script type="importmap">[\s\S]*?<\/script>/,
        `<script type="importmap">${JSON.stringify({ imports })}</script>\n    <script src="/theme.js"></script>`
      );
  }
  return `<!doctype html>
<html lang="en" data-mk-design="solid" data-mk-preset="crisp" data-mk-mode="light" data-frame-design="" data-frame-designs="${designsAttr}">
<head>
<meta charset="utf-8">
<title>${title}</title>
<script src="/theme.js"></script>
<link rel="stylesheet" href="/elements/styles.css">
<link rel="stylesheet" href="/elements/glass.css">
<link rel="stylesheet" href="/elements/nocturne.css">
<link rel="stylesheet" href="/elements/frame.css">
<script type="importmap">${JSON.stringify({ imports })}</script>
</head>
<body>
${example}
</body>
</html>`;
}
