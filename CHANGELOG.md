# Changelog

## 6.2.0.5-oss-lan-rc.1 — source candidate (2026-12-27)

### Preserved
- Original 3D game engine, nine route selections, Turkish interface, career, vehicle tuning, weather and AI source.
- Original Rust driving, payout and wheel modules, built into WASM.
- Original Java LAN room protocol and Android bridge; desktop relay build.

### Changed
- New procedural scenery, unbranded car geometry, system fonts and procedural textures replace unreviewed assets.
- New source-only Android WebView activity and separate application identifier; installable temporary-key test APK.
- Source archive and license inventories, contribution and security documentation, and automated builds.

### Deliberately excluded
- Old APK, compiled JNI libraries, opaque multi-car WASM, original recordings, unreviewed models, fonts and textures, and any private project history.

### Verified
- Core WASM tests, Chromium WebGL/menu/AI acceleration, two desktop LAN clients; Android 15 emulator install, render, native host, desktop join and synchronized race start.
- See docs/VERIFICATION.md for limitations. Full visual/binary equivalence, every race or map, physical-device performance, touch controls and real Wi-Fi discovery are not established.

This is a public source preview, not a production Android release.
