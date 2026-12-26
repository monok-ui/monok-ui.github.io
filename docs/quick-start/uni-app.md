# uni-app / Mini-Programs Quick Start

Use `@monok-ui/mp` zero-DOM modules and easycom Vue 3 SFCs across H5, MP-Weixin (WebView and Skyline), MP-Alipay, and App-Vue.

## 1. Install packages

```sh
pnpm add @monok-ui/mp @monok-ui/core
```

## 2. Register easycom

Map `mk-*` tags to `@monok-ui/mp/sfc/` in `pages.json`:

```json
{
  "easycom": {
    "autoscan": true,
    "custom": {
      "^mk-(.*)": "@monok-ui/mp/sfc/mk-$1.vue"
    }
  }
}
```

## 3. Queue overlays through a single host

WeChat Mini-Programs allow at most one `<page-container>` per page. Route sheets and dialogs through `createMpOverlayHost` (see [uni-app adapter](/learn/cross-platform-adapters#uni-app)):

```ts
import { createMpOverlayHost } from '@monok-ui/mp/overlay-host';

const host = createMpOverlayHost();
const presentationId = host.present({
  id: 'filter-sheet',
  allowInteractiveDismiss: true,
  onRequestClose: () => {
    host.approveDismiss(presentationId);
  },
});

console.log(host.getSnapshot().showPageContainer);
```

## 4. Add a native bridge when needed

For the 38 shared [Native Services](/learn/native-services#bridges), copy `native/bridges/uni-native/uni_modules/monok-native-services` into your uni-app project.
