cd monok-ui
pnpm install
pnpm run build
node packages/cli/dist/bin.js add sculpted-solid/select --cwd ../my-app --dry-run
