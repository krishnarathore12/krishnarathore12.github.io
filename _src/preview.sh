#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
node _src/build.mjs
dest=../Published.design
mkdir -p "$dest"
cp -R assets style.css letter.css letter.js index.html projects blog contact Krishna-Rathore.pdf "$dest/"
cp index.html "$dest/mobile.html"
cat > "$dest/preview.html" <<'HTML'
<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Project preview</title>
<style>body{margin:0}iframe{display:block;border:0;width:100%;height:100dvh}</style></head>
<body><iframe src="index.html?peek=atman" title="A letter from Krishna"></iframe></body></html>
HTML
cat > "$dest/design.json" <<'JSON'
{
  "version": 1,
  "screens": [
    {"id":"letter","name":"Published letter","file":"index.html","x":0,"y":0,"width":1440,"height":1508},
    {"id":"mobile","name":"Published mobile","file":"mobile.html","x":1500,"y":0,"width":390,"height":1650},
    {"id":"preview","name":"Published project preview","file":"preview.html","x":1950,"y":0,"width":1440,"height":1000}
  ]
}
JSON
