# Source and asset provenance

| Material | Origin / status | Release treatment |
|---|---|---|
| Original game JS, CSS, HTML and Rust modules | Owner-authorized original contributions, with third-party exceptions listed below | MIT; source retained or adapted |
| Three.js r180 and BufferGeometryUtils subset | Bundled/renamed upstream-derived source, attributed in THIRD_PARTY_NOTICES.md | MIT notices preserved; exact upstream byte equivalence not claimed |
| Java LAN bridge + relay | Owner-provided original source | Retained; MIT for authorized original contributions |
| Java-WebSocket 1.6.0 and SLF4J API 2.0.16 | Upstream pinned build dependencies | MIT notices in android/lan/NOTICE.txt; fetched by digest, not tracked |
| Procedural replacements | New source-generated meshes/textures/scenery | Source only; no unreviewed asset file included |
| Original proprietary or unverified recordings, model files, fonts, textures and opaque binaries | Redistribution provenance has not been established | Excluded, not licensed by this release |

The source archive contains source code and documentation, not legacy assets, secret signing keys, cached dependencies, generated APKs/JARs/WASM modules or private Git history. License notices are included in generated distribution files. A source scan identifies common binary and credential patterns; it cannot independently establish ownership of every historic contribution or rule out every secret. Before public release, the maintainer must review any unresolved provenance and confirm authorization.
