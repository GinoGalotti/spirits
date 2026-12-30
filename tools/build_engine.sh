#!/bin/sh
# Compiles the Blood engine to web/engine.wasm. Needs the blood toolchain on PATH.
set -e
cd "$(dirname "$0")/../engine"
blood build si.root -o ../web/engine.wasm --emit cdylib --target wasm32-unknown-unknown
ls -la ../web/engine.wasm
