# A letter from Krishna Rathore

[Read the portfolio](https://krishnarathore12.github.io/). GitHub Pages serves the root of `main`.

## Editing and publishing

The homepage copy lives in `_src/home.html`. Edit essays in `_src/blog/` individual stamps and prompts in `_src/stamps.mjs`, and earlier projects in `_src/archive.json`. All pages share the letterhead, footer and metadata in `_src/build.mjs`, the stylesheet `letter.css` and the script `letter.js`. Project previews use `_src/preview.html` and local screenshots. See [artwork credits](assets/credits.md).

Run `node _src/build.mjs` to regenerate the HTML. Preview with `python3 -m http.server 8080 --bind 127.0.0.1`. Commit the generated pages with the source changes and push to main to publish.

The blue Ashoka Chakra icon is in `favicon.svg`, with raster fallbacks in `favicon.ico`, `assets/favicon-32.png` and `assets/apple-touch-icon.png`. The public résumé omits the private phone number.

## Sutra

Run `sh _src/preview.sh` to refresh the sibling `Published.design` package. From the parent directory run `sutra snap Published.design agi` to see the long essay. Screen names and sizes live in `_src/screens.mjs`.

## Postcards

Click a stamp and choose “Make a postcard with this stamp” or open `?postcard`. The editor draws the note locally in the browser and only downloads a PNG when requested. The file `assets/postage.js` contains small copies of the six rendered stamps, loaded only when the editor opens so that PNG export also works in an offline preview. Edit the greetings in `postcard.js`.
