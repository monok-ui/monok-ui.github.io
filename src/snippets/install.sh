git clone https://github.com/monok-ui/monok-ui.git
cd monok-ui
pnpm install
pnpm run build
for name in sculpted-solid adapters core dom tokens; do
  pnpm --filter "@monok-ui/$name" pack --pack-destination ../my-app/vendor
done
