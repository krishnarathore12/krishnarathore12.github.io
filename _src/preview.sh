#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
node _src/build.mjs
dest=../Published.design
mkdir -p "$dest"
cp -R assets letter.css letter.js postcard.js favicon.svg favicon.ico index.html projects blog contact Krishna-Rathore.pdf "$dest/"
node _src/screens.mjs
