# Verification

```sh
npm test
npm ci
npm run build
npx playwright install chromium # only if no Chromium is present
npm run test:browser
```

Use `CHROMIUM_BIN` when a compatible executable already exists. Set `OPAL_EVIDENCE` to save screenshots outside the repository. The suite checks three independent offline installs and the umbrella; it verifies the real four browser routes with native keyboard, filters and graph scaling, desktop/mobility gesture cancellation, reduced motion, cropped geometry, and unique review flags.
