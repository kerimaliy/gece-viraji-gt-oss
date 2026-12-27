# Gece Virajı GT — Open Source (3D, Android and LAN)

[![Build and tests](https://github.com/kerimaliy/gece-viraji-gt-oss/actions/workflows/3d.yml/badge.svg)](https://github.com/kerimaliy/gece-viraji-gt-oss/actions/workflows/3d.yml) · [Releases](https://github.com/kerimaliy/gece-viraji-gt-oss/releases)

An MIT-licensed public source preview of the original 6.2.0.5 3D game, preserving its Three.js renderer, Turkish menus, cockpit/camera, original route definitions, weather and driving, career and AI source. This source preview uses procedurally generated replacements for the missing or unreviewed models, road/sky textures, lightmap, typography and thumbnails. It does not claim exact visual or binary parity.

[Türkçe kurulum](docs/KURULUM-TR.md) · [Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [Changelog](CHANGELOG.md)

## Build

Requires Rust 1.85+ and Node.js 22+ on Linux/macOS/WSL; Chromium/Chrome with WebGL2 for the browser check.

```sh
rustup target add wasm32-unknown-unknown
sh tools/build.sh
node tools/build.mjs
node checks/core.mjs
node checks/three-d.mjs
```

Open dist/Gece-Viraji-OSS-3D.html (or dist/web/index.html) in a WebGL2 browser. No npm dependencies or asset downloads are needed. Four WASM modules are generated from the Rust source at build time. The packaged HTML is not committed.

## Scope

The original solo driving/AI source uses the already-tested Rust fixed-step driver, not the opaque legacy gece.wasm. The original JS career, replay, weather and interface remain. The legacy multi-car WASM ABI is not reconstructed; the existing independent AI simulation and JS collision resolver are retained. Eleven car presets use unbranded replacement geometry. Built-in radio recordings are not included; user-supplied local audio is optional. LAN is enabled with the original Java relay, protocol and Wi-Fi discovery bridge. Android uses a new source-only WebView activity; the legacy JNI code and old compiled APK remain excluded. Legacy release parity and untested modes must not be claimed as verified.

The candidate uses a separate local-storage namespace. Third-party Three.js is MIT; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). The license applies to authorized original work, not excluded assets. See [verification](docs/VERIFICATION.md) and [asset provenance](docs/ASSET_PROVENANCE.md) for scope and limitations.

## Android & LAN
Requires JDK 17+, Python 3, Android SDK platform 35 and build-tools 35.0.0 (set ANDROID_HOME or ANDROID_SDK_ROOT). Build the web game first as above, then:

```sh
python3 tools/android_lan.py
node checks/lan.mjs
```

The build verifies the SHA-256 of its two Java libraries, compiles all Android/LAN Java from source, packages the same generated 3D HTML and signs a **debug-only** APK using a temporary key. Output: dist/Gece-Viraji-OSS-Android-debug.apk, dist/LAN.jar. Android 10+ (API 29), WebGL2-capable system WebView. The package dev.kerimaliy.gece.oss is separate from the older installed game and uses isolated saves. Rebuilding with a fresh debug key may require uninstalling the previous test APK (which clears its test saves). No release signing key or old executables are included.

- Android: open Wi-Fi in the game's menu, create an open or six-digit private room, or find/join a room on the same Wi-Fi.
- Desktop: launch `java -jar dist/LAN.jar` on the host computer only; open the built HTML, then Wi-Fi > Create room. Other desktop or Android clients enter the host's local IPv4 / invite code. TCP and UDP port 5959 are local-network only; do not expose them through internet port forwarding. Wi-Fi client isolation can prevent discovery or joining.
- The LAN protocol retains the original 6205 message format, but interoperability with the legacy APK, Android physical-device touch/refresh rate, discovery across real Wi-Fi and complete races must be separately tested. Use this exact candidate on both devices.

The APK is a developer test build, not a production Android release.

## Source archive

From the checked-out Git source, run `python3 tools/source_audit.py --archive` to scan the tracked snapshot and generate a source-only ZIP and SHA-256 file in dist/. Internal staging documents are excluded. The archive contains no Git history, generated binary or private application draft. A successful scan is not independent proof of all rights.
