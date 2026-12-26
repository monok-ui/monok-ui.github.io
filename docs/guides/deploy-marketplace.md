# Deploy the static marketplace site

Publish the zero-backend `website/` prototype with `registry/` and compiled `Sculpted Solid` styles on GitHub Pages or Cloudflare Pages.

Assumes [Registry & AI Layer](/learn/registry-and-ai#registry).

## 1. Build compiled Design Pack CSS

```sh
pnpm run build:tokens
pnpm run build:designs
pnpm run build:registry
```

## 2. Assemble the static directory

Keep relative directory names intact so `website/index.html` resolves `../registry/index.json` and `../design-packs/sculpted-solid/dist/index.css`:

```sh
mkdir -p dist-marketplace/design-packs/sculpted-solid
cp -R website registry examples dist-marketplace/
cp -R design-packs/sculpted-solid/dist dist-marketplace/design-packs/sculpted-solid/dist
```

## 3. Verify locally over HTTP

Opening `website/index.html` over `file://` blocks `fetch('../registry/index.json')`. Serve the directory over HTTP instead:

```sh
python -m http.server 4173 --directory dist-marketplace
```

Open `http://localhost:4173/website/` and verify zero console errors.

## 4. Host on GitHub Pages

Upload `dist-marketplace` with `actions/upload-pages-artifact` and deploy with `actions/deploy-pages`. On Cloudflare Pages, set **Build output directory** to `dist-marketplace`.
