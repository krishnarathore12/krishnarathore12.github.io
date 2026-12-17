# A letter from Krishna Rathore

[Read the portfolio](https://krishnarathore12.github.io/). GitHub Pages serves the root of `main`.

The homepage lives in `index.html`, `letter.css` and `letter.js`. It uses local assets and plain links that also work without JavaScript. The script handles project previews and copying the email address. See [artwork credits](assets/credits.md).

## Editing and publishing

Edit the letter directly. Edit the archive templates in `_src/build.mjs`, earlier projects in `_src/archive.json`, essays in `_src/blog/` and archive styles in `style.css`. The public résumé omits the private phone number.

Run `node _src/build.mjs` to regenerate the projects, contact and writing pages. The build leaves the letter intact. Preview with `python3 -m http.server 8080 --bind 127.0.0.1`. Commit the generated pages with the source changes and push to main to publish.

## Sutra

Run `sh _src/preview.sh` to refresh the sibling `Published.design` package. From the parent directory, run `sutra snap Published.design` with each screen ID (`letter`, `mobile`, `preview`).
