# Krishna Rathore

[Portfolio](https://krishnarathore12.github.io/) served by GitHub Pages from the root of `main`. It uses static HTML, CSS and locally hosted fonts. No JavaScript runs in the browser.

## Editing

Edit the page templates and selected projects in `_src/build.mjs`, the older projects in `_src/archive.json`, the posts in `_src/blog/`, and the styles in `style.css`. The public résumé omits the private phone number.

Run `node _src/build.mjs` to regenerate the HTML. Preview with `python3 -m http.server 8080 --bind 127.0.0.1`. Commit the generated pages along with source changes. Pushing to main publishes the site.

## Sutra

Run `sh _src/preview.sh` to regenerate the site and refresh the sibling `Portfolio.design` package. From the parent directory, run `sutra snap Portfolio.design desktop` and `sutra snap Portfolio.design mobile`.
