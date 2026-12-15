# Contributing to Opal Archive

Use the main gallery and one standalone route. The archive examples are fictional. Do not include private screenshots, documents, or user records in issue reproductions.

## Reproduce the state transition

- **Timeline:** capture selected record and filter before editing. Reorder nothing implicitly when zoom changes. Check a pointer preview, a cancel and a commit. Test the native radio path, including a visible-by-filter record outside the current zoom interval.
- **Loupe:** use the native range and confirm the centered crop at each integer value. Magnification should never change the timeline selection.
- **Flags:** toggle more than one named checkbox. The event should expose a copied array of unique supported flags, independent of loupe and timeline state.

Test pointer or touch, keyboard, and reduced motion. Visual layers are not outside observers' source of truth: consider the committed state, the event and the final frame independently.

## Run the checks

~~~sh
npm ci --ignore-scripts
npm test
npm run build
CHROMIUM_BIN=/path/to/chromium npm run test:browser
~~~

Package tests install the three leaves and umbrella in offline consumers. Browser checks use the four actual preview routes. See [verification](docs/VERIFICATION.md) for scope and optional evidence output. Preserve original art, credits and license notices, and keep one changed file per meaningful commit.

In review, give the exact route, version and input sequence, the expected behavior, and the checks you ran. Note anything you could not verify. Use the [issue form](https://github.com/brajesh31-dev/opal-archive-ui/issues/new/choose) for reproducible problems, [support](SUPPORT.md) for triage, and the [security policy](SECURITY.md) for sensitive reports.
