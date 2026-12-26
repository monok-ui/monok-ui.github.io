# Native Services

Embedding native Swift or Kotlin copies inside individual UI packages causes duplicate CocoaPods and Gradle symbol collisions as soon as an app installs two components.

## The problem

Passing arbitrary UI subtrees across JSON bridges breaks accessibility, keyboard handling, and gesture physics. Yet keeping OS logic duplicated per JS framework drifts quickly on subtle edge cases like SemVer 2.0.0 parsing, `#RRGGBBAA` vs `#AARRGGBB` color rotation, and iOS modal swipe dismissal.

## Pure Swift + Kotlin shared core {#monok-native-core}

Monok UI keeps **data-driven services** inside one shared native layer (`native/ios` and `native/android`) while leaving **arbitrary-children containers** (`<Sheet><Form /></Sheet>`) inside each platform's own rendering tree:

- **iOS (`native/ios`)**: 38 pure Swift modules inside `MonokNativeCore` (tested with `swift test` and `xcodebuild` Simulator builds).
- **Android (`native/android`)**: 38 pure Kotlin modules inside `monok.core` (compiled under `android-36 -Werror` with pure JVM helpers tested on JDK 17).

## Two thin bridge adapters {#bridges}

| Bridge | Target Ecosystem | Parity |
| --- | --- | --- |
| `@monok-ui/rn-native` | React Native / Expo Modules | 38 / 38 modules |
| `uni_modules/monok-native-services` | uni-app UTS (iOS, Android, MP-Weixin, Web) | 38 / 38 modules |

Marketplace visual components never bundle private copies of Swift or Kotlin code. They declare required and optional capabilities inside `nativeCapabilities` (see [`NativeCapabilitiesSpec`](/reference/registry-schema#NativeCapabilitiesSpec)) with graded fallbacks.

<details class="mk-aside">
<summary>Aside: Subtle iOS and Android rules baked into MonokNativeCore</summary>
<div>
<ul>
  <li>Attach UIKit <code>presentationController.delegate</code> <strong>before</strong> calling <code>present()</code> so immediate swipe-to-dismiss gestures are never dropped.</li>
  <li>Rotate Web/iOS <code>#RRGGBBAA</code> hex colors to Android <code>#AARRGGBB</code> in pure Kotlin helpers so JVM unit tests run without <code>android.jar</code> stub exceptions.</li>
  <li>Avoid deprecated Android haptic flags so SDK 33+ compiles cleanly under <code>-Werror</code> and respects user accessibility settings.</li>
</ul>
</div>
</details>

## What this unlocks

Finally, learn how every Component, Design Pack, and Native Service is indexed, verified, and exposed to AI agents in [Registry & AI Layer](/learn/registry-and-ai).
