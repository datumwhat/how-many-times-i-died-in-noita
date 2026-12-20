# Noita death count

Publish the root of main through GitHub Pages (Settings → Pages → Deploy from a branch).
Open index.html directly for a local preview.

Run `./increment.sh` after a death or `./update.sh` to enter a replacement total.
Both use Bash and Git, fast-forward from origin/main, commit only index.html
and push main, including any existing local commits. Git needs write access to origin.

The sole count is static HTML. To change the pixel art, edit scene.ts,
run `npm ci && npm run build` and include scene.js in your commit.
