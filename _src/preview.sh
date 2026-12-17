#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
node _src/build.mjs
dest=../Portfolio.design
mkdir -p "$dest"
cp -R assets style.css index.html projects blog contact Krishna-Rathore.pdf "$dest/"
cp index.html "$dest/mobile.html"
cat > "$dest/design.json" <<'JSON'
{
  "version": 1,
  "screens": [
    {"id":"desktop","name":"Krishna Rathore · Desktop","file":"index.html","x":0,"y":0,"width":1440,"height":2120},
    {"id":"mobile","name":"Krishna Rathore · Mobile","file":"mobile.html","x":1520,"y":0,"width":390,"height":2300}
  ]
}
JSON
