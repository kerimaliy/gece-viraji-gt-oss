#!/bin/sh
set -eu
rustc --edition=2021 --target wasm32-unknown-unknown --crate-type cdylib \
 -C opt-level=3 -C panic=abort -C strip=symbols -C link-arg=-zstack-size=16384 rust/drive.rs -o assets/drive.wasm
