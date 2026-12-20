# Noita death count

Publish the root of main through GitHub Pages (Settings → Pages → Deploy from a branch).
Open index.html directly for a local preview.

Run `./increment.sh` after a death or `./update.sh` to enter a replacement total.
Both scripts only edit the count in index.html. You can run them repeatedly
before staging, committing and pushing your changes yourself.

The sole count is static HTML. To change the pixel art, edit scene.ts,
run `npm ci && npm run build` and include scene.js in your commit.
