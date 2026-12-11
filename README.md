# Dog Bingo

Spot dogs on your walk, first line wins! A mobile-first 5×5 bingo card of dogs to spot, built with React, Vite and Chakra UI.

**Play it at [dogbingo.online](https://dogbingo.online).**

Your card and marks are saved in the browser, so a refresh or a closed tab mid-walk doesn't lose your game.

## Running it

You need Node 22.12+ and pnpm, which is pinned in `package.json` and enabled through Corepack:

```sh
corepack enable
pnpm install
pnpm dev          # dev server
pnpm test         # tests in watch mode
pnpm build        # production build
pnpm preview      # serve the production build locally
```

To try it on a phone on the same Wi-Fi: `pnpm build && pnpm preview --host`.

## Deploying

Every merge to `main` runs `.github/workflows/deploy.yml`, which repeats the CI checks and publishes `dist` to GitHub Pages at the custom domain `dogbingo.online` (set in Settings → Pages; no `CNAME` file is needed with an Actions deploy). The site is built for the domain root; set the `VITE_BASE` repository variable to change that.

## Supply-chain safety

Set in `pnpm-workspace.yaml`:

- `minimumReleaseAge: 10080`: only package versions published at least 7 days ago are installed.
- `ignoreScripts: true` and `strictDepBuilds: true`: dependency install scripts never run.

CI installs from the lockfile only, runs `pnpm audit`, and uses GitHub Actions pinned to commit SHAs.

## Fonts

Body text uses the device's system font, so it costs nothing to load. Headings and buttons use Shantell Sans 700, trimmed to just the characters they show (about 7 KB). If you add or change text in the display font, add it to `scripts/subset-display-font.py` and re-run it (instructions are at the top of the script).

## Credits

Terrier illustration: [Dog terrier](https://www.svgrepo.com/svg/452959/dog-terrier/) by [vectordoodle](https://vectordoodle.gumroad.com/l/FOCLd), via SVG Repo, licensed [CC BY](https://www.svgrepo.com/page/licensing/#CC%20Attribution), recoloured.

Shantell Sans: © The Shantell Sans Project Authors, [SIL Open Font License 1.1](src/assets/fonts/OFL-shantell-sans.txt).
