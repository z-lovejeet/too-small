# Too Small? progress

## Prompt 0 — local build ready, publication pending

The opening page shows only the name and one decorative red ring. The font
is bundled locally. The GitHub Pages workflow checks the app before deploying
the contents of `dist/` from `main` at `/too-small/`.

The type check, one unit test and production build succeeded locally.
Playwright checked 320, 360, 375, 393 and 412 px widths in Chromium and WebKit.
Those are browser checks. A physical phone check is still pending.

The ring cannot measure objects yet. Card setup, results and offline caching
come later.

## Next

1. Get approval to create the public repository and push the reviewed files.
2. Enable GitHub Pages with GitHub Actions and verify the live link on a phone.
   Check that the full name and ring fit without sideways scrolling.
3. Wait for the go-ahead before Prompt 1, the maths and answer rules.

## Local checks

Use Node.js 24 and run `npm ci`. Run `npm run dev` for the local page.

```sh
npm run typecheck && npm test && npm run build
npx playwright install chromium webkit
npm run test:e2e
```
