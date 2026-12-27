#!/bin/sh
# Offline build with rustc >= 1.85 and the wasm32-unknown-unknown std component.
set -eu
for target in scalar simd; do
  features=-simd128
  if [ "$target" = simd ]; then features=+simd128; fi
  rustc --edition=2021 --target wasm32-unknown-unknown --crate-type cdylib \
    -C opt-level=3 -C panic=abort -C strip=symbols -C target-feature="$features" \
    -C link-arg=-zstack-size=16384 rust/wheels.rs -o "assets/wheels-$target.wasm"
done
