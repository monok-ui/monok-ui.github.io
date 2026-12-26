# Add a shared Native Service

Implement a new data-driven OS utility in pure Swift and Kotlin, wire it through Expo Modules and UTS, and declare its capability metadata.

Assumes [Native Services](/learn/native-services#monok-native-core).

## 1. Add pure Swift and Kotlin implementations

1. Create `native/ios/Sources/MonokNativeCore/Monok<Name>Service.swift` with unit tests in `native/ios/Tests/MonokNativeCoreTests/`.
2. Create `native/android/src/main/kotlin/monok/core/Monok<Name>Service.kt` avoiding Android stub calls inside pure parsing helpers.

## 2. Run native builds and unit tests

```sh
cd native/ios && swift test
xcodebuild -scheme MonokNativeCore -destination 'generic/platform=iOS Simulator' build
```

On Android, compile with `kotlinc` targeting `android-36` and `-Werror`, then run the pure JVM smoke suite under JDK 17.

## 3. Wire both bridges

1. Expose the method in `native/bridges/rn-native` and add a Vitest test.
2. Expose the identical method across all 5 UTS target files in `native/bridges/uni-native/uni_modules/monok-native-services`.

## 4. Declare capability metadata in the manifest

Describe required and optional capabilities plus a graded fallback using [`NativeCapabilitiesSpec`](/reference/registry-schema#NativeCapabilitiesSpec) inside your manifest, then verify via [`validateManifest`](/reference/registry-schema#validateManifest).
