#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
mkdir -p assets
sh tools/drive.sh
sh tools/wheels.sh
rustc --edition=2021 --target wasm32-unknown-unknown --crate-type cdylib \
  -C opt-level=3 -C panic=abort -C strip=symbols rust/payout.rs -o assets/payout.wasm
