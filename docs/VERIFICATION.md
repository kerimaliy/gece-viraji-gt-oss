# Verification summary

The source candidate is based on the original 6.2.0.5 game, with necessary asset and binary substitutions.

| Check | Evidence |
|---|---|
| Four fresh Rust-to-WASM builds | CI source build; payout, drive, wheels scalar/SIMD checks |
| 3D rendering | Chromium real WebGL geometry and nine route selectors |
| Solo and AI race smoke | Keyboard acceleration, menu and pause, AI race launch |
| Desktop LAN | Actual relay and two Chromium clients joined, became ready and entered online race |
| APK build | Android SDK 35, signed with a temporary key, signature verified |
| Android runtime and LAN | Android 15 x86_64 emulator; installed APK, 3D WebView rendering, native host room, desktop guest, ready and synchronized race start |

The Android runtime test used a separate test-only manifest with WebView debugging enabled and a local ADB TCP forward between emulator and desktop. The ordinary candidate does not enable WebView debugging. The test proves native application and cross-platform protocol behavior in a controlled environment; it is not physical Wi-Fi broadcast, touch input, endurance, full race completion, every mode/map, legacy APK interoperability or FPS verification. Use the same clean candidate on both devices.

The game is not visually/binarily identical to the legacy release because unreviewed assets and opaque binaries were removed. The maintainer's testing of an earlier APK is not automatically proof of this new build's behavior.

## Reproduce

Follow README.md for source compilation, `node checks/core.mjs`, `node checks/three-d.mjs` and `node checks/lan.mjs`. On a physical device, install the test APK, verify touch, start/finish a race, switch backgrounds, create/join a room and test discovery from another device on the same Wi-Fi. Record device OS and WebView versions without personal data.
