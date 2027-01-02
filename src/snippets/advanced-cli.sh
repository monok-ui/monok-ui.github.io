cd monok-ui
pnpm install
pnpm run build
node packages/cli/dist/bin.js add cozy-island/button --cwd ../my-app --dry-run
