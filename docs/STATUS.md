# Too Small? progress

## Local checks

Use Node.js 24 and run `npm ci`. Run `npm run dev` for the local page.

```sh
npm run typecheck && npm test && npm run build
npx playwright install chromium webkit
npm run test:e2e
```

## Prompt 0

[GitHub Pages](https://z-lovejeet.github.io/too-small/) served the opening page after the checks and deployment succeeded. Phone verification is pending. Next, test the maths and answer rules.
